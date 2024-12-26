"use client";
import { useState } from "react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import ImageInput from "@/components/backoffice/ImageInput"; // Import ImageInput
import ToggleSwitch from "@/components/backoffice/ToggleSwitch"; // Import ToggleSwitch

const InputField = ({
  id,
  label,
  type = "text",
  placeholder,
  register,
  icon: Icon = "",
  errors,
  showPasswordToggle,
  setImageUrls, // Pass setImageUrls for ImageInput
  endpoint, // Endpoint for ImageInput
  rows = 4, // Default row count for textarea
  toggle, // Add toggle prop to handle toggle functionality
  onFieldChange, // Callback to handle field change
  options = [], // Add options for select field
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="">
      {/* Static Label */}
      <label
        htmlFor={id}
        className="block text-md font-medium text-gray-600 dark:text-blue-100 mb-1"
      >
        {label}
      </label>
      {/* Input Field */}
      <div className="relative">
        {type === "textarea" ? (
          <textarea
            id={id}
            className={`w-full border-b py-1 dark:text-blue-100 ${
              errors ? "border-red-500 focus:border-red-500" : "border-gray-300"
            } focus:outline-none focus:border-blue-600 focus:border-b-2 transition-colors bg-transparent`}
            placeholder={placeholder}
            rows={rows}
            autoComplete="off"
            {...register(id, { required: `${label} is required` })}
          />
        ) : type === "image" ? (
          <ImageInput setImageUrls={setImageUrls} endpoint={endpoint} />
        ) : type === "toggle" ? (
          <ToggleSwitch
            isOn={toggle}
            onToggle={(newValue) => {
              onFieldChange && onFieldChange(id, newValue);
            }}
          />
        ) : type === "select" ? (
          <select
            id={id}
            className={`w-full border-b py-1 dark:text-blue-100 ${
              errors ? "border-red-500 focus:border-red-500" : "border-gray-300"
            } focus:outline-none focus:border-blue-600 focus:border-b-2 transition-colors bg-transparent`}
            {...register(id, { required: `${label} is required` })}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            type={isPassword && showPassword ? "text" : type}
            className={`w-full border-b py-1 dark:text-blue-100 ${
              errors ? "border-red-500 focus:border-red-500" : "border-gray-300"
            } focus:outline-none focus:border-blue-600 focus:border-b-2 transition-colors bg-transparent`}
            placeholder={placeholder}
            autoComplete="off"
            {...register(id, { required: `${label} is required` })}
          />
        )}
        {/* Optional Icon */}
        {Icon && (
          <Icon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-blue-100" />
        )}
        {/* Password Toggle Icon */}
        {isPassword && showPasswordToggle && (
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-blue-100 cursor-pointer text-xl"
          >
            {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
          </span>
        )}
      </div>
      {/* Error Message */}
      {errors && <span className="text-red-500 text-sm">{errors.message}</span>}
    </div>
  );
};

export default InputField;
