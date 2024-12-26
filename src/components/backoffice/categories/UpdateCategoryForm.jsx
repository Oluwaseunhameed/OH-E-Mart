"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateSlug } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import toast from "react-hot-toast";

export default function UpdateCategoryForm({ category }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState({
    title: category?.title || "",
    description: category?.description || "",
    imageUrls: category?.imageUrl ? [category.imageUrl] : [],
    isPublished: category?.isPublished ?? true,
  });

  const handleFieldChange = (name, value) => {
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpdate = (imageUrls) => {
    console.log("Updated Image URLs:", imageUrls); // Log the updated image URLs
    setFormState((prev) => ({
      ...prev,
      imageUrls,
    }));
  };

  const onSubmit = async (data, reset) => {
    const slug = generateSlug(data.title);

    const formData = {
      ...data,
      slug,
      imageUrl: formState.imageUrls,
      isPublished: formState.isPublished,
    };

    console.log("Form Data:", formData);

    await makePostRequest(
      setLoading,
      `api/categories/${category.id}`,
      formData,
      "Category",
      reset,
      "PUT"
    );
    toast.success("Category Updated Successfully.");
    router.push("/dashboard/categories");
  };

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
      component: (
        <ImageInput
          setImageUrls={handleImageUpdate}
          imageUrls={formState.imageUrls}
          endpoint="categoryImageUploader"
        />
      ),
    },
    {
      name: "isPublished",
      label: "Publish Your Category",
      type: "toggle",
      value: formState.isPublished,
    },
  ];

  return (
    <>
      <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
        <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
          <Form
            onSubmit={onSubmit}
            formFields={formFields}
            buttonText="Update Category"
            loading={loading}
            onFieldChange={handleFieldChange}
            formInputData={formState}
          />
        </div>
      </div>
    </>
  );
}
