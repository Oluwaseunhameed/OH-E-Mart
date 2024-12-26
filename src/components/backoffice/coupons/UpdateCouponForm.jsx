"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { convertIsoDateToNormal, generateCouponCode, generateIsoFormattedDate } from "@/lib/utils";
import Form from "@/components/Form";
import { makePostRequest } from "@/lib/apiRequest";
import toast from "react-hot-toast";

export default function UpdateCouponForm({ coupon }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState({
    title: coupon?.title || "",
    couponCode: coupon?.couponCode || "",
    expiryDate: coupon?.expiryDate || "",
    discountAmount: coupon?.discountAmount || 0,
    discountType: coupon?.discountType || "",
    isPublished: coupon?.isPublished ?? true,
  });

  useEffect(() => {
    if (formState.title && formState.expiryDate) {
      const generatedCode = generateCouponCode(formState.title, formState.expiryDate);
      setFormState((prevValues) => ({
        ...prevValues,
        couponCode: generatedCode,
      }));
    }
  }, [formState.title, formState.expiryDate]);

  const handleFieldChange = (name, value) => {
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formFields = [
    {
      name: "title",
      label: "Coupon Name",
      placeholder: "Type your Coupon Name",
      validation: { required: "Coupon Name is required" },
      value: formState.title,
    },
    {
      name: "expiryDate",
      label: "Coupon Expiry Date",
      placeholder: "Select expiry date",
      type: "date",
      validation: { required: "Coupon Expiry Date is required" },
      value: convertIsoDateToNormal(formState.expiryDate) || "2024-12-31",
    },
    {
      name: "couponCode",
      label: "Coupon Code",
      placeholder: "Coupon Code will be generated automatically",
      value: formState.couponCode,
      readOnly: true, // Make the couponCode input read-only
    },
    {
      name: "discountAmount",
      label: "Discount Amount",
      type: "number",
      placeholder: "Type your coupon discount amount",
      validation: { required: "Coupon Discount Amount is required" },
      value: formState.discountAmount,
      readOnly: false,
    },
    {
      name: "discountType",
      label: "Select Discount Type",
      type: "select",
      validation: { required: "The select coupon discount type field is required" },
      options: [
        { id: '2', label: "Percentage", value: "PERCENTAGE" },
        { id: '3', label: "Fixed", value: "FIXED" },
      ],
      value: formState.discountType,
    },
    {
      name: "isPublished",
      label: "Publish Your Coupon",
      type: "toggle",
      value: formState.isPublished,
    },
  ];

  const onSubmit = async (data, reset) => {
    try {
      const formData = {
        ...data,
        isPublished: formState.isPublished,
        discountAmount: parseFloat(formState.discountAmount),
        discountType: formState.discountType.toUpperCase(),
      };
      const isoFormattedDate = generateIsoFormattedDate(formData.expiryDate);
      formData.expiryDate = isoFormattedDate;
      console.log("Form Data:", formData);
      await makePostRequest(setLoading, `api/coupons/${coupon.id}`, formData, "Coupon", reset, "PUT");

      toast.success("Coupon Updated Successfully");
      router.push("/dashboard/coupons");
    } catch (error) {
      console.error("Error updating coupon data:", error);
    }
  };

  return (
    <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
      <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
        <Form
          onSubmit={onSubmit}
          formFields={formFields}
          buttonText="Update Coupon"
          loading={loading}
          onFieldChange={handleFieldChange}
          formInputData={formState}
        />
      </div>
    </div>
  );
};
