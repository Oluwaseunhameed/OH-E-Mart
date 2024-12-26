"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { generateSlug } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";

export default function UpdateMarketForm( { market = {} } ) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState({
    title: market?.title || "",
    slug: market?.slug || "",
    description: market?.description || "",
    marketLogoUrl: market?.marketLogoUrl || "",
    isActive: market?.isActive ?? true,

  });

  const handleImageUpdate = (marketLogoUrl) => {
    setFormState((prev) => ({
      ...prev,
      marketLogoUrl,
    }));
  };

  const handleFieldChange = (name, value) => {
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (data, reset) => {
    try {

      delete data.images
      const updatedData = {
        ...data,
        description: formState.description,
        marketLogoUrl: formState.marketLogoUrl,
        slug: generateSlug(data.title),
        isActive: formState.isActive
      };
      console.log("Form Data:", updatedData);

      await makePostRequest(setLoading, `api/markets/${market.id}`, updatedData, "Market", reset, "PUT");

      router.push("/dashboard/markets");
      toast.success("Market Updated successfully!");
    } catch (error) {
      console.error("Error updating market:", error.message || error);
      toast.error("Failed to update market. Please try again.");
    }
  };

  const formFields = [
    {
      name: "title",
      label: "Market Title / Name",
      placeholder: "Type the market name",
      validation: { required: "Market title is required" },
      value: formState.title,
    },
    {
      name: "description",
      label: "Market Description",
      placeholder: "Type the market description",
      validation: { required: "Market description is required" },
      value: formState.description,
    },
    {
      name: "marketLogoUrl",
      type: "custom",
      component: <ImageInput setImageUrls={handleImageUpdate} imageUrls={formState.marketLogoUrl} endpoint="marketLogoUploader" />,
    },
    {
      name: "isActive",
      label: "Market Status",
      type: "toggle",
      value: formState.isActive || isActive, // Bind parent state
    },
  ];

  return (
    <>
      <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
        <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
          <Form
            onSubmit={onSubmit}
            formFields={formFields}
            buttonText="Update Market"
            loading={loading}
            onFieldChange={handleFieldChange}
            formInputData={formState}
          />
        </div>
      </div>
    </>
  );
}
