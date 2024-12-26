"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { generateSlug } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import { useSession } from "next-auth/react";

export default function UpdateVendorForm({ vendor = {} }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // To track loading state
  const [isActive] = useState(true);
  const [formState, setFormState] = useState({
    name: vendor?.name || "",
    subtitle: vendor?.subtitle || "",
    businessDescription: vendor?.businessDescription || "",
    phone: vendor?.phone || "",
    email: vendor?.email || "",
    physicalAddress: vendor?.physicalAddress || "",
    contactPerson: vendor?.contactPerson || "",
    contactPersonPhone: vendor?.contactPersonPhone || "",
    facebookUrl: vendor?.facebookUrl || "",
    linkedinUrl: vendor?.linkedinUrl || "",
    twitterUrl: vendor?.twitterUrl || "",
    pinterestUrl: vendor?.pinterestUrl || "",
    profileCoverUrl: vendor?.profileCoverUrl || "",
    logoImageUrl: vendor?.logoImageUrl || "",
    isActive: vendor?.isActive ?? true,

  });
  const {data: session} = useSession()

  useEffect(() => {
    if (!session) {
      router.push("/login");
    }
  }, [session, router]);

  if (session?.user?.role === "ADMIN") {
    const formFields = [
      {
        name: "name",
        label: "Vendor's Full Name",
        placeholder: "Type Vendor's full name here..",
        validation: { required: "Vendor's full name field is required" },
        value: formState.name,
      },
      {
        name: "subtitle",
        label: "Business Sub-title",
        placeholder: "Type Business subtitle here..",
        value: formState.subtitle,
      },
      {
        name: "businessDescription",
        label: "Business Description",
        placeholder: "Type your business description here..",
        value: formState.businessDescription,
      },
      {
        name: "phone",
        label: "Vendor's Phone number",
        type: "tel",
        placeholder: "Type Vendor's phone number here..",
        validation: { required: "Vendor's phone number field is required" },
        value: formState.phone,
      },
      {
        name: "email",
        label: "Vendor's Email Address",
        type: "email",
        placeholder: "Type Vendor's email address here..",
        validation: { required: "Vendor's email address field is required" },
        value: formState.email,
      },
      {
        name: "physicalAddress",
        label: "Vendor's Physical Address",
        placeholder: "Type Vendor's physical address here..",
        validation: { required: "Vendor's physical address field is required" },
        value: formState.physicalAddress,
      },
      {
        name: "contactPerson",
        label: "Vendor's Contact Person",
        placeholder: "Type here..",
        validation: { required: "Vendor's contact person is required" },
        value: formState.contactPerson,
      },
      {
        name: "contactPersonPhone",
        label: "Vendor's Contact Phone",
        placeholder: "Type here..",
        validation: { required: "Vendor's contact phone number is required" },
        value: formState.contactPersonPhone,
      },
      {
        name: "facebookUrl",
        label: "Facebook Url",
        placeholder: "Type here..",
        type: "url",
        value: formState.facebookUrl,
      },
      {
        name: "linkedinUrl",
        label: "LinkedIn Url",
        placeholder: "Type here..",
        type: "url",
        value: formState.linkedinUrl,
      },
      {
        name: "twitterUrl",
        label: "Twitter Url",
        placeholder: "Type here..",
        type: "url",
        value: formState.twitterUrl,
      },
      {
        name: "pinterestUrl",
        label: "Pinterest Url",
        placeholder: "Type here..",
        type: "url",
        value: formState.pinterestUrl,
      },
      {
        name: "profileCoverUrl",
        label: "Vendor Profile Cover",
        type: "custom",
        component: <ImageInput setImageUrls={handleProfileImageUpdate} imageUrls={formState.profileCoverUrl} endpoint="vendorImageUploader"/>, // Pass setImageUrl as a prop
      },
      {
        name: "logoImageUrl",
        label: "Vendor Logo",
        type: "custom",
        component: <ImageInput setImageUrls={handleLogoImageUpdate} imageUrls={formState.logoImageUrl} endpoint="vendorLogoImageUploader"/>, // Vendor logo upload
      },
      {
        name: "isActive",
        label: "Vendor Status",
        type: "toggle",
        value: formState.isActive || isActive,
      }
    ];

    // Handle field changes
    function handleFieldChange(name, value) {
      setFormState((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

  function handleProfileImageUpdate(profileCoverUrl) {
    setFormState((prev) => ({
      ...prev,
      profileCoverUrl,
    }));
  };

  function handleLogoImageUpdate(logoImageUrl) {
    setFormState((prev) => ({
      ...prev,
      logoImageUrl,
    }));
  };

    const onSubmit = async (data, reset) => {
      try {
        data.profileCoverUrl = formState.profileCoverUrl;
        data.logoImageUrl = formState.logoImageUrl;
        data.userId = session?.user?.id;
        data.slug = generateSlug(data.name)
        data.isActive = isActive;

        console.log("Submitting Vendor Data:", data);

        // Submit the data
        await makePostRequest(setLoading, `api/vendors/${vendor.id}`, data, "Vendor", reset, "PUT");

        // // Navigate to the product list
        router.push("/dashboard/vendors");
        toast.success("Vendor Updated successfully!");
      } catch (error) {
        console.error("Error updating Vendor:", error.message || error);
        toast.error("Failed to update vendor. Please try again.");
      }
    }

    return (
      <>
        <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
          <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
            <Form
              onSubmit={onSubmit}
              formFields={formFields}
              buttonText="Update Vendor"
              loading={loading}
              onFieldChange={handleFieldChange} // Passing the handleFieldChange to Form component
              formInputData={formState}
            />
          </div>
        </div>
      </>
    );
  }
  return null
}
