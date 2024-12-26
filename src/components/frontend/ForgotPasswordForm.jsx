"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineMail } from "react-icons/ai";
import { Alert } from "flowbite-react";
import toast from "react-hot-toast";
import InputField from "@/components/InputField";
import Link from "next/link";
import { HiInformationCircle } from "react-icons/hi";

export default function ForgotPasswordForm({ role = "USER" }) {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      console.log("User Data: ", data);
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const response = await fetch(`${baseUrl}/api/users/forgot-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setLoading(false);
        setShowNotification(true);
        reset();
        toast.success("Password reset link sent Successfully");
      } else {
        setLoading(false);
        toast.error("Something went wrong");
      }
    } catch (error) {
      setLoading(false);
      console.error("Network Error: ", error);
      toast.error("It seems something is wrong with your Network");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {showNotification && (
        <Alert color="Info" icon={HiInformationCircle}>
          <p className="font-bold text-gray-700 dark:text-blue-50 px-4">
            Please Check your Email
          </p>
          <p className="text-gray-700 dark:text-blue-50 p-4">
            We have sent you a Password Reset Link. Please, click on the link in Order to create a new password
          </p>
        </Alert>
      )}
      {/* Email Field */}
      <div className="relative">
        <InputField
          id="email"
          label="Enter Your Email"
          type="email"
          register={register}
          icon={AiOutlineMail}
        />
      </div>

      {/* Login Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-2 font-semibold rounded-3xl transition duration-300 ${
          loading
            ? "bg-gray-400 dark:bg-custom-gray-800 dark:text-blue-100 cursor-not-allowed"
            : "bg-gradient-to-br from-blue-400 to-blue-900 text-white hover:from-blue-900 hover:to-blue-400"
        }`}
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <svg
              className="w-5 h-5 mr-2 text-white animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              ></path>
            </svg>
            Processing...
          </div>
        ) : (
          "Send Password Reset Email"
        )}
      </button>

      {/* Register Link */}
      <p className="text-md text-center dark:text-blue-300 mt-4">
        Do remember your Password?{" "}
        <Link
          href={`${role === "USER" && "/login"}`}
          className="text-custom-gray-600 dark:text-blue-100 hover:underline font-bold"
        >
          {role === "USER" && "Login"}
        </Link>
      </p>
    </form>
  );
}
