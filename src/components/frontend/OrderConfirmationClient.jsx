
"use client"
import { FaCheckCircle } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { formatPrice } from '@/lib/utils';

const today = new Date();

const formattedDate = today.toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export default function OrderConfirmationClient({order = {}}) {
  const router = useRouter();


  const handleContinueShopping = () => {
    router.push('/products');
  };

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-custom-gray-800 flex flex-col items-center justify-center px-6 py-12">
        {/* Confirmation Icon and Message */}
        <div className="bg-white dark:bg-custom-gray-600 shadow rounded-lg p-8 max-w-md text-center">
          <FaCheckCircle className="text-green-500 text-6xl mx-auto" />
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white mt-4">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 dark:text-blue-50 mt-2">
            Thank you for your purchase. Your order has been successfully placed.
          </p>

          {/* Order Details */}
          <div className="border-t border-gray-200 mt-6 pt-4">
            <h2 className="text-lg font-medium text-gray-800 dark:text-white">Order Summary</h2>
            <div className="text-left mt-4">
              <p className="text-sm text-gray-600 dark:text-blue-50 flex justify-between">
                <span>Order Number:</span>
                <span className="font-medium">{order.orderNo}</span>
              </p>
              <p className="text-sm text-gray-600 dark:text-blue-50 flex justify-between mt-2">
                <span>Date:</span>
                <span className="font-medium">{formattedDate}</span>
              </p>
              <p className="text-sm text-gray-600 dark:text-blue-50 flex justify-between mt-2">
                <span>Total:</span>
                <span className="font-medium">{formatPrice(order.grandTotal)}</span>
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8">
            <button
              onClick={handleContinueShopping}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => router.push('/customer/orders')}
              className="w-full bg-gray-100 text-gray-800 py-2 px-4 rounded-lg mt-4 hover:bg-gray-200 transition"
            >
              View My Orders
            </button>
          </div>
        </div>

        {/* Footer */}
        {/* <footer className="mt-8 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Your Company. All rights reserved.</p>
        </footer> */}
      </div>
    </>
  );
}
