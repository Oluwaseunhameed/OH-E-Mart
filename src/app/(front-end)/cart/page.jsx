"use client";

import Link from "next/link";
import CartItem from "@/components/frontend/CartItem";
import Summary from "@/components/frontend/Summary";
import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, incrementQty, decrementQty } from "@/redux/slices/cartSlice";
import { FaShoppingCart } from "react-icons/fa";
import { useEffect, useState } from "react";
import Spinner from "@/components/frontend/Spinner";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function Page() {
  const router = useRouter();
  const { status } = useSession();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cart || []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      setLoading(false);
    }
  }, [status, router]);

  // Handlers for updating quantities
  const handleIncrement = (id) => {
    dispatch(incrementQty(id));
  };

  const handleDecrement = (id) => {
    dispatch(decrementQty(id));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  // Check if cartItems is an array before using .map
  if (!Array.isArray(cartItems)) {
    console.error('cartItems is not an array:', cartItems);
    return <div>Error: Cart items data is invalid</div>;
  }

  // Render empty cart message
  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 dark:bg-custom-gray-800">
        <FaShoppingCart className="text-4xl text-gray-500 mb-4" />
        <span className="text-xl text-gray-500">No Items in Cart</span>
        <div className="mt-4">
          <Link
            href="/products"
            className="text-blue-500 dark:text-blue-300 underline dark:hover:text-white dark:hover:underline"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white dark:bg-custom-gray-800 flex items-center justify-center h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <>
      {/* Header Section */}
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Cart" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300" />
      </div>

      {/* Main Content Section */}
      <div className="px-4 py-20 grid grid-cols-1 md:grid-cols-3 gap-8 bg-white dark:bg-custom-gray-800 dark:border-none">
        {/* Cart Items Section */}
        <div className="md:col-span-2">
          <table className="w-full text-left border-collapse dark:border-none">
            <thead className="border bg-blue-100 dark:bg-blue-900 dark:border-none dark:text-blue-100 p-4 text-lg">
              <tr className="border-b dark:border-none">
                <th className="py-4 px-2">Product</th>
                <th className="py-4 px-2">Price</th>
                <th className="text-center py-4 px-2">Quantity</th>
                <th className="py-4 px-2">Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody className="p-4 text-lg">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrement={() => handleIncrement(item.id)}
                  onDecrement={() => handleDecrement(item.id)}
                  onRemove={() => handleRemove(item.id)}
                />
              ))}
            </tbody>
          </table>

          {/* Continue Shopping Link */}
          <div className="mt-4">
            <Link
              href="/products"
              className="text-blue-500 dark:text-blue-300 underline dark:hover:text-white dark:hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary Section */}
        <Summary />
      </div>
    </>
  );
}
