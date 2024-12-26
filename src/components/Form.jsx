"use client";
import dynamic from "next/dynamic";
const RichTextEditor = dynamic(() => import("./backoffice/RichTextEditor"), { ssr: false });
import "react-quill/dist/quill.snow.css";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import MultiSelectDropdown from "./backoffice/MultiSelectDropdown";
import TagInput from "./backoffice/TagInput";
import ToggleSwitch from "./backoffice/ToggleSwitch";

const Form = ({ onSubmit, formFields, buttonText, loading, onFieldChange, formInputData = null }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: formFields.reduce((acc, field) => {
      acc[field.name] = formInputData?.[field.name] || (field.type === "tags" ? [] : field.value || "");
      return acc;
    }, {}),
  });

  useEffect(() => {
    formFields.forEach((field) => {
      const value = field.value ?? formInputData?.[field.name];
      if (value !== undefined) {
        setValue(field.name, value);
      }
    });
  }, [formFields, setValue, formInputData]);

  const getInputClasses = (hasError) =>
    `w-full p-3 rounded-md border ${
      hasError ? "border-red-500" : "border-gray-300 dark:border-gray-700"
    } bg-gray-100 dark:bg-custom-gray-800 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400`;

  const renderError = (fieldName) =>
    errors[fieldName] && (
      <p id={`${fieldName}-error`} className="text-red-500 text-sm mt-1">
        {errors[fieldName]?.message}
      </p>
    );

  return (
    <form
      onSubmit={handleSubmit((data) => onSubmit(data, reset))}
      className="space-y-8 bg-white dark:bg-custom-gray-600 shadow-lg shadow-violet-800 p-6 rounded-md"
    >
      {formFields.map((field) => {
        const fieldValue = watch(field.name);

        return (
          <div key={field.name} className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label
              htmlFor={field.name}
              className="text-gray-700 dark:text-white w-full sm:w-1/3 text-md font-medium"
            >
              {field.label}
            </label>
            <div className="w-full sm:w-2/3">
              {field.type === "toggle" ? (
                <ToggleSwitch
                  isOn={!!fieldValue}
                  onToggle={(newValue) => {
                    setValue(field.name, newValue);
                    if (onFieldChange) onFieldChange(field.name, newValue);
                  }}
                />
              ) : field.type === "custom" ? (
                React.cloneElement(field.component, {
                  value: fieldValue,
                  onChange: (newValue) => {
                    setValue(field.name, newValue);
                    if (onFieldChange) onFieldChange(field.name, newValue);
                  },
                })
              ) : field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                  {...register(field.name, field.validation)}
                  className={getInputClasses(!!errors[field.name])}
                  rows="4"
                  onChange={(e) =>
                    onFieldChange && onFieldChange(field.name, e.target.value)
                  }
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                />
              ) : field.type === "select" && !field.multiple ? (
                <select
                  id={field.name}
                  {...register(field.name, field.validation)}
                  className={getInputClasses(!!errors[field.name])}
                  // defaultValue={field.value || ""}
                  value={formInputData?.[field.name] || field.value} // Use the value from state
                  onChange={(e) => {
                    const selectedValue = e.target.value;
                    onFieldChange(field.name, selectedValue);
                    setValue(field.name, selectedValue);
                  }}
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                >
                  <option value="">Select an option</option>
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : field.type === "select" && field.multiple ? (
                <MultiSelectDropdown
                  options={field.options}
                  placeholder="Select options"
                  defaultValue={field.value || ""}
                  onChange={(selectedValues) => {
                    setValue(field.name, selectedValues);
                    onFieldChange && onFieldChange(field.name, selectedValues);
                  }}
                />
              ) : field.type === "tags" ? (
                <TagInput
                  value={fieldValue || []}
                  onChange={(tags) => setValue(field.name, tags)}
                  onFieldChange={onFieldChange}
                  fieldName={field.name}
                />
              ) : field.type === "richText" ? (
                <RichTextEditor
                  content={fieldValue}
                  onChange={(value) => {
                    setValue(field.name, value);
                    onFieldChange && onFieldChange(field.name, value);
                  }}
                />
              ) : (
                <input
                  type={field.type || "text"}
                  id={field.name}
                  placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                  {...register(field.name, field.validation)}
                  className={getInputClasses(!!errors[field.name])}
                  readOnly={field.readOnly}
                  onChange={(e) =>
                    onFieldChange && onFieldChange(field.name, e.target.value)
                  }
                  defaultValue={field.value || ""}
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                />
              )}
              {renderError(field.name)}
            </div>
          </div>
        );
      })}

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-end mt-6">
        <button
          type="submit"
          disabled={loading}
          className={`px-5 py-2 font-semibold rounded-md focus:outline-none focus:ring-2 ${
            loading
              ? "bg-blue-300 text-gray-300 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-400"
          }`}
        >
          {loading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-white"></div>
          ) : (
            buttonText
          )}
        </button>
      </div>
    </form>
  );
};

export default Form;
