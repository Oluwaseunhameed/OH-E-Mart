"use client";

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Heading from "@/components/backoffice/Heading";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { useSession } from "next-auth/react";

export default function NewBanner() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // To track loading state
  const [imageUrls, setImageUrls] = useState(""); // To track image URL
  const [isActive, setIsActive] = useState(true);
  const { data: session } = useSession();

  useEffect(() => {
    if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
      return router.back();
    }
  }, [session, router]);

  const handleFieldChange = (name, value) => {
    if (name === "isPublished") {
      setIsActive(value); // Sync state with form field
    }
    console.log(`${name} updated to:`, value);
  };

  const formFields = [
    {
      name: "urlName",
      label: "Link(url) Name",
      placeholder: "Type the link name",
      validation: { required: "Link name is required" },
    },
    {
      name: "url",
      label: "Link - (url)",
      placeholder: "Type the url here...",
      validation: { required: "Url is required" },
    },
    {
      name: "imageDescription",
      label: "Image Description",
      placeholder: "Type the image description here...",
      validation: { required: "Image Description is required" },
    },
    {
      name: "imageUrl",
      label: "Banner Image",
      type: "custom",
      component: <ImageInput setImageUrls={setImageUrls} endpoint="bannerImageUploader" />, // Pass setImageUrl as a prop
    },
    {
      name: "isPublished",
      label: "Publish Your Banner",
      type: "toggle",
      value: isActive, // Bind parent state
    }
  ];

  const onSubmit = async (data, reset) => {
    data.imageUrl = imageUrls;

    console.log("Form Data:", data);

    await makePostRequest(setLoading, "api/banners", data, "Banner", reset);
    setImageUrls("")
    router.push("/dashboard/banners");
  };
  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="New Banner" />
        <button
          onClick={() => router.push("/dashboard/banners")}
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
            buttonText="Save New Banner"
            loading={loading}
            onFieldChange={handleFieldChange}
          />
        </div>
      </div>
    </>
  );
}
