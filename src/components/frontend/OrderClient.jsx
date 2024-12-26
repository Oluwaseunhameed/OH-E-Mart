"use client";

import { useState } from "react";
import Image from "next/image";
import { FaTruck, FaCheckCircle, FaTimesCircle, FaClock, FaUndoAlt } from "react-icons/fa";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { convertIsoDateToNormal, formatPrice } from "@/lib/utils";
import Link from "next/link";

export default function OrderClient({ userOrder = [] }) {
  // const [detailsModal, setDetailsModal] = useState(null);
  // const [invoiceModal, setInvoiceModal] = useState(null);

  // const handleDownloadInvoice = (orderId) => {
  //   // Mock download logic
  //   alert(`Downloading invoice for Order ID: ${orderId}`);
  // };

  return (
    <div className="p-4">
      <div className="py-8">
        <div className="space-y-8">
          {userOrder.map((order) => (
            <div
              key={order.id}
              className="border dark:border-blue-900 rounded-lg shadow-md p-4 bg-white dark:bg-custom-gray-600 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-center border-b dark:border-blue-800 pb-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-blue-100">Order ID: {order.orderNo}</p>
                  <p className="text-sm text-gray-500 dark:text-blue-100">Date: {convertIsoDateToNormal(order.createdAt)}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {order.orderStatus === "SHIPPED" && <FaTruck className="text-blue-500 dark:text-blue-100" size={20} />}
                  {order.orderStatus === "DELIVERED" && <FaCheckCircle className="text-green-500" size={20} />}
                  {order.orderStatus === "PENDING" && <FaClock className="text-gray-600" size={20} />}
                  {order.orderStatus === "CONFIRMED" && <AiOutlineCheckCircle className="text-blue-500" size={20} />}
                  {order.orderStatus === "CANCELED" && <FaTimesCircle className="text-red-500" size={20} />}
                  {order.orderStatus === "REFUNDED" && <FaUndoAlt className="text-gray-800" size={20} />}
                  <span className="text-sm font-medium text-gray-700 dark:text-blue-50">{order.orderStatus}</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="col-span-2">
                  {order.orderItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 border-b dark:border-blue-800 py-4">
                      <Image src={item.product.imageUrls[0]} unoptimized={true} alt={item.product.productTitle} width={100} height={100} className="rounded" />
                      <div>
                        <h3 className="font-medium text-gray-800 dark:text-white">{item.product.productTitle}</h3>
                        <p className="text-sm text-gray-600 dark:text-blue-100">{formatPrice(item.price)}</p>
                        <p className="text-sm text-gray-600 dark:text-blue-100">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-blue-50 dark:bg-custom-gray-800 p-4 rounded-lg">
                  <h4 className="text-lg font-semibold mb-2 dark:text-white">Order Summary</h4>
                  <div className="flex justify-between text-sm text-gray-700 dark:text-blue-50">
                    <span>Total Amount:</span>
                    <span>{formatPrice(order.grandTotal)}</span>
                  </div>
                  <Link href={`/customer/orders/${order.id}`}
                    className="block text-center mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                  >
                    View Details
                  </Link>
                  <Link href={`/customer/orders/${order.id}/invoice`}
                    className="block text-center mt-2 w-full bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600"
                  >
                    View Order Invoice
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Uncomment these sections when you plan to use them */}
      {/* Details Modal */}
      {/* {detailsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-custom-gray-600 p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4 dark:text-white">Order Details</h2>
            <p>Order ID: {detailsModal.orderNo}</p>
            <p>Status: {detailsModal.orderStatus}</p>
            <p>Total Amount: {detailsModal.grandTotal}</p>
            <ul className="mt-4 space-y-2">
              {detailsModal.orderItems.map((item) => (
                <li key={item.id} className="flex justify-between">
                  <span>{item.product.productTitle}</span>
                  <span>{item.price}</span>
                </li>
              ))}
            </ul>
            <button className="mt-4 bg-red-500 text-white py-2 px-4 rounded" onClick={() => setDetailsModal(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Invoice Modal */}
      {/* {invoiceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-custom-gray-600 p-6 rounded-lg w-full max-w-4xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold dark:text-white">Order Invoice</h2>
              <button
                className="bg-blue-500 text-white py-2 px-4 rounded"
                onClick={() => handleDownloadInvoice(invoiceModal.orderNo)}
              >
                Download Order Invoice
              </button>
            </div>
            <p>Order ID: {invoiceModal.orderNo}</p>
            <p>Date: {convertIsoDateToNormal(invoiceModal.createdAt)}</p>
            <p>Total Amount: {invoiceModal.grandTotal}</p>
            <ul className="mt-4 space-y-2">
              {invoiceModal.orderItems.map((item) => (
                <li key={item.id} className="flex justify-between">
                  <span>{item.product.productTitle}</span>
                  <span>{item.price}</span>
                </li>
              ))}
            </ul>
            <button className="mt-4 bg-red-500 text-white py-2 px-4 rounded" onClick={() => setInvoiceModal(null)}>
              Close
            </button>
          </div>
        </div>
      )} */}
    </div>
  );
}
