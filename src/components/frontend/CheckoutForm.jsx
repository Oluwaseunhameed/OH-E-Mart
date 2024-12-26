"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaHandHoldingUsd, FaCreditCard } from "react-icons/fa";
import { resetCart } from "@/redux/slices/cartSlice";
import {
  updateCheckoutStep,
  updateCheckoutFormData,
  resetCheckout,
} from "@/redux/slices/checkoutSlice";
import {
  useForm,
  FormProvider,
  useFormContext,
  Controller,
} from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import CustomButton from "../CustomButton";
import CartSummary from "./CartSummary";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const CheckoutForm = () => {
  const router = useRouter()
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession(); 
  const cartItems = useSelector((state) => state.cart.cart); // Ensure correct cart data
  const { currentStep = 1, formData = {} } =
    useSelector((state) => state.checkout);

  const methods = useForm({
    defaultValues: formData,
  });

  const {
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = methods;

  const steps = [
    "Personal Information",
    "Shipping Address",
    "Payment Method",
    "Confirmation",
  ];

  useEffect(() => {
    if (formData && Object.keys(formData).length) {
      reset(formData);
    }
  }, [formData, reset]);

  const handleNext = () => {
    const requiredFields =
      currentStep === 1
        ? ["fullName", "email", "phone"]
        : currentStep === 2
        ? ["address", "state", "city", "country", "zipCode"]
        : currentStep === 3
        ? ["paymentMethod"]
        : [];

    const values = watch();
    const missingFields = requiredFields.filter(
      (field) => !values[field]?.trim()
    );

    if (missingFields.length > 0) {
      toast.error(`Please fill in the following fields: ${missingFields.join(", ")}`);
      return;
    }

    dispatch(updateCheckoutFormData(values));
    if (currentStep < steps.length) {
      dispatch(updateCheckoutStep(currentStep + 1));
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      dispatch(updateCheckoutStep(currentStep - 1));
    }
  };


  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Update checkout data in the Redux store
      dispatch(updateCheckoutFormData(data));

      // Prepare shipping address
      const shippingAddress = {
        userId: session?.user?.id,
        name: data?.fullName,
        email: data?.email,
        addressLine1: data?.address,
        country: data?.country,
        state: data?.state,
        city: data?.city,
        postalCode: data?.zipCode,
        phone: data?.phone,
      };

      // Prepare final data object
      const FinalData = {
        userId: session?.user?.id,
        shippingAddress,
        orderItems: cartItems, // Ensure cartItems align with backend schema
        subtotal: data?.subtotal,
        discountAmount:
          data?.discountAmount ||
          data?.subtotal - data?.total + (data?.shippingFee || 0) + (data?.deliveryCharges || 0),
        shippingFee: data?.shippingFee || 0,
        deliveryCharges: data?.deliveryCharges || 0,
        grandTotal: data?.total,
        paymentMethod: data?.paymentMethod,
        couponData: data?.couponData || null, // Handle couponData
        deliveryDate: new Date(
          new Date().setDate(new Date().getDate() + 7)
        ).toISOString(), // 7-day delivery estimate
      };

      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const response = await fetch(`${baseUrl}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(FinalData),
      });

      const result = await response.json();
      if (result.message === "Order created successfully. Please wait while we proceed to payment.") {
        toast.success(result.message || "Order created successfully. Please wait while we proceed to payment.");
        router.push(`${result?.paymentUrl}`)
        dispatch(resetCart())
        dispatch(resetCheckout())
        // NOTE! No webhook used. Kindly implement webhook in your project to update customer's order from PENDING state to PAID if successful.
      } else {
        toast.error(result.error || "Order submission failed.");
      }
    } catch (error) {
      console.error("Error creating order:", error.message || error);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-custom-gray-800 mx-4 sm:mx-8 py-8">
      {/* Stepper Progress Bar */}
      <Stepper currentStep={currentStep} steps={steps} />

      {/* Checkout Form */}
      <div className="bg-white dark:bg-custom-gray-600 shadow-lg rounded p-4 sm:p-8">
        <CartSummary />
        <div className="flex justify-center">
          <Toaster />
          <div className="w-full p-4 sm:p-6">
            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(onSubmit)}>
                {currentStep === 1 && <StepOne />}
                {currentStep === 2 && <StepTwo />}
                {currentStep === 3 && <StepThree />}
                {currentStep === 4 && <StepFour data={watch()} />}

                {/* Navigation Buttons */}
                <div className="mt-6 flex justify-between">
                  {currentStep > 1 && (
                    <CustomButton onClick={handlePrevious} variant="secondary">
                      Previous
                    </CustomButton>
                  )}
                  {currentStep < steps.length && (
                    <CustomButton onClick={handleNext} variant="primary">
                      Next
                    </CustomButton>
                  )}
                  {currentStep === steps.length && (
                    <CustomButton disabled={loading} type="submit" variant="primary">
                      {loading ? "Kindly wait, Registering Order..." : "Confirm Order"}
                    </CustomButton>
                  )}
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ----------------- Stepper Component ----------------- */
const Stepper = ({ currentStep, steps }) => (
  <div className="relative mb-6">
    <div className="absolute top-1/2 w-full h-1 bg-gray-200 dark:bg-custom-gray-600 transform -translate-y-1/2"></div>
    <div
      className="absolute top-1/2 h-1 bg-blue-600 transform -translate-y-1/2"
      style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
    ></div>
    <div className="flex justify-between relative">
      {steps.map((label, index) => (
        <div key={index} className="flex flex-col items-center w-1/4">
          <div
            className={`w-8 h-8 flex items-center justify-center rounded-full text-white font-bold transition-all ${
              currentStep > index ? "bg-blue-500" : "bg-gray-300 dark:bg-gray-500"
            }`}
          >
            {index + 1}
          </div>
          <span className={`mt-2 text-sm ${currentStep === index + 1 ? "font-bold text-blue-500" : ""}`}>
            {label}
          </span>
        </div>
      ))}
    </div>
  </div>
);

/* ----------------- Step Components ----------------- */
const StepOne = () => (
  <div className="flex flex-wrap -mx-2">
    <InputField label="Full Name" name="fullName" placeholder="John Doe" />
    <InputField label="Email" name="email" type="email" placeholder="john@example.com" />
    <InputField label="Phone" name="phone" type="tel" placeholder="123-456-7890" />
  </div>
);

const StepTwo = () => (
  <div className="flex flex-wrap -mx-2">
    <InputField label="Address" name="address" placeholder="123 Main St" />
    <InputField label="City" name="city" placeholder="City" />
    <InputField label="State" name="state" placeholder="State" />
    <InputField label="Country" name="country" placeholder="Country" />
    <InputField label="Zip Code" name="zipCode" placeholder="12345" />
  </div>
);

const StepThree = () => (
  <div className="space-y-4">
    <RadioField name="paymentMethod" value="cashOnDelivery" label="Cash On Delivery" icon={FaHandHoldingUsd} />
    <RadioField name="paymentMethod" value="creditCard" label="Credit Card" icon={FaCreditCard} />
  </div>
);

const StepFour = ({ data }) => (
  <div className="dark:text-blue-100">
    <h2 className="text-lg font-bold mb-4 dark:text-white">Review Your Order</h2>
    <p>Fullname: <span className="font-semibold">{data.fullName}</span></p>
    <p>Email Address: <span className="font-semibold">{data.email}</span></p>
    <p>Phone number: <span className="font-semibold">{data.phone}</span></p>
    <p>Country: <span className="font-semibold">{data.country}</span></p>
    <p>State / Province: <span className="font-semibold">{data.state}</span></p>
    <p>City: <span className="font-semibold">{data.city}</span></p>
    {data?.couponData && (
      <p>
        Coupon Applied:{" "}
        <span className="font-semibold">
          {data.couponData.discountType === "PERCENTAGE"
            ? `${data.couponData.discountAmount}%`
            : `${data.couponData.discountAmount}`}
        </span>
      </p>
    )}
    <p>Sub Total: <span className="font-semibold">{data.subtotal}</span></p>
    <p>Zip Code / Postal Code: <span className="font-semibold">{data.zipCode}</span></p>
    <p>Shipping Charges: <span className="font-semibold">{data.shippinFee}</span></p>
    <p>Delivery Charges: <span className="font-semibold">{data.deliveryCharges}</span></p>
    <p>Total: <span className="font-semibold">{data.total}</span></p>
    <p>Payment Method: <span className="font-semibold">{data.paymentMethod}</span></p>
  </div>
);

/* ----------------- InputField Component ----------------- */
const InputField = ({ 
  label, 
  name, 
  type = "text", 
  placeholder 
}) => {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="w-full md:w-1/3 px-2 mb-4">
      {/* Label */}
      <label 
        htmlFor={name} 
        className="block text-sm font-medium text-gray-700 dark:text-blue-50 mb-1"
      >
        {label}
      </label>

      {/* Input Field */}
      <input
        id={name}
        {...register(name, { required: `${label} is required` })}
        type={type}
        placeholder={placeholder}
        className="w-full p-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-blue-950 dark:bg-custom-gray-800 dark:text-blue-50 dark:focus:ring-blue-400"
      />

      {/* Validation Error */}
      {errors[name] && (
        <p className="text-sm text-red-500 mt-1">
          {errors[name]?.message}
        </p>
      )}
    </div>
  );
};





/* ----------------- RadioField Component ----------------- */
const RadioField = ({ name, value, label, icon: Icon }) => {
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: "Please select a payment method" }}
      render={({ field }) => (
        <label className={`flex items-center p-4 border rounded cursor-pointer ${field.value === value ? "border-blue-500 bg-blue-50 dark:bg-custom-gray-800 dark:text-blue-100" : "border-gray-300 dark:text-blue-100"}`}>
          <Icon className="text-blue-500 mr-3" />
          {label}
          <input
            type="radio"
            checked={field.value === value}
            onChange={() => field.onChange(value)}
            className="ml-auto"
          />
        </label>
      )}
    />
  );
};

export default CheckoutForm;
