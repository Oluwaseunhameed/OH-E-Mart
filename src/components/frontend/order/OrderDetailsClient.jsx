"use client"
import { useState } from "react";
import { FaTruck, FaCheckCircle, FaTimes, FaTimesCircle, FaClock, FaUndoAlt } from "react-icons/fa";
import { AiOutlineCheckCircle } from "react-icons/ai";
import Image from "next/image";
import { convertIsoDateToNormal, formatPrice } from "@/lib/utils";
import Link from "next/link";
import RateAndReview from "@/components/frontend/RateAndReview"; // Import the RateAndReview component

export default function OrderDetailsClient({ orderDetails = {} }) {
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility
  const [selectedItem, setSelectedItem] = useState(null);

  // Open modal and set selected item
  const openModal = (item) => {
    setSelectedItem(item); // Store the clicked item
    setIsModalOpen(true); // Open the modal
  };
  // Close modal and clear selected item
  const closeModal = () => {
    setSelectedItem(null); // Clear the selected item
    setIsModalOpen(false); // Close the modal
  };

  return (
    <div className="bg-white dark:bg-custom-gray-800 min-h-screen">
      <div className="bg-white dark:bg-custom-gray-600 rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-blue-900 dark:bg-blue-800 p-6 text-white">
          <h1 className="text-2xl font-bold">Order Details</h1>
          <p className="mt-2 text-sm">Order No: {orderDetails.orderNo}</p>
          <p className="text-sm">Order Date: {convertIsoDateToNormal(orderDetails.createdAt)}</p>
        </div>

        {/* Order Status */}
        <div className="p-6">
          <div className="flex items-center space-x-4">
            {orderDetails.orderStatus === "SHIPPED" && <FaTruck className="text-blue-500 dark:text-blue-100" size={20} />}
            {orderDetails.orderStatus === "DELIVERED" && <FaCheckCircle className="text-green-500" size={20} />}
            {orderDetails.orderStatus === "PENDING" && <FaClock className="text-gray-600" size={20} />}
            {orderDetails.orderStatus === "CONFIRMED" && <AiOutlineCheckCircle className="text-blue-500" size={20} />}
            {orderDetails.orderStatus === "CANCELED" && <FaTimesCircle className="text-red-500" size={20} />}
            {orderDetails.orderStatus === "REFUNDED" && <FaUndoAlt className="text-gray-800" size={20} />}
            <span className="text-lg font-semibold dark:text-blue-50">{orderDetails.orderStatus}</span>
          </div>
        </div>

        {/* Order Items */}
        <div className="p-6 border-t dark:border-blue-900">
          <h2 className="text-xl font-semibold mb-4 dark:text-blue-50">Order Items</h2>
          <div className="space-y-4">
            {orderDetails.orderItems.map((item) => {
              const hasReview = orderDetails.reviews.some(
                (review) =>
                  review.productId === item.productId && review.orderId === item.orderId
              );

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border dark:border-blue-950 rounded-lg bg-blue-50 dark:bg-custom-gray-800"
                >
                  <div className="flex items-center space-x-4">
                    <Image
                      src={item?.product?.imageUrls[0]}
                      alt={item?.product?.productTitle}
                      width={100}
                      height={100}
                      unoptimized={true}
                      className="rounded"
                    />
                    <div>
                      <h3 className="text-lg font-semibold dark:text-blue-50">{item?.product?.productTitle}</h3>
                      <p className="text-sm text-gray-600 dark:text-blue-100">Quantity: {item.quantity}</p>
                      <button
                        onClick={!hasReview ? () => openModal(item) : undefined} // Add handler only if not reviewed
                        className={`text-sm py-2 rounded ${
                          hasReview
                            ? "text-blue-900 font-bold dark:text-blue-300 cursor-default"
                            : "text-blue-500 hover:text-blue-700 hover:underline"
                        }`}
                        disabled={hasReview} // Disable button if already reviewed
                      >
                        {hasReview ? "Reviewed" : "Rate & Review Product"}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-lg font-semibold dark:text-blue-100">{formatPrice(item.price)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Shipping Information */}
        <div className="p-6 border-t dark:border-blue-900">
          <h2 className="text-xl font-semibold mb-4 dark:text-blue-50">Shipping Information</h2>
          <div className="space-y-2">
            <p className="text-sm text-gray-600 dark:text-blue-100">
              <span className="font-medium">Recipient:</span> {orderDetails?.shippingAddress?.name}
            </p>
            <p className="text-sm text-gray-600 dark:text-blue-100">
              <span className="font-medium">Phone:</span> {orderDetails?.shippingAddress?.phone}
            </p>
            <p className="text-sm text-gray-600 dark:text-blue-100">
              <span className="font-medium">Address:</span> {orderDetails?.shippingAddress?.addressLine1}, {orderDetails?.shippingAddress?.city}, {orderDetails?.shippingAddress?.state} {orderDetails?.shippingAddress?.postalCode}, {orderDetails?.shippingAddress?.country}
            </p>
          </div>
        </div>

        {/* Order Summary */}
        <div className="p-6 border-t dark:border-blue-900">
          <h2 className="text-xl font-semibold mb-4 dark:text-blue-50">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600 dark:text-blue-100">
              <span>Subtotal:</span>
              <span>{formatPrice(orderDetails?.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-blue-100">
              <span>Shipping Fee:</span>
              <span>{formatPrice(orderDetails?.shippingFee)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-blue-100">
              <span>Delivery Fee:</span>
              <span>{formatPrice(orderDetails?.deliveryCharges)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-blue-100">
              <span>Discount Amount via Coupon:</span>
              <span>{formatPrice(orderDetails?.discountAmount.toFixed(2))}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold dark:text-blue-50">
              <span>Total:</span>
              <span>{formatPrice(orderDetails.grandTotal)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-blue-50 dark:bg-custom-gray-700 flex justify-end space-x-4">
          {/* <button className="bg-gray-200 text-gray-700 py-2 px-4 rounded hover:bg-gray-300">
            Cancel Order
          </button> */}
          {orderDetails?.paymentStatus === "PENDING" && <Link href={`/customer/orders/${orderDetails.id}/invoice`} className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
            View Order Invoice
          </Link>}
        </div>
      </div>

      {/* Modal for Rating and Review */}
      {isModalOpen && selectedItem && (
        <div
          className="fixed inset-0 flex justify-center items-center bg-gray-900 bg-opacity-50 z-50"
          onClick={closeModal} // Close the modal when clicking the background
        >
          <div
            className="bg-white dark:bg-custom-gray-600 dark:text-white rounded-lg p-6 shadow-lg w-full max-w-lg relative"
            onClick={(e) => e.stopPropagation()} // Prevent background click from closing the modal
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 dark:text-blue-100 hover:text-gray-700 dark:hover:text-blue-300"
            >
              <FaTimes size={20} />
            </button>

            <RateAndReview closeModal={closeModal} item={selectedItem} />
          </div>
        </div>
      )}
    </div>
  )
}
