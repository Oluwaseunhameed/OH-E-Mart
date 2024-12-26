"use client";

import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Heading from "@/components/backoffice/Heading";
import { generateCouponCode, generateIsoFormattedDate } from "@/lib/utils";
import Form from "@/components/Form";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { useSession } from "next-auth/react";

export default function NewCoupon() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isActive, setIsActive] = useState(true);

  // Default form field values
  const [formValues, setFormValues] = useState({
    title: "",
    expiryDate: "",
    couponCode: "",
  });

  const { data: session } = useSession();

  useEffect(() => {
    if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
      return router.back();
    }
  }, [session, router]);

  // Effect to watch changes in title or expiryDate and generate coupon code
  useEffect(() => {
    if (formValues.title && formValues.expiryDate) {
      const generatedCode = generateCouponCode(formValues.title, formValues.expiryDate);
      setFormValues((prevValues) => ({
        ...prevValues,
        couponCode: generatedCode,
      }));
    }
  }, [formValues.title, formValues.expiryDate]);

  const handleFieldChange = (field, value) => {
    if (field === "isPublished") {
      setIsActive(value); // Sync state with form field
    }
    setFormValues((prevValues) => ({
      ...prevValues,
      [field]: value,
    }));
  };

  const formFields = [
    {
      name: "title",
      label: "Coupon Name",
      placeholder: "Type your Coupon Name",
      validation: { required: "Coupon Name is required" },
      value: formValues.title,
    },
    {
      name: "expiryDate",
      label: "Coupon Expiry Date",
      placeholder: "Select expiry date",
      type: "date",
      validation: { required: "Coupon Expiry Date is required" },
      value: formValues.expiryDate,
    },
    {
      name: "couponCode",
      label: "Coupon Code",
      placeholder: "Coupon Code will be generated automatically",
      value: formValues.couponCode,
      readOnly: true, // Make the couponCode input read-only
    },
    {
      name: "discountAmount",
      label: "Discount Amount",
      type: "number",
      placeholder: "Type your coupon discount amount",
      validation: { required: "Coupon Discount Amount is required" },
      value: formValues.discountAmount,
      readOnly: false,
    },
    {
      name: "discountType",
      label: "Select Discount Type",
      type: "select",
      validation: { required: "The select coupon discount type field is required" },
      options: [
        { id: '2', label: "Percentage", value: "percentage" },
        { id: '3', label: "Fixed", value: "fixed" }
      ],
      validation: { required: "Coupon Discount Type is required" },
    },
    {
      name: "isPublished",
      label: "Publish Your Coupon",
      type: "toggle",
      value: isActive, // Bind parent state
    }
  ];

  const onSubmit = async (data, reset) => {
    try {
      const isoFormattedDate = generateIsoFormattedDate(data.expiryDate)
      data.expiryDate = isoFormattedDate
      console.log("Form Data:", data);
      await makePostRequest(setLoading, "api/coupons", data, "Coupon", reset);

      // Navigate to the coupons dashboard after successful submission
      router.push("/dashboard/coupons");
    } catch (error) {
      console.error("Error submitting coupon data:", error);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Add New Coupon" />
        <button
          onClick={() => router.push("/dashboard/coupons")}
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
            buttonText="Save New Coupon"
            loading={loading}
            onFieldChange={handleFieldChange} // Pass the handleFieldChange function here
          />
        </div>
      </div>
    </>
  );
}
