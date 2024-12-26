"use client";

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Heading from "@/components/backoffice/Heading";
import { generateSlug } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { useSession } from "next-auth/react";

export default function NewBlog( {categories} ) {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // To track loading state
  const [imageUrl, setImageUrl] = useState(""); // To track image URL
  const [isActive, setIsActive] = useState(true);

  const {data: session} = useSession()

  useEffect(() => {
    if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
      return router.back();
    }
  }, [session, router]);

  const formFields = [
    {
      name: "title",
      label: "Blog Title",
      placeholder: "Type your blog title",
      validation: { required: "Blog title field is required" },
    },
    {
      name: "categoryId",
      label: "Select Category",
      type: "select",
      validation: { required: "Category field is required" },
      options: categories,
    },
    {
      name: "description",
      label: "Blog Description",
      placeholder: "Type your blog description",
      type: "textarea",
      validation: { required: "Blog description field is required" },
    },
    { name: "editorContent", label: "Blog Content", type: "richText", validation: { required: "Blog Content is required" } },
    {
      name: "image",
      type: "custom",
      component: <ImageInput setImageUrls={setImageUrl} endpoint="blogImageUploader"/>,
    },
    {
      name: "isPublished",
      label: "Publish Your Blog",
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
    data.slug = slug;
    data.imageUrl = imageUrl;
    data.isPublished = isActive;
    data.authorId = session?.user?.id

    const blogField = formFields.find((field) => field.name === "categoryId");
    if (blogField && blogField.multiple && Array.isArray(data.blogField)) {
      data.blogField = data.blogField.map((value) => {
        const selectedOption = blogField.options.find(
          (option) => option.value === value
        );
        return selectedOption ? selectedOption.id : null;
      }).filter((id) => id !== null); // Remove null values if any
    } else if (blogField && !blogField.multiple) {
      const selectedOption = blogField.options.find(
        (option) => option.value === data.categoryId
      );
      data.categoryId = selectedOption ? selectedOption.id : null;
    }

    console.log("Form Data:", data);

    await makePostRequest(setLoading, "api/blogs", data, "Blog", reset);
    setImageUrl("");
    router.push("/dashboard/blogs");
  };

  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Add New Blog" />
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
          />
        </div>
      </div>
    </>
  );
}
