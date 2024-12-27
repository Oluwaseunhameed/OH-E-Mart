"use client";

import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { updateCheckoutFormData, setCouponData, setTotalAmount } from "@/redux/slices/checkoutSlice"
import { formatPrice } from "@/lib/utils";

export default function Summary() {
  const dispatch = useDispatch();
  const router = useRouter();

  // Selector for cart and checkout data
  const { cart } = useSelector((state) => state.cart);
  const { formData: checkoutFormData } = useSelector((state) => state.checkout);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm();

  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [country, setCountry] = useState(checkoutFormData?.country || "");
  const [state, setState] = useState(checkoutFormData?.state || "");
  const [city, setCity] = useState(checkoutFormData?.city || "");
  const [zipCode, setZipCode] = useState(checkoutFormData?.zipCode || "");

  // Calculation logic
  const calculations = {
    subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    deliveryCharges: cart.length > 0 ? 80 : 0,
    discount: 0, // Initial discount amount
    shippingFee: country.toLowerCase() !== "nigeria" ? 20 : 0,
    total: 0,
  };

  const { couponData } = checkoutFormData || {};
  if (couponData) {
    const { discountAmount, discountType } = couponData;
    if (discountType === "PERCENTAGE" && discountAmount > 0) {
      calculations.discount = (calculations.subtotal * discountAmount) / 100;
    } else if (discountType === "FIXED" && discountAmount > 0) {
      calculations.discount = discountAmount;
    }
  }

  calculations.total = Math.max(
    calculations.subtotal +
      calculations.deliveryCharges +
      calculations.shippingFee -
      calculations.discount,
    0
  );

  useEffect(() => {
    dispatch(setTotalAmount(calculations.total));
  }, [calculations.total, dispatch]);

  const toggleCoupon = () => setShowCoupon((prev) => !prev);

  const onSubmit = async (data) => {
    setCheckoutLoading(true);
    try {
      // Prepare checkout data
      const checkoutData = {
        ...data,
        subtotal: calculations.subtotal,
        deliveryCharges: calculations.deliveryCharges,
        shippingFee: calculations.shippingFee,
        total: calculations.total,
        couponData: checkoutFormData?.couponData,
      };

      // Update Redux store and save to localStorage
      dispatch(updateCheckoutFormData(checkoutData));
      localStorage.setItem("checkoutData", JSON.stringify(checkoutData));

      // Reset form fields
      reset({
        country: "",
        state: "",
        city: "",
        zipCode: "",
      });

      // Navigate to the checkout page
      router.push("/checkout");
    } catch (error) {
      console.error("Error during checkout submission:", error);
    } finally {
      // Ensure loading state is reset
      setCheckoutLoading(false);
    }
  };


  const applyCoupon = async () => {
    if (!couponCode) {
      toast.error("Please enter a coupon code.");
      return;
    }

    setLoading(true);

    try {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const response = await fetch(`${baseUrl}/api/coupons/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ couponCode }),
      });

      const data = await response.json();

      if (response.ok) {
        dispatch(setCouponData(data.coupon));
        toast.success(data.message || "Coupon applied successfully!");
      } else {
        dispatch(setCouponData(null));
        toast.error(data.message || "Invalid coupon code.");
      }
    } catch (error) {
      console.error("Error applying coupon:", error);
      toast.error("Network error. Please try again.");
    } finally {
      setCouponCode("");
      setLoading(false);
    }
  };

  const handleInputChange = (setter, key) => (e) => {
    const value = e.target.value;
    setter(value);
    setValue(key, value);
    dispatch(updateCheckoutFormData({ [key]: value }));
  };

  return (
    <div className="dosis bg-blue-100 p-4 rounded shadow dark:bg-custom-gray-600 text-gray-700 dark:text-blue-100 text-lg">
      <h3 className="font-bold text-xl md:text-2xl mb-4">Summary</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
        {[
          { label: "Country", key: "country", value: country, setter: setCountry },
          { label: "State / Province", key: "state", value: state, setter: setState },
          { label: "City", key: "city", value: city, setter: setCity },
          { label: "Zip Code / Postal Code", key: "zipCode", value: zipCode, setter: setZipCode },
        ].map(({ label, key, value, setter }, idx) => (
          <div key={idx}>
            <label className="block text-lg font-medium mb-1">{label} *</label>
            <input
              type="text"
              {...register(key, { required: `${label} is required` })}
              value={value}
              onChange={handleInputChange(setter, key)}
              className="w-full border dark:border-none dark:bg-custom-gray-800 rounded px-2 py-1"
            />
            {errors[key] && (
              <p className="text-red-500 text-sm">{errors[key].message}</p>
            )}
          </div>
        ))}

        <div className="py-4 space-y-2 text-xl">
          {[
            { label: "Sub-Total:", value: calculations.subtotal },
            { label: "Delivery Charges:", value: calculations.deliveryCharges },
            { label: "Shipping Fee:", value: calculations.shippingFee },
            {
              label: "Coupon Discount:",
              value:
                couponData?.discountType === "PERCENTAGE"
                  ? `${couponData.discountAmount}%`
                  : `${calculations.discount.toFixed(2)}`,
            },
          ].map(({ label, value }, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <p>{label}</p>
              <p>{typeof value === "number" ? `${formatPrice(value.toFixed(2))}` : value}</p>
            </div>
          ))}

          <div
            className={`text-red-500 font-semibold ${couponData && Object.values(couponData).length > 0 ? "" : "cursor-pointer"} py-4`}
            onClick={toggleCoupon}
          >
            {(!couponData || Object.values(couponData).length === 0) ? "Apply Coupon" : "Coupon Applied"}
          </div>

          {(showCoupon && (!couponData || !Object.values(couponData).length > 0)) && (
            <div className="flex items-center gap-4 py-2">
              <input
                type="text"
                placeholder="Enter your coupon"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 border rounded px-4 py-2 dark:bg-custom-gray-800"
              />
              <button
                type="button"
                onClick={applyCoupon}
                className="px-4 py-2 bg-blue-500 text-white rounded"
                disabled={loading}
              >
                {loading ? "Applying..." : "Apply Coupon"}
              </button>
            </div>
          )}

          <div className="flex items-center justify-between font-bold text-xl py-4">
            <p>Total:</p>
            <p>{formatPrice(calculations.total.toFixed(2))}</p>
          </div>

          <button disabled={checkoutLoading} type="submit" className="w-full bg-blue-500 text-white py-2 rounded">
            {checkoutLoading ? "Loading..." : "Checkout"}
          </button>
        </div>
      </form>
    </div>
  );
}
