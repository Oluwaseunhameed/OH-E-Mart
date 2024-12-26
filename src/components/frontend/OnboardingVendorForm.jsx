"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import InputField from "@/components/InputField";
import CustomButton from "@/components/CustomButton";
import { makePostRequest } from "@/lib/apiRequest";
import { generateSlug } from "@/lib/utils";

export default function OnboardingVendorForm({ userData }) {
  const router = useRouter();

  // Initialize hooks unconditionally
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    clearErrors,
    setValue,
    watch,
  } = useForm({
    defaultValues: userData || {}, // Provide a fallback empty object
  });

  const [loading, setLoading] = useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState(userData?.profileCoverUrl || "");
  const [logoImageUrl, setLogoImageUrl] = useState(userData?.logoImageUrl || "");

  // Early return for fallback UI
  if (!userData) {
    return <p className="text-red-500">No user data available.</p>;
  }

  const onFieldChange = (fieldName, value) => setValue(fieldName, value);

  const onSubmit = async (data) => {
    data.userId = userData.id;
    data.slug = generateSlug(data.name);
    data.profileCoverUrl = profileImageUrl;
    data.logoImageUrl = logoImageUrl;
    await makePostRequest(setLoading, "api/vendors", data, "Vendor", reset);
    setProfileImageUrl("");
    setLogoImageUrl("");
    router.push("/login");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white dark:bg-custom-gray-800 rounded-lg shadow-lg">
        {/* Form Body */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Vendor Information Section */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">Vendor Information</h3>
          </div>

          <InputField
            id="name"
            label="Vendor's Full Name"
            register={register}
            errors={errors.name}
            clearErrors={clearErrors}
          />
          <InputField
            id="subtitle"
            label="Business Sub-title"
            register={register}
            errors={errors.subtitle}
            clearErrors={clearErrors}
          />
          <InputField
            id="businessDescription"
            label="Business Description"
            register={register}
            errors={errors.businessDescription}
            clearErrors={clearErrors}
          />
          <InputField
            id="phone"
            type="phone"
            label="Vendor's Phone Number"
            register={register}
            errors={errors.phone}
            clearErrors={clearErrors}
          />
          <InputField
            id="email"
            type="email"
            label="Vendor's Email Address"
            register={register}
            errors={errors.email}
            clearErrors={clearErrors}
          />
          <InputField
            id="physicalAddress"
            label="Vendor's Physical Address"
            register={register}
            errors={errors.physicalAddress}
            clearErrors={clearErrors}
          />

          {/* Contact Person Section */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-6">
            <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">Contact Person</h3>
          </div>

          <InputField
            id="contactPerson"
            label="Contact Person Name"
            register={register}
            errors={errors.contactPerson}
            clearErrors={clearErrors}
          />
          <InputField
            id="contactPersonPhone"
            type="phone"
            label="Contact Person Phone"
            register={register}
            errors={errors.contactPersonPhone}
            clearErrors={clearErrors}
          />

          {/* Additional Information Section */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-6">
            <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">Additional Information</h3>
          </div>
          <InputField
            id="profileCoverUrl"
            label="Profile Cover Image"
            type="image"
            setImageUrls={setProfileImageUrl}
            endpoint="vendorImageUploader"
            errors={errors.profileCoverUrl}
          />
          <InputField
            id="logoImageUrl"
            label="Logo Image"
            type="image"
            setImageUrls={setLogoImageUrl}
            endpoint="vendorLogoImageUploader"
            errors={errors.logoImageUrl}
          />
          <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-6">
            <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">Social Media links</h3>
          </div>

          <InputField
            id="facebookUrl"
            type="url"
            label="Facebook Url"
            register={register}
          />
          <InputField
            id="linkedinUrl"
            type="url"
            label="LinkedIn Url"
            register={register}
          />
          <InputField
            id="twitterUrl"
            type="url"
            label="Twitter Url"
            register={register}
          />
          <InputField
            id="pinterestUrl"
            type="url"
            label="Pinterest Url"
            register={register}
          />

          <InputField
            id="isActive"
            label="Vendor Status"
            type="toggle"
            toggle={watch("isActive")}
            onFieldChange={onFieldChange}
          />

          {/* Submit Button */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-6">
            <CustomButton type="submit" variant="primary" disabled={loading} className="w-full">
              {loading ? "Submitting..." : "Submit"}
            </CustomButton>
          </div>
        </form>
      </div>
    </div>
  );
}
