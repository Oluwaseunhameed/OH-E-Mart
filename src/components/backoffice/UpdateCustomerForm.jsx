"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import { generateIsoFormattedDate } from "@/lib/utils";

export default function UpdateCustomerForm({ user = {} }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const defaultAddress = user?.shippingAddresses?.[0] || {};
  const [formState, setFormState] = useState({
    name: user.name || "",
    email: user.email || "",
    password: "",
    role: user.role || "USER",
    gender: user.gender || "male",
    avatar: user.avatar || "",
    addressLine1: defaultAddress.addressLine1 || "",
    addressLine2: defaultAddress.addressLine2 || "",
    city: defaultAddress.city || "",
    state: defaultAddress.state || "",
    country: defaultAddress.country || "",
    phone: defaultAddress.phone || "",
    postalCode: defaultAddress.postalCode || "",
    additionalPhone: defaultAddress.additionalPhone || "",
    additionalInfo: defaultAddress.additionalInfo || "",
    dateOfBirth: user.profileCoverUrl?.dateOfBirth || "",
    address: user.profileCoverUrl?.address || "",
    isActive: user.profileCoverUrl?.isActive ?? true,
  });

  const handleImageUpdate = (avatar) => {
    setFormState((prev) => ({ ...prev, avatar }));
  };

  const handleFieldChange = (name, value) => {
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (data, reset) => {
    try {
      const updatedData = {
        ...data,
        isActive: formState.isActive,
        avatar: formState.avatar,
        shippingAddress: {
          id: user?.shippingAddresses.id,
          addressLine1: formState.addressLine1 || "",
          addressLine2: formState.addressLine2 || "",
          city: formState.city || "",
          state: formState.state || "",
          country: formState.country || "",
          phone: formState.phone || "",
          postalCode: formState.postalCode || "",
          additionalPhone: formState.additionalPhone || "",
          additionalInfo: formState.additionalInfo || "",
        },
        profileCoverUrl: {
          id: user.profileCoverUrl.id,
          dateOfBirth: formState.dateOfBirth || "",
          address: formState.address || "",
        },
        dateOfBirth: generateIsoFormattedDate(formState?.dateOfBirth),
      };
      await makePostRequest(
        setLoading,
        `api/customers/${user.id}`,
        updatedData,
        "Customer",
        reset,
        "PUT"
      );
      router.push("/dashboard/customers");
      toast.success("Customer updated successfully!");
    } catch (error) {
      console.error("Error updating customer:", error.message || error);
      toast.error("Failed to update customer. Please try again.");
    }
  };

  const formFields = [
    { name: "name", label: "Full name", placeholder: "Enter your name", validation: { required: "Name is required" }, value: formState.name },
    { name: "email", label: "Email Address", type: "email", placeholder: "Enter your email", validation: { required: "Email is required" }, value: formState.email },
    { name: "password", label: "Password", type: "password", placeholder: "Enter password", value: formState.password },
    { name: "gender", label: "Gender", type: "select", options: [{ id: "1", label: "Male", value: "male" }, { id: "2", label: "Female", value: "female" }], value: formState.gender },
    { name: "addressLine1", label: "Address", placeholder: "Enter address", validation: { required: "Address is required" }, value: formState.addressLine1 },
    { name: "city", label: "City", placeholder: "Enter city", validation: { required: "City is required" }, value: formState.city },
    { name: "state", label: "State", placeholder: "Enter state", validation: { required: "State is required" }, value: formState.state },
    { name: "country", label: "Country", placeholder: "Enter country", validation: { required: "Country is required" }, value: formState.country },
    { name: "phone", label: "Phone No.", placeholder: "Enter phone number", validation: { required: "Phone number is required" }, value: formState.phone },
    { name: "postalCode", label: "Postal Code", placeholder: "Enter postal code", value: formState.postalCode },
    { name: "dateOfBirth", label: "Date of Birth", type: "date", value: formState.dateOfBirth },
    { name: "role", label: "Role", type: "select", options: [{ id: "1", label: "USER", value: "USER" }, { id: "2", label: "VENDOR", value: "VENDOR" }, { id: "3", label: "ADMIN", value: "ADMIN" }, { id: "4", label: "MODERATOR", value: "MODERATOR" }], value: formState.role },
    { name: "avatar", label: "Profile Picture", type: "custom", component: <ImageInput setImageUrls={handleImageUpdate} imageUrls={formState.avatar} endpoint="customerAvatarImageUploader" />, value: formState.avatar },
    { name: "isActive", label: "Customer Status", type: "toggle", value: formState.isActive },
  ];

  return (
    <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
      <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
        <Form
          onSubmit={onSubmit}
          formFields={formFields}
          buttonText="Update Customer"
          loading={loading}
          onFieldChange={handleFieldChange}
          formInputData={formState}
        />
      </div>
    </div>
  );
}
