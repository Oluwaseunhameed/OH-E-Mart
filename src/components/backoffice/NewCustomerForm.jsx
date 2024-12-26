"use client";

import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Heading from "@/components/backoffice/Heading";
import Form from "@/components/Form";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { useSession } from "next-auth/react";
import ImageInput from "./ImageInput";
import { generateIsoFormattedDate } from "@/lib/utils";

export default function NewCustomerForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // To track loading state
  const [avatarImageUrl, setAvatarImageUrl] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [isActive, setIsActive] = useState(true);
  const { data: session } = useSession()

  const formFields = [
    {
      name: "name",
      label: "Full name",
      placeholder: "Enter your name here..",
      validation: { required: "Name field is required" },
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "Enter your email address",
      validation: { required: "Email field is required" },
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "Enter password",
      validation: { required: "Password field is required" },
    },
    {
      name: "gender",
      label: "Gender",
      type: "select",
      placeholder: "Enter password",
      validation: { required: "The select role field is required" },
      multiple: false,
      options: [
        { id: '1', label: "Male", value: "male" },
        { id: '2', label: "Female", value: "female" },
      ]
    },
    {
      name: "addressLine1",
      label: "Address",
      placeholder: "Enter your house address here..",
      validation: { required: "Address field is required" },
    },
    {
      name: "addressLine2",
      label: "Addiontional Address",
      placeholder: "Enter your other house address here..",
    },
    {
      name: "phone",
      type: "phone",
      label: "Phone No.",
      placeholder: "Enter your number here..",
      validation: { required: "Phone number field is required" },
    },
    {
      name: "additionalPhone",
      type: "phone",
      label: "Additional Phone no.",
      placeholder: "Enter your other phone number here..",
    },
    {
      name: "city",
      label: "City",
      placeholder: "Enter city here..",
      validation: { required: "City field is required" },
    },
    {
      name: "state",
      label: "State",
      placeholder: "Enter state here..",
      validation: { required: "State field is required" },
    },
    {
      name: "country",
      label: "Country",
      placeholder: "Enter country here..",
      validation: { required: "Country field is required" },
    },
    {
      name: "postalCode",
      label: "Postal Code / Zip Code",
      placeholder: "Enter your postal code here..",
      validation: { required: "Postal code field is required" },
    },
    {
      name: "dateOfBirth",
      label: "Date of Birth",
      type: "date",
      placeholder: "Enter your date of birth here..",
      validation: { required: "Date of Birth field is required" },
    },
    {
      name: "role",
      label: "Role",
      type: "select",
      validation: { required: "The select role field is required" },
      multiple: false,
      options: [
        { id: '1', label: "USER", value: "USER" },
        { id: '2', label: "VENDOR", value: "VENDOR" },
        { id: '3', label: "ADMIN", value: "ADMIN" },
        { id: '4', label: "MODERATOR", value: "MODERATOR" }
      ]
    },
    {
      name: "additionalInfo",
      label: "Additional Info",
      placeholder: "Enter other info here..",
    },
    {
      name: "avatar",
      label: "Profile Picture",
      type: "custom",
      component: <ImageInput setImageUrls={setAvatarImageUrl} endpoint="customerAvatarImageUploader"/>,
    },
    {
      name: "profileCoverUrl",
      label: "Profile Cover Picture",
      type: "custom",
      component: <ImageInput setImageUrls={setCoverImageUrl} endpoint="customerCoverImageUploader"/>,
    },
    {
      name: "isActive",
      label: "Customer Status",
      type: "toggle",
      value: isActive, // Bind parent state
    },
  ];

  const handleFieldChange = (field, value) => {
    if (field === "isActive") {
      setIsActive(value); // Sync state with form field
    }
  };

  const onSubmit = async (data, reset) => {
    try {
      data.dateOfBirth = generateIsoFormattedDate(data.dateOfBirth)
      data.isActive = isActive;
      data.avatar = avatarImageUrl;
      data.profileCoverUrl = coverImageUrl;
      data.shippingAddress = {
        userId: session?.user?.id,
        name: data.name,
        email: data.email,
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2 || "",
        city: data.city,
        state: data.state,
        country: data.country,
        phone: data.phone,
        additionalPhone: data.additionalPhone || "",
        additionalInfo: data.additionalInfo || "",
        postalCode: data.postalCode
      }
      console.log("Processed Customer Data:", data);

      // Submit the data
      await makePostRequest(setLoading, "api/customers", data, "Customer", reset);

      // // Navigate to the product list
      router.push("/dashboard/customers");
      toast.success("Customer created successfully!");
    } catch (error) {
      console.log("Error creating customer:", error.message);
      toast.error("Failed to create customer. Please try again.");
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Add New Customer" />
        <button
          onClick={() => router.push("/dashboard/customers")}
          className="text-gray-500 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none mr-8"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </button>
      </div>
      <Breadcrumbs px="px-14" />
      <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
        <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
          <Form
            onSubmit={onSubmit}
            formFields={formFields}
            buttonText="Save New Customer"
            loading={loading}
            onFieldChange={handleFieldChange}
          />
        </div>
      </div>
    </>
  );
}
