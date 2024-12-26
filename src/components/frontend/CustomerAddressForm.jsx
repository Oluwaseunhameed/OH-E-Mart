"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import InputField from "@/components/InputField";
import CustomButton from "@/components/CustomButton";
import { makePostRequest } from "@/lib/apiRequest";

export default function CustomerAddressForm({ userData }) {
  const router = useRouter();
  const [isUserDataAvailable, setIsUserDataAvailable] = useState(false);

  // Set up the form hook with default values
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    clearErrors,
    setValue,
    watch,
  } = useForm({
    defaultValues: userData || {}, // Default to empty if no userData
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userData) {
      reset(userData); // Reset form values when userData changes
      setIsUserDataAvailable(true);
    } else {
      setIsUserDataAvailable(false);
    }
  }, [userData, reset]);

  const onFieldChange = (fieldName, value) => setValue(fieldName, value);

  const onSubmit = async (data) => {
    await makePostRequest(setLoading, "api/users/address", data, "User", reset);
    router.push("/customer/address");
  };

  // Show a message if no userData is available
  if (!isUserDataAvailable) {
    return <p className="text-red-500">No address data available.</p>;
  }

  return (
    <>
      {/* Page Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white dark:bg-custom-gray-800 rounded-lg shadow-lg">
          {/* Form Body */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <InputField
              id="name"
              label="Full name"
              register={register}
              errors={errors.name}
              clearErrors={clearErrors}
            />
            <InputField
              id="phone"
              type="phone"
              label="Phone Number"
              register={register}
              errors={errors.phone}
              clearErrors={clearErrors}
            />
            <InputField
              id="additionalPhone"
              type="phone"
              label="Additional Phone Number"
              register={register}
              errors={errors.additionalPhone}
              clearErrors={clearErrors}
            />
            <InputField
              id="deliveryAddress"
              type="text"
              label="Delivery Address"
              register={register}
              errors={errors.deliveryAddress}
              clearErrors={clearErrors}
            />
            <InputField
              id="additionalInfo"
              type="text"
              label="Additional Information"
              register={register}
              errors={errors.additionalInfo}
              clearErrors={clearErrors}
            />
            <InputField
              id="state"
              type="text"
              label="State"
              register={register}
              errors={errors.state}
              clearErrors={clearErrors}
            />
            <InputField
              id="city"
              type="text"
              label="City"
              register={register}
              errors={errors.city}
              clearErrors={clearErrors}
            />
            <InputField
              id="isDefault"
              label="Set as Default Address"
              type="toggle"
              toggle={watch("isDefault")}
              onFieldChange={onFieldChange}
            />

            {/* Submit Button */}
            <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-6">
              <CustomButton type="submit" variant="primary" disabled={loading} className="w-full">
                {loading ? "Saving..." : "Save"}
              </CustomButton>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
