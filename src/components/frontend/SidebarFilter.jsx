"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useForm, useWatch } from "react-hook-form";
import CustomButton from "../CustomButton";

const SidebarFilter = React.memo(({
  products = [],
  onFilteredProducts,
  includeContactSection = true,
}) => {
  const { register, control, setValue, watch } = useForm();

  const priceWatch = useWatch({ control, name: "price", defaultValue: 1000000 });
  const categoryWatch = useWatch({ control, name: "category", defaultValue: {} });
  const sizeWatch = useWatch({ control, name: "size", defaultValue: {} });
  const colorWatch = useWatch({ control, name: "color", defaultValue: [] });

  const categories = [...new Set(products.flatMap((product) => product.categories || []).map((cat) => cat?.category?.title).filter(Boolean))];
  const colors = [...new Set(products.flatMap((product) => product.colorSize?.colors || []))];
  const sizes = [...new Set(products.flatMap((product) => Object.values(product.colorSize?.sizes || {}).flat()))];

  const applyFilters = useCallback(() => {
    const selectedCategories = Object.entries(categoryWatch || {}).filter(([_, value]) => value).map(([key]) => key.toLowerCase());
    const selectedSizes = Object.entries(sizeWatch || {}).filter(([_, value]) => value).map(([key]) => key);
    const selectedColors = colorWatch || [];

    const filtered = products.filter((product) => {
      const matchesCategory = !selectedCategories.length || (product.categories || []).some((cat) => selectedCategories.includes(cat.category?.title.toLowerCase()));
      const matchesSize = !selectedSizes.length || (product.colorSize?.sizes ? Object.values(product.colorSize.sizes).flat() : []).some((size) => selectedSizes.includes(size));
      const matchesColor = !selectedColors.length || (product.colorSize?.colors || []).some((color) => selectedColors.includes(color));
      const matchesPrice = product.price >= 0 && product.price <= parseInt(priceWatch, 10);

      return matchesCategory && matchesSize && matchesColor && matchesPrice;
    });

    if (onFilteredProducts) onFilteredProducts(filtered);
  }, [categoryWatch, sizeWatch, colorWatch, priceWatch, products, onFilteredProducts]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  return (
    <aside className="p-4 bg-white border dark:text-blue-50 border-gray-200 rounded-lg dark:bg-custom-gray-600 dark:border-blue-950">
      {categories.length > 0 && (
        <div className="pb-6 border-b dark:border-blue-900">
          <h2 className="mb-4 text-lg font-bold">Category</h2>
          <div className="space-y-2 h-40 overflow-y-auto">
            {categories.map((category) => (
              <label key={category} className="flex items-center">
                <input type="checkbox" {...register(`category.${category.toLowerCase()}`)} className="mr-2" />
                {category}
              </label>
            ))}
          </div>
        </div>
      )}
      {sizes.length > 0 && (
        <div className="pb-6 pt-4 border-b dark:border-blue-900">
          <h2 className="mb-4 text-lg font-bold">Size</h2>
          <div className="space-y-2 h-40 overflow-y-auto">
            {sizes.map((size) => (
              <label key={size} className="flex items-center">
                <input type="checkbox" {...register(`size.${size}`)} className="mr-2" />
                {size}
              </label>
            ))}
          </div>
        </div>
      )}
      {colors.length > 0 && (
        <div className="pb-6 pt-4 border-b dark:border-blue-900">
          <h2 className="mb-4 text-lg font-bold">Color</h2>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => {
                  const currentColors = watch("color") || [];
                  setValue("color", currentColors.includes(color) ? currentColors.filter((c) => c !== color) : [...currentColors, color]);
                }}
                style={{
                  backgroundColor: color.toLowerCase(),
                  border: watch("color")?.includes(color) ? "2px solid black" : "1px solid gray",
                }}
                className="w-6 h-6 rounded-full"
                aria-label={`Filter by ${color}`}
              ></button>
            ))}
          </div>
        </div>
      )}
      <div className="pb-6 pt-4 border-b dark:border-blue-900">
        <h2 className="mb-4 text-lg font-bold">Price</h2>
        <input type="range" min="0" max="1000000" step="1000" {...register("price")} className="w-full" />
        <div className="flex justify-between">
          <span>₦0</span>
          <span>₦{priceWatch}</span>
        </div>
      </div>
      {includeContactSection && (
        <div className="pb-6 pt-4">
          <h2 className="mb-4 text-lg font-bold">Contact</h2>
          <form>
            <input type="text" placeholder="Your Name" className="block w-full dark:bg-custom-gray-800 p-2 mb-2 border dark:border-blue-900 rounded-lg" />
            <input type="email" placeholder="Your Email" className="block w-full dark:bg-custom-gray-800 p-2 mb-2 border dark:border-blue-900 rounded-lg" />
            <textarea placeholder="Message" className="block w-full p-2 mb-2 dark:bg-custom-gray-800 border dark:border-blue-900 rounded-lg" rows="3"></textarea>
            <CustomButton type="button" variant="primary" className="bg-blue-600 hover:bg-blue-900 text-white px-4 py-2 rounded-md">Send</CustomButton>
          </form>
        </div>
      )}
    </aside>
  );
});

// Add display name for better debugging
SidebarFilter.displayName = "SidebarFilter";

export default SidebarFilter;
