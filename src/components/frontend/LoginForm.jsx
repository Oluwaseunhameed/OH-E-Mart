"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineMail } from "react-icons/ai";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import InputField from "@/components/InputField";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function LoginForm({ role = "USER" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Use react-hook-form for form handling
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const loginData = await signIn("credentials", {
        ...data,
        redirect: false,
      });

      if (loginData?.error) {
        setLoading(false);
        toast.error("SignIn error: Check your credentials");
      } else {
        toast.success("Login Successful");
        reset();
        router.push("/");
      }
    } catch (error) {
      setLoading(false);
      console.error("Network Error: ", error);
      toast.error("It seems something is wrong with your Network");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Email Field */}
      <div className="relative">
        <InputField
          id="email"
          label="Email"
          type="email"
          register={register}
          icon={AiOutlineMail}
          error={errors.email}
        />
      </div>

      {/* Password Field */}
      <InputField
        id="password"
        label="Password"
        type="password"
        register={register}
        showPasswordToggle
        error={errors.password}
      />

      {/* Forgot Password Link */}
      <div className="text-right">
        <Link
          href="/forgot-password"
          className="text-sm text-blue-600 dark:text-blue-300 hover:underline"
        >
          Forgot Password?
        </Link>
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
          "Login"
        )}
      </button>

      {/* Register Link */}
      <p className="text-md text-center dark:text-blue-300 mt-4">
        Don&apos;t have an account?{" "}
        <Link
          href={role === "USER" ? "/register" : "/register-vendor"}
          className="text-custom-gray-600 dark:text-blue-100 hover:underline font-bold"
        >
          {role === "USER" ? "Sign Up" : "Become A Vendor"}
        </Link>
      </p>
    </form>
  );
}
