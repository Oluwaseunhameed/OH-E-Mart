"use client";

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Heading from "@/components/backoffice/Heading";
import { generateSlug } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { useSession } from "next-auth/react";

export default function NewVendor() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // To track loading state
  const [isActive, setIsActive] = useState(true);
  const [imageUrl, setImageUrl] = useState(""); 
  const [logoImageUrl, setLogoImageUrl] = useState("");
  const {data: session} = useSession()

  useEffect(() => {
    if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
      return router.back();
    }
  }, [session, router]);

  const formFields = [
    {
      name: "name",
      label: "Vendor's Full Name",
      placeholder: "Type Vendor's full name here..",
      validation: { required: "Vendor's full name field is required" },
    },
    {
      name: "subtitle",
      label: "Business Sub-title",
      placeholder: "Type Business subtitle here..",
    },
    {
      name: "businessDescription",
      label: "Business Description",
      placeholder: "Type your business description here..",
    },
    {
      name: "phone",
      label: "Vendor's Phone number",
      type: "tel",
      placeholder: "Type Vendor's phone number here..",
      validation: { required: "Vendor's phone number field is required" },
    },
    {
      name: "email",
      label: "Vendor's Email Address",
      type: "email",
      placeholder: "Type Vendor's email address here..",
      validation: { required: "Vendor's email address field is required" },
    },
    {
      name: "physicalAddress",
      label: "Vendor's Physical Address",
      placeholder: "Type Vendor's physical address here..",
      validation: { required: "Vendor's physical address field is required" },
    },
    {
      name: "contactPerson",
      label: "Vendor's Contact Person",
      placeholder: "Type here..",
      validation: { required: "Vendor's contact person is required" },
    },
    {
      name: "contactPersonPhone",
      label: "Vendor's Contact Phone",
      placeholder: "Type here..",
      validation: { required: "Vendor's contact phone number is required" },
    },
    {
      name: "facebookUrl",
      label: "Facebook Url",
      placeholder: "Type here..",
      type: "url",
    },
    {
      name: "linkedinUrl",
      label: "LinkedIn Url",
      placeholder: "Type here..",
      type: "url"
    },
    {
      name: "twitterUrl",
      label: "Twitter Url",
      placeholder: "Type here..",
      type: "url",
    },
    {
      name: "pinterestUrl",
      label: "Pinterest Url",
      placeholder: "Type here..",
      type: "url"
    },
    {
      name: "profileCoverUrl",
      label: "Vendor Profile Cover",
      type: "custom",
      component: <ImageInput setImageUrls={setImageUrl} endpoint="vendorImageUploader"/>, // Pass setImageUrl as a prop
    },
    {
      name: "logoImageUrl",
      label: "Vendor Logo",
      type: "custom",
      component: <ImageInput setImageUrls={setLogoImageUrl} endpoint="vendorLogoImageUploader"/>, // Vendor logo upload
    },
    {
      name: "isActive",
      label: "Vendor Status",
      type: "toggle",
      value: isActive, // Bind parent state
    }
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
      data.profileCoverUrl = imageUrl;
      data.logoImageUrl = logoImageUrl;
      data.userId = session?.user?.id;
      data.slug = generateSlug(data.name)
      data.isActive = isActive;

      console.log("Submitting Vendor Data:", data);

      // Submit the data
      await makePostRequest(setLoading, "api/vendors", data, "Vendor", reset);

      // Navigate to the product list
      router.push("/dashboard/vendors");
      toast.success("Vendor added successfully!");
    } catch (error) {
      console.error("Error adding Vendor:", error);
      toast.error("Failed to add vendor. Please try again.");
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Add New Vendor" />
        <button
          onClick={() => router.push("/dashboard/vendors")}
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
            buttonText="Save New Vendor"
            loading={loading}
            onFieldChange={handleFieldChange} // Passing the handleFieldChange to Form component
          />
        </div>
      </div>
    </>
  );
}
