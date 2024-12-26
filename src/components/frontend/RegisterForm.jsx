"use client";
import { useState } from "react";
// import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { AiOutlineUser, AiOutlineMail } from "react-icons/ai";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import InputField from "@/components/InputField";
import Link from "next/link";

// // Dynamic import of InputField with loading fallback
// const InputField = dynamic(() => import("@/components/InputField"), { ssr: false, loading: () => <p>Loading...</p> });

export default function RegisterForm({ role = "USER" }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    clearErrors
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [emailErr, setEmailErr] = useState("");

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      console.log("User Data: ", data)
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const response = await fetch(`${baseUrl}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      await response.json();
      if (response.ok) {
        toast.success("New user created successfully!");
        reset();
        setEmailErr("");
        if (role === "USER") {
          router.push(`/`)
        } else {
          router.push("/verify-email");
        }
      } else {
        if (response.status === 409) {
          setEmailErr("User with this email already exists");
          toast.error("User with this email already exists");
        } else {
          toast.error("Oops, something went wrong...");
        }
      }
    } catch (error) {
      toast.error("Failed to create user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Role */}
      <input type="hidden" id="role" defaultValue={role} {...register("role")} />

      {/* Username Field */}
      <InputField
        id="name"
        label="Username"
        register={register}
        icon={AiOutlineUser}
        errors={errors.name}
        clearErrors={clearErrors}
      />

      {/* Email Field */}
      <div className="relative">
        <InputField
          id="email"
          label="Email"
          type="email"
          register={register}
          icon={AiOutlineMail}
          errors={errors.email}
          clearErrors={clearErrors}
        />
        {emailErr && <p className="text-sm text-red-500 mt-1">{emailErr}</p>}
      </div>

      {/* Password Field */}
      <InputField
        id="password"
        label="Password"
        type="password"
        register={register}
        showPasswordToggle
        errors={errors.password}
        clearErrors={clearErrors}
      />

      {/* Sign Up Button */}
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
          "Sign Up"
        )}
      </button>

      {/* Register Link */}
      <p className="text-md text-center dark:text-blue-300 mt-4">
        Already have an account?{" "}
        <Link href="/login" className="text-custom-gray-600 dark:text-blue-100 hover:underline font-bold">
          Login
        </Link>
      </p>
    </form>
  );
}
