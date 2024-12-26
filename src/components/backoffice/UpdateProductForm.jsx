"use client";

import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import Heading from "@/components/backoffice/Heading";
import { generateSlug, extractSelectedIds, cleanArray } from "@/lib/utils";
import Form from "@/components/Form";
import ImageInput from "@/components/backoffice/ImageInput";
import { makePostRequest } from "@/lib/apiRequest";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import ColorSizeSelector from "@/components/backoffice/ColorSizeSelector";
import Link from "next/link";

export default function UpdateProductForm( { categories = [], vendors = [], markets = [], product = {} } ) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState({
    productTitle: product?.productTitle || "",
    slug: product?.slug || "",
    productSku: product?.productSku || "",
    productBarcode: product?.productBarcode || "",
    imageUrls: product?.imageUrls || [],
    productShortDesc: product?.productShortDesc || "",
    productPriceBfDisc: product?.productPriceBfDisc || 0,
    productSalePriceDisc: product?.productSalePriceDisc || 0,
    productDescription: product?.productDescription || "",
    colorSize: product?.colorSize || null,
    productTags: product?.productTags || [],
    stockQuantity: product?.stockQuantity || 0,
    stockStatus: product?.stockStatus || "",
    isPublished: product?.isPublished ?? true,
    categoryTitle: product?.categories[0]?.category?.title || "",
    vendorName: product?.vendors[0]?.vendor?.name || "",
    marketTitle: product?.markets[0]?.market?.title || "",

  });
  const [showColorSize, setShowColorSize] = useState(false);
  const [isActive] = useState(true);
  const toggleColorSize = () => {
    setShowColorSize((prev) => !prev);
  };

  const handleImageUpdate = (imageUrls) => {
    setFormState((prev) => ({
      ...prev,
      imageUrls,
    }));
  };

  const handleFieldChange = (name, value) => {
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (data, reset) => {
    try {

      delete data.images
      const updatedData = {
        ...data,
        // ...formState,
        imageUrls: formState.imageUrls,
        slug: generateSlug(data.productTitle),
        isPublished: formState.isPublished
      };
      console.log("Form Data:", updatedData);

      if (!updatedData?.imageUrls || (Array.isArray(updatedData?.imageUrls) && updatedData?.imageUrls.length === 0)) {
        toast.error("Please upload at least one image for the product.");
        return;
      }

      if (typeof updatedData?.productMarketIds === "string") {
        updatedData.productMarketIds = [updatedData?.productMarketIds];
      }
      if (typeof updatedData?.productCategoryIds === "string") {
        updatedData.productCategoryIds = [updatedData?.productCategoryIds];
      }
      if (typeof updatedData?.productVendorIds === "string") {
        updatedData.productVendorIds = [updatedData?.productVendorIds];
      }

      // Extract categoryIds and vendorIds using the reusable function
      updatedData.productCategoryIds = cleanArray(extractSelectedIds(formFields, "productCategoryIds", updatedData));
      updatedData.productVendorIds = cleanArray(extractSelectedIds(formFields, "productVendorIds", updatedData));
      updatedData.productMarketIds = cleanArray(extractSelectedIds(formFields, "productMarketIds", updatedData));

      console.log("Submitting Product Data:", updatedData);

      await makePostRequest(setLoading, `api/products/${product.id}`, updatedData, "Product", reset, "PUT");

      router.push("/dashboard/products");
      toast.success("Product Updated successfully!");
    } catch (error) {
      console.error("Error updating product:", error.message || error);
      toast.error("Failed to update product. Please try again.");
    }
  };

  const formFields = [
    {
      name: "productTitle",
      label: "Product Title",
      placeholder: "Type the product title",
      validation: { required: "Product title is required" },
      value: formState.productTitle,
    },
    {
      name: "productSku",
      label: "Product SKU",
      placeholder: "Type the product sku",
      validation: { required: "Product sku is required" },
      value: formState.productSku,
    },
    {
      name: "productBarcode",
      label: "Product Barcode",
      placeholder: "Type the product barcode",
      value: formState.productBarcode,
    },
    {
      name: "productShortDesc",
      label: "Product Short Description",
      placeholder: "Type in short description",
      validation: { required: "Product short description field is required" },
      value: formState.productShortDesc,
    },
    {
      name: "productPriceBfDisc",
      label: "Product Price (Before Discount)",
      type: "number",
      readOnly: false,
      placeholder: "Type the product price (before discount)",
      validation: { required: "Product price (before discount) is required" },
      value: formState.productPriceBfDisc,
    },
    {
      name: "productSalePriceDisc",
      label: "Product Sale Price (Discounted)",
      type: "number",
      readOnly: false,
      placeholder: "Type the product sale price (discounted)",
      validation: { required: "Product sale price (discounted) is required" },
      value: formState.productSalePriceDisc,
    },
    {
      name: "productCategoryIds",
      label: "Select Product Categories",
      type: "select",
      multiple: false, // Enable multiple selection
      validation: { required: "At least one product category must be selected" },
      options: categories,
      value: formState.categoryTitle,
    },
    {
      name: "productVendorIds",
      label: "Select Product Vendors",
      type: "select",
      multiple: false, // Enable multiple selection
      options: vendors,
      value: formState.vendorName,
    },
    {
      name: "productMarketIds",
      label: "Select Markets",
      type: "select",
      multiple: false,
      options: markets,
      value: formState.marketTitle,
    },
    {
      name: "productDescription",
      label: "Product Description",
      placeholder: "Type the product description",
      type: "textarea",
      validation: { required: "Product description field is required" },
      value: formState.productDescription,
    },
    ...(showColorSize
      ? [
          {
            name: "colorSize",
            label: "Color & Sizes",
            type: "custom",
            component: <ColorSizeSelector />,
            value: formState.colorSize,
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
      value: formState.productTags,
    },
    {
      name: "stockQuantity",
      label: "Stock Quantity",
      type: "number",
      readOnly: false,
      placeholder: "Type the number of items in stock",
      validation: { required: "Stock Quantity field is required" },
      value: formState.stockQuantity,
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
      value: formState.stockStatus
    },
    {
      name: "isPublished",
      label: "Publish Your Product",
      type: "toggle",
      value: formState.isPublished || isActive,
    },
    {
      name: "images",
      label: "Product Images",
      type: "custom",
      component: (
        <ImageInput
          setImageUrls={handleImageUpdate}
          imageUrls={formState.imageUrls}
          endpoint="productImageUploader"
        />
      ),
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Update Product" />
        <Link href="/dashboard/products"
          className="text-gray-500 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none mr-8"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </Link>
      </div>
      <Breadcrumbs px="px-14" />
      <div className="flex justify-center bg-gray-100 dark:bg-custom-gray-800 dark:text-white">
        <div className="relative w-[80%] m-4 mt-0 p-8 rounded-lg shadow-lg bg-white dark:bg-custom-gray-600">
          <button
            onClick={toggleColorSize}
            className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 shadow-md sticky top-0 z-10"
          >
            {showColorSize ? "- Hide Color / Size Fields" : "+ Update Color / Size Fields"}
          </button>
          <Form
            onSubmit={onSubmit}
            formFields={formFields}
            buttonText="Update Product"
            loading={loading}
            onFieldChange={handleFieldChange}
            toggleFeature={true}
            formInputData={formState}
          />
        </div>
      </div>
    </>
  );
}
