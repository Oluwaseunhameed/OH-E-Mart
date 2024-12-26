"use client";

import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Heading from "@/components/backoffice/Heading";
import { extractSelectedIds, generateSlug } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import toast from "react-hot-toast";

export default function UpdateBlogForm( {categories, blog = {}} ) {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // To track loading state
  const [formState, setFormState] = useState({
    title: blog?.title || "",
    slug: blog?.slug || "",
    description: blog?.description || "",
    productTitle: blog?.productTitle || "",
    imageUrl: blog?.imageUrl || "",
    editorContent: blog?.editorContent || "",
    categoryId: blog?.category?.title || "",
    isPublished: blog?.isPublished ?? true,
  })

  const handleImageUpdate = (imageUrl) => {
    setFormState((prev) => ({
      ...prev,
      imageUrl,
    }));
  };

  const handleFieldChange = (name, value) => {
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formFields = [
    {
      name: "title",
      label: "Blog Title",
      placeholder: "Type your blog title",
      validation: { required: "Blog title field is required" },
      value: formState.title,
    },
    {
      name: "categoryId",
      label: "Select Category",
      type: "select",
      validation: { required: "Category field is required" },
      options: categories,
      value: formState.categoryId
    },
    {
      name: "description",
      label: "Blog Description",
      placeholder: "Type your blog description",
      type: "textarea",
      validation: { required: "Blog description field is required" },
      value: formState.description,
    },
    { name: "editorContent", label: "Blog Content", type: "richText", validation: { required: "Blog Content is required" }, value: formState.editorContent },
    {
      name: "image",
      type: "custom",
      component: <ImageInput setImageUrls={handleImageUpdate} imageUrls={formState.imageUrl} endpoint="blogImageUploader"/>,
    },
    {
      name: "isPublished",
      label: "Publish Your Blog",
      type: "toggle",
      value: formState.isPublished, // Bind parent state
    },
  ];

  const onSubmit = async (data, reset) => {
    try {
      delete data.image
      console.log("SHOW DATAA ::::::: ", data)
      // const updatedData = {
      data.imageUrl = formState.imageUrl,
      data.slug = generateSlug(data.title),
      // };
      console.log("Form Data:", data);

      if (typeof data?.categoryId === "string") {
        data.categoryId = [data?.categoryId];
      }
      data.categoryId = extractSelectedIds(formFields, "categoryId", data);
      console.log("Form Data 2:", data);
      await makePostRequest(setLoading, `api/blogs/${blog.id}`, data, "Blog", reset, "PUT");
      router.push("/dashboard/blogs");
      toast.success("Blog Updated successfully!");
    } catch (error) {
      console.error("Error updating blog:", error.message || error);
      toast.error("Failed to update blog. Please try again.");
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Update Blog" />
        <button
          onClick={() => router.push("/dashboard/blogs")}
          className="text-gray-500 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none mr-8"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </button>
      </div>
      <Breadcrumbs px="px-14"/>
      <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
        <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
          <Form
            onSubmit={onSubmit}
            formFields={formFields}
            buttonText="Save New Blog"
            loading={loading}
            onFieldChange={handleFieldChange}
            formInputData={formState}
          />
        </div>
      </div>
    </>
  );
}
