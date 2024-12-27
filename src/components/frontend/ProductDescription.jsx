"use client";

import { formatPrice } from "@/lib/utils";
import { useState } from "react";
import ReviewCard from "./ReviewCard";
import TitleBar from "./TitleBar";

export default function ProductDescription({ product = {} }) {
  const [activeTab, setActiveTab] = useState("description");

  // Destructure the product object for easier access
  const {
    productTitle,
    productDescription,
    productShortDesc,
    productPriceBfDisc,
    productSalePriceDisc,
    colorSize,
    productTags,
  } = product;

  return (
    <div className="bg-white dark:bg-custom-gray-800 dark:text-blue-50">
      <div>
        <TitleBar title="Product Description"/>

        {/* Tabs */}
        <div className="flex space-x-4 border-b-2 dark:border-custom-gray-600 mb-6">
          {[
            { id: "description", label: "Description" },
            { id: "comments", label: "Customers Review" },
            { id: "qa", label: "Question & Answer" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-lg font-semibold ${
                activeTab === tab.id
                  ? "text-blue-900 dark:text-blue-600 dark:border-blue-600 border-blue-900 border-b-2"
                  : "text-gray-500 dark:text-blue-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div>
          {activeTab === "description" && (
            <div className="text-gray-700 dark:text-blue-100 space-y-4">
              <p>
                <strong>Product Title:</strong> {productTitle}
              </p>
              <p>
                <strong>Description:</strong> {productDescription || productShortDesc}
              </p>
              <p>
                <strong>Price (Before Discount):</strong> {formatPrice(productPriceBfDisc)}
              </p>
              <p>
                <strong>Sale Price:</strong> {formatPrice(productSalePriceDisc)}
              </p>
              <p>
                <strong>Colors Available:</strong> {colorSize?.colors?.join(", ")}
              </p>
              <p>
                <strong>Sizes Available:</strong> {colorSize?.sizes?.women_EU?.join(", ")}
              </p>

              {/* Display product tags */}
              <p>
                <strong>Tags:</strong> {productTags?.join(", ")}
              </p>

              {/* Product long description */}
              {/* <p>{productDescription}</p> */}
            </div>
          )}
          {activeTab === "comments" && (
            <div className="text-gray-700 dark:text-blue-100">
              <h3 className="text-lg font-semibold">Rate & Reviews from Verified Purchases ( {product?.reviews.length} )</h3>
              {product?.reviews.length <= 0 && (<p>No Rate and Review</p>)}
              <div className="py-4">
                {product?.reviews?.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>

            </div>
          )}
          {activeTab === "qa" && (
            <div className="text-gray-700 dark:text-blue-100">
              <h3 className="text-lg font-semibold">Questions & Answers</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, modi!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
