"use client";

import { useRef } from "react";
import { FaDownload } from "react-icons/fa";
import Image from "next/image";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { convertIsoDateToNormal, formatPrice } from "@/lib/utils";

export default function OrderInvoiceClient({ orderInvoice = {} }) {
  const printRef = useRef();

  const handlePrint = () => {
    const input = printRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4', true);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save('invoice.pdf');
    })
  }

  return (
    <div className="bg-blue-50 dark:bg-custom-gray-800 min-h-screen">
      <div className="bg-white dark:bg-custom-gray-600 rounded-lg shadow-md overflow-hidden">
        {/* Download Button */}
        <div className="flex justify-end p-6">
          <button
            onClick={handlePrint}
            className="flex items-center bg-blue-900 text-white py-2 px-4 rounded hover:bg-blue-600"
          >
            <FaDownload className="mr-2" />
            Download Invoice
          </button>
        </div>

        {/* Invoice Content */}
        <div ref={printRef}>
          {/* Header with Company Logo */}
          <div className="bg-blue-900 p-6 text-white flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Image
                src="/oh-real-log.png"
                alt="Company Logo"
                width={60}
                height={60}
                className="rounded"
              />
              <div>
                <h1 className="text-2xl font-bold">E - Mart</h1>
                <p className="text-sm">Ikoyi, Lagos, Nigeria</p>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Invoice</h1>
              <p className="mt-2 text-sm">Order No: {orderInvoice.orderNo}</p>
              <p className="text-sm">Order Date: {convertIsoDateToNormal(orderInvoice.createdAt)}</p>
            </div>
          </div>

          {/* Customer & Shipping Information */}
          <div className="p-6 border-b dark:border-blue-900">
            <h2 className="text-lg font-semibold mb-4 dark:text-white">Customer & Shipping Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium dark:text-blue-50">Shipping Address:</h3>
                <p className="text-sm text-gray-600 dark:text-blue-100">
                  {orderInvoice?.shippingAddress?.name}
                  <br />
                  {orderInvoice?.shippingAddress?.phone}
                  <br />
                  {orderInvoice?.shippingAddress?.addressLine1}
                  <br />
                  {orderInvoice?.shippingAddress?.city}, {orderInvoice?.shippingAddress?.state}{" "}
                  {orderInvoice?.shippingAddress?.postalCode}
                  <br />
                  {orderInvoice?.shippingAddress?.country}
                </p>
              </div>
              <div className="space-x-2">
                <h3 className="font-medium inline-block dark:text-blue-50">Order Status:</h3>
                <p className="text-sm text-gray-600 inline-block dark:text-blue-100">{orderInvoice?.orderStatus}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="p-6 border-b dark:border-blue-900">
            <h2 className="text-lg font-semibold mb-4 dark:text-blue-50">Order Items</h2>
            <div className="space-y-4">
              {orderInvoice.orderItems.map((item) => (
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
                      <p className="text-sm text-gray-600 dark:text-blue-100">Quantity: {item?.quantity}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-lg font-semibold dark:text-blue-50">{formatPrice(item?.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="p-6 border-b dark:border-blue-900">
            <h2 className="text-lg font-semibold mb-4 dark:text-blue-50">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600 dark:text-blue-50">
                <span>Subtotal:</span>
                <span>{formatPrice(orderInvoice?.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 dark:text-blue-50">
                <span>Shipping Fee:</span>
                <span>{formatPrice(orderInvoice?.shippingFee)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 dark:text-blue-50">
                <span>Delivery Fee:</span>
                <span>{formatPrice(orderInvoice?.deliveryCharges)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 dark:text-blue-50">
                <span>Discount via Coupon:</span>
                <span>{formatPrice(orderInvoice?.discountAmount.toFixed(2))}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold dark:text-white">
                <span>Total:</span>
                <span>{formatPrice(orderInvoice?.grandTotal)}</span>
              </div>
            </div>
          </div>

          {/* Footer with Company Info */}
          <div className="p-6 bg-blue-50 dark:bg-custom-gray-700 text-center">
            <p className="text-sm text-gray-600 dark:text-blue-50">Thank you for shopping with us!</p>
            <p className="text-sm text-gray-600 dark:text-blue-50">
              For support, contact us via whatsapp{" "}
              <a href="mailto:support@company.com" className="text-blue-500 dark:text-blue-100">
                +234 8062 9488 01
              </a>
            </p>
            <p className="text-sm text-gray-600 dark:text-blue-50">© 2024 OH E - Mart. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
