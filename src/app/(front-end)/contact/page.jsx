"use client"; // Mark this file as a Client Component

import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import CustomButton from "@/components/CustomButton";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function CustomRequest() {
  const [loading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <>
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Contact" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div className="dosis text-lg px-4 py-8 bg-white dark:bg-custom-gray-800 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="md:col-span-2 bg-white shadow-md rounded-lg p-6 dark:bg-custom-gray-600 dark:text-blue-100">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-blue-100">Make Custom Request</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 dark:text-blue-100 font-medium mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("fullName", { required: "Full Name is required" })}
                    type="text"
                    placeholder="Full name"
                    className={`w-full px-4 py-2 border dark:border-none rounded-md focus:outline-none dark:bg-custom-gray-800 ${
                      errors.fullName ? "border-red-500" : ""
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-blue-100 font-medium mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Invalid email address",
                      },
                    })}
                    type="email"
                    placeholder="Email address"
                    className={`w-full px-4 py-2 border dark:border-none dark:bg-custom-gray-800 rounded-md focus:outline-none ${
                      errors.email ? "border-red-500" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-blue-100 font-medium mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("phoneNumber", { required: "Phone Number is required" })}
                    type="text"
                    placeholder="Phone Number"
                    className={`w-full px-4 py-2 border dark:border-none rounded-md dark:bg-custom-gray-800 focus:outline-none ${
                      errors.phoneNumber ? "border-red-500" : ""
                    }`}
                  />
                  {errors.phoneNumber && (
                    <p className="text-red-500 text-sm mt-1">{errors.phoneNumber.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-blue-100 font-medium mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("subject", { required: "Subject is required" })}
                    type="text"
                    placeholder="Subject"
                    className={`w-full px-4 py-2 border dark:border-none dark:bg-custom-gray-800 rounded-md focus:outline-none ${
                      errors.subject ? "border-red-500" : ""
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-gray-700 dark:text-blue-100 font-medium mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  {...register("message", { required: "Message is required" })}
                  placeholder="Type your message"
                  rows={5}
                  className={`w-full px-4 py-2 border dark:border-none dark:bg-custom-gray-800 dark:text-blue-100 rounded-md focus:outline-none ${
                    errors.message ? "border-red-500" : ""
                  }`}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>
              <CustomButton
                type="submit" variant="primary" disabled={loading} className="md:w-1/4"
              >
                Get a Quote
              </CustomButton>
            </form>
          </div>

          {/* Contact Information Section */}
          <div className="flex flex-col flex-wrap bg-white shadow-md rounded-lg py-6 px-4 dark:bg-custom-gray-600">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-blue-100">Get In Touch</h2>
            <ul className="space-y-4">
              <li className="flex items-center gap-4">
                <FaPhoneAlt className="text-blue-600 text-xl" />
                <span className="text-gray-700 dark:text-blue-100">+234 8062 9488 01</span>
              </li>
              <li className="flex items-center gap-4">
                <FaEnvelope className="text-blue-600 text-xl" />
                <span className="text-gray-700 dark:text-blue-100">hameedoluwaseun@gmail.com</span>
              </li>
              <li className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-blue-600 text-xl" />
                <span className="text-gray-700 dark:text-blue-100">Lagos, Nigeria</span>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              {/* <button className="bg-blue-900 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-blue-800">
                <FaPhone className="text-orange-500" />
                Get Support On Call
              </button>
              <button className="bg-blue-900 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-blue-800">
                <FaMapMarkerAlt className="text-orange-500" />
                Get Direction
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
