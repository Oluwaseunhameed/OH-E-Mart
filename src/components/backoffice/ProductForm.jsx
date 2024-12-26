"use client";

import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Heading from "@/components/backoffice/Heading";
import { generateSlug, extractSelectedIds } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import ColorSizeSelector from "@/components/backoffice/ColorSizeSelector";

export default function NewProduct( { categories = [], vendors = [], markets = [] } ) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imageUrls, setImageUrls] = useState([]);
  const [isActive, setIsActive] = useState(true);
  const [showColorSize, setShowColorSize] = useState(false); // State to toggle color & size fields

  const toggleColorSize = () => {
    setShowColorSize((prev) => !prev);
  };


  const formFields = [
    {
      name: "productTitle",
      label: "Product Title",
      placeholder: "Type the product title",
      validation: { required: "Product title is required" },
    },
    {
      name: "productSku",
      label: "Product SKU",
      placeholder: "Type the product sku",
      validation: { required: "Product sku is required" },
    },
    {
      name: "productBarcode",
      label: "Product Barcode",
      placeholder: "Type the product barcode",
    },
    {
      name: "productShortDesc",
      label: "Product Short Description",
      placeholder: "Type in short description",
      validation: { required: "Product short description field is required" },
    },
    {
      name: "productPriceBfDisc",
      label: "Product Price (Before Discount)",
      type: "number",
      readOnly: false,
      placeholder: "Type the product price (before discount)",
      validation: { required: "Product price (before discount) is required" },
    },
    {
      name: "productSalePriceDisc",
      label: "Product Sale Price (Discounted)",
      type: "number",
      readOnly: false,
      placeholder: "Type the product sale price (discounted)",
      validation: { required: "Product sale price (discounted) is required" },
    },
    {
      name: "productCategoryIds",
      label: "Select Product Categories",
      type: "select",
      multiple: true, // Enable multiple selection
      validation: { required: "At least one product category must be selected" },
      options: categories,
    },
    {
      name: "productVendorIds",
      label: "Select Product Vendors",
      type: "select",
      multiple: true, // Enable multiple selection
      options: vendors,
    },
    {
      name: "productMarketIds",
      label: "Select Markets",
      type: "select",
      multiple: false,
      options: markets,
    },
    {
      name: "productDescription",
      label: "Product Description",
      placeholder: "Type the product description",
      type: "textarea",
      validation: { required: "Product description field is required" },
    },
    ...(showColorSize
      ? [
          {
            name: "colorSize",
            label: "Color & Sizes",
            type: "custom",
            component: <ColorSizeSelector />,
          },
        ]
      : []), // Conditionally include Color & Size fields
    {
      name: "productTags",
      label: "Product Tags",
      type: "tags",
      validation: {
        validate: (value) =>
          value.length > 0 || "Please add at least one tag",
      },
    },
    {
      name: "stockQuantity",
      label: "Stock Quantity",
      type: "number",
      readOnly: false,
      placeholder: "Type the number of items in stock",
      validation: { required: "Stock Quantity field is required" },
    },
    {
      name: "stockStatus",
      label: "Stock Status",
      type: "select",
      multiple: false, // Enable multiple selection
      validation: { required: "At least one product category must be selected" },
      options: [
        { id: '1', label: "AVAILABLE", value: "AVAILABLE" },
        { id: '2', label: "OUT OF STOCK", value: "OUT_OF_STOCK" }
      ],
    },
    {
      name: "isPublished",
      label: "Publish Your Product",
      type: "toggle",
      value: isActive,
    },
    {
      name: "images",
      label: "Product Images",
      type: "custom",
      component: (
        <ImageInput
          setImageUrls={setImageUrls}
          endpoint="productImageUploader"
        />
      ),
    },
  ];

  const handleFieldChange = (name, value) => {
    if (name === "isPublished") {
      setIsActive(value);
    }
    console.log(`${name} updated to:`, value);
  };

  const onSubmit = async (data, reset) => {
    try {
      if (!imageUrls || (Array.isArray(imageUrls) && imageUrls.length === 0)) {
        toast.error("Please upload at least one image for the product.");
        return;
      }

      const slug = generateSlug(data.productTitle);
      data.slug = slug;
      data.imageUrls = imageUrls; // Use the updated state (string or array)
      data.isPublished = isActive;
      if (typeof data?.productMarketIds === "string") {
        data.productMarketIds = [data.productMarketIds];
      }

      // Extract categoryIds and vendorIds using the reusable function
      data.productCategoryIds = extractSelectedIds(formFields, "productCategoryIds", data);
      data.productVendorIds = extractSelectedIds(formFields, "productVendorIds", data);
      data.productMarketIds = extractSelectedIds(formFields, "productMarketIds", data);

      console.log("Submitting Product Data:", data);

      await makePostRequest(setLoading, "api/products", data, "Product", reset);

      setImageUrls("");
      router.push("/dashboard/products");
      toast.success("Product added successfully!");
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("Failed to add product. Please try again.");
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Add New Product" />
        <button
          onClick={() => router.push("/dashboard/products")}
          className="text-gray-500 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none mr-8"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </button>
      </div>
      <Breadcrumbs px="px-14" />
      <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
        <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
          <button
            onClick={toggleColorSize}
            className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 shadow-md sticky top-0 z-10"
          >
            {showColorSize ? "- Hide Color / Size Fields" : "+ Add Color / Size Fields"}
          </button>
          <Form
            onSubmit={onSubmit}
            formFields={formFields}
            buttonText="Save New Product"
            loading={loading}
            onFieldChange={handleFieldChange}
            toggleFeature={true}
          />
        </div>
      </div>
    </>
  );
}
