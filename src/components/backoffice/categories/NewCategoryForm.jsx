"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateSlug } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";

export default function NewCategory() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // To track loading state
  const [imageUrls, setImageUrls] = useState(""); // To track image URL
  const [isActive, setIsActive] = useState(true);

  const formFields = [
    {
      name: "title",
      label: "Category Title",
      placeholder: "Type the category title",
      validation: { required: "Title is required" },
    },
    {
      name: "description",
      label: "Category Description",
      placeholder: "Type the category description",
      type: "textarea",
    },
    {
      name: "image",
      label: "Category Image",
      type: "custom",
      component: <ImageInput setImageUrls={setImageUrls} endpoint="categoryImageUploader"/>, // Pass setImageUrl as a prop
    },
    {
      name: "isPublished",
      label: "Publish Your Category",
      type: "toggle",
      value: isActive, // Bind parent state
    },
  ];

  const handleFieldChange = (name, value) => {
    if (name === "isPublished") {
      setIsActive(value); // Sync state with form field
    }
    console.log(`${name} updated to:`, value);
  };

  const onSubmit = async (data, reset) => {
    const slug = generateSlug(data.title);
    const formData = {
      ...data,
      slug,
      imageUrl: imageUrls || null,
      isPublished: isActive,
    };

    console.log("Form Data:", formData);

    await makePostRequest(setLoading, "api/categories", formData, "Category", reset);
    setImageUrls("");
    router.push("/dashboard/categories");
  };

  return (
    <>
      <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
        <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
          <Form
            onSubmit={onSubmit}
            formFields={formFields}
            buttonText="Save New Category"
            loading={loading}
            onFieldChange={handleFieldChange}
          />
        </div>
      </div>
    </>
  );
}
