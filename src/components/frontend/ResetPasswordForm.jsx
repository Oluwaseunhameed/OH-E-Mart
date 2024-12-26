"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import InputField from "@/components/InputField";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      console.log("User Data: ", data);
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
      // const token = searchParams.get("token")
      const id = searchParams.get("id")
      data.id = id

      const response = await fetch(`${baseUrl}/api/users/update-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
      })

      if (response.ok) {
        setLoading(false)
        router.push("/login")
        toast.success("Password Updated Successfully")
      } else {
        setLoading(false)
        toast.error("Something went wrong")
      }
    } catch (error) {
      setLoading(false);
      console.error("Network Error: ", error);
      toast.error("It seems something is wrong with your Network");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      {/* Password Field */}
      <InputField
        id="password"
        label="Enter Your New Password"
        type="password"
        register={register}
        showPasswordToggle
      />

      {/* Forgot Password Link */}
      {/* <div className="text-right">
        <Link
          href="/forgot-password"
          className="text-sm text-blue-600 dark:text-blue-300 hover:underline"
        >
          Forgot Password?
        </Link>
      </div> */}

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
            Updating please wait...
          </div>
        ) : (
          "Reset Password"
        )}
      </button>
    </form>
  );
}
