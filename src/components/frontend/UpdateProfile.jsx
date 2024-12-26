"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation"; 
import toast from "react-hot-toast";

import InputField from "@/components/InputField";
import CustomButton from "@/components/CustomButton";
import { useSession } from "next-auth/react";

export default function UpdateProfile({ customer }) {
  const { data: session } = useSession();
  const router = useRouter(); 

  // Move hooks outside the conditional check
  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
    // setValue,
  } = useForm({
    defaultValues: customer || {}, // Ensure defaultValues is always set
  });

  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState(customer.avatar || "");

  // Check if customer data is available before rendering
  if (Object.keys(customer).length === 0) {
    return <p className="text-red-500">No user data available.</p>;
  }

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const updatedData = {
        ...customer,
        shippingAddresses: {
          phone: data?.phone
        },
        ...data,
        avatar
      }
      console.log("SHOW DATA >>>>>> ", data)
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const response = await fetch(`${baseUrl}/api/customers/${session?.user?.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      const result = await response.json();
      if (response.ok) {
        toast.success(result.message || "Profile updated successfully");
        router.push("/customer/my-account");
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (error) {
      console.log("Failed to update profile. Please try again.", error.message || error)
      toast.error("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white dark:bg-custom-gray-800 rounded-lg shadow-lg">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <div className="col-span-1 md:col-span-2 lg:col-span-3">
              <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">Customer Information</h3>
            </div>

            <InputField
              id="name"
              label="Full Name"
              register={register}
              errors={errors.name}
              clearErrors={clearErrors}
            />
            <InputField
              id="gender"
              label="Gender"
              type="select"
              options={[
                { value: "", label: "Select Gender" },
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
              ]}
              register={register}
              errors={errors.gender}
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
              id="email"
              type="email"
              label="Email Address"
              register={register}
              errors={errors.email}
              clearErrors={clearErrors}
            />

            <InputField
              id="avatar"
              label="Profile Picture"
              type="image"
              setImageUrls={setAvatar}
              endpoint="customerAvatarImageUploader"
              errors={errors.avatar}
            />

            <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-6">
              <CustomButton type="submit" variant="primary" disabled={loading} className="w-full">
                {loading ? "Submitting..." : "Update Profile"}
              </CustomButton>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
