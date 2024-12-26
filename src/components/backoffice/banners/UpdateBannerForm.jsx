"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import toast from "react-hot-toast";

export default function UpdateBannerForm({banner}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState({
    urlName: banner?.urlName || "",
    url: banner?.url || "",
    imageDescription: banner?.imageDescription,
    imageUrl: banner?.imageUrl ? [banner.imageUrl] : [],
    isPublished: banner?.isPublished ?? true,
  });

  const handleFieldChange = (name, value) => {
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpdate = (imageUrl) => {
    console.log("Updated Image URLs:", imageUrl);
    setFormState((prev) => ({
      ...prev,
      imageUrl,
    }));
  };

  const onSubmit = async (data, reset) => {
    const formData = {
      ...data,
      imageUrl: formState.imageUrl,
      isPublished: formState.isPublished,
    };

    console.log("Form Data:", formData);

    await makePostRequest(
      setLoading,
      `api/banners/${banner.id}`,
      formData,
      "Banner",
      reset,
      "PUT"
    );
    toast.success("Banner Updated Successfully.");
    router.push("/dashboard/banners");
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
      component: <ImageInput setImageUrls={handleImageUpdate} imageUrls={formState.imageUrl} endpoint="bannerImageUploader" />,
    },
    {
      name: "isPublished",
      label: "Publish Your Banner",
      type: "toggle",
      value: formState.isPublished,
    }
  ];

  // const onSubmit = async (data, reset) => {
  //   data.imageUrl = imageUrls;

  //   console.log("Form Data:", data);

  //   await makePostRequest(setLoading,  `api/banners/${banners.id}`, data, "Banner", reset, "PUT");
  //   setImageUrls("")
  //   router.push("/dashboard/banners");
  // };

  return (
    <>
      <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
        <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
          <Form
            onSubmit={onSubmit}
            formFields={formFields}
            buttonText="Update Banner"
            loading={loading}
            onFieldChange={handleFieldChange}
            formInputData={formState}
          />
        </div>
      </div>
    </>
  );
}
