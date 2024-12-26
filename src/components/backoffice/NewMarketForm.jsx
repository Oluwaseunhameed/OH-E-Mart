"use client";

import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Heading from "@/components/backoffice/Heading";
import { generateSlug } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";

export default function NewMarketForm({ categories=[]}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // To track loading state
  const [isActive, setIsActive] = useState(true);
  const [imageUrl, setImageUrl] = useState("");

  const formFields = [
    {
      name: "title",
      label: "Market Title",
      placeholder: "Market title here..",
      validation: { required: "Market title field is required" },
    },
    {
      name: "categoryIds",
      label: "Select Categories",
      type: "select",
      validation: { required: "The select category field is required" },
      multiple: true,
      options: categories
    },
    {
      name: "description",
      label: "Market Description",
      placeholder: "Type here..",
      type: "textarea",
      validation: { required: "Market description field is required" },
    },
    {
      name: "marketLogoUrl",
      type: "custom",
      component: <ImageInput setImageUrls={setImageUrl} endpoint="marketLogoUploader" />, // Pass setImageUrl as a prop
    },
    {
      name: "isActive",
      label: "Market Status",
      type: "toggle",
      value: isActive, // Bind parent state
    },
  ];

  // Handle field changes
  const handleFieldChange = (field, value) => {
    if (field === "isActive") {
      setIsActive(value); // Sync state with form field
    }
    console.log(`${field} updated to:`, value);
  };

  const onSubmit = async (data, reset) => {
    try {
      const slug = generateSlug(data.title);

      // Extract categoryIds from selected options
      const categoryOptions = formFields.find((field) => field.name === "categoryIds")?.options;
      const selectedCategoryIds = data.categoryIds.map((category) => {
        const matchedOption = categoryOptions.find((option) => option.value === category);
        return matchedOption?.id; // Return the id of the selected category
      });

      data.slug = slug;
      data.isActive = isActive;
      data.marketLogoUrl = imageUrl;
      data.categoryIds = selectedCategoryIds;

      console.log("Processed Market Data:", data);

      // Submit the data
      await makePostRequest(setLoading, "api/markets", data, "Market", reset);

      // Navigate to the product list
      router.push("/dashboard/markets");
      toast.success("Market added successfully!");
    } catch (error) {
      console.log("Error adding market:", error.message);
      toast.error("Failed to add market. Please try again.");
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Add New Market" />
        <button
          onClick={() => router.push("/dashboard/markets")}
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
            buttonText="Save New Market"
            loading={loading}
            onFieldChange={handleFieldChange} // Passing the handleFieldChange to Form component
          />
        </div>
      </div>
    </>
  );
}
