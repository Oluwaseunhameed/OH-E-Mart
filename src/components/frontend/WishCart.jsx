"use client";

import Link from "next/link";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { useScreenSize } from "../../context/ScreenSizeContext";

export default function WishCart() {
  // const { data: session, status } = useSession();
  const { isLargeScreen } = useScreenSize(); // Screen size context
  const cartItems = useSelector((state) => state.cart.cart); // Cart items from Redux store
  const wishlist = useSelector((state) => state.wishlist.items);
  const wishlistCount = wishlist.length ? wishlist.length : 0; // Replace with Redux state if wishlist count is dynamically managed

  return (
    <div className="flex items-center space-x-10">
      {/* Wishlist Link */}
      <Link href="/customer/wishlist" className="flex items-center space-x-1 cursor-pointer group">
        <FiHeart
          className={`text-gray-700 dark:text-blue-100 text-lg md:text-xl group-hover:text-blue-600 dark:group-hover:text-white ${
            !isLargeScreen && "dark:group-hover:text-white"
          }`}
        />
        <span
          className={`relative text-gray-700 dark:text-blue-100 text-sm sm:text-base group-hover:text-blue-600 dark:group-hover:text-white ${
            !isLargeScreen && "dark:group-hover:text-white"
          }`}
        >
          {isLargeScreen && "Wishlist"}
          <span
            className={`absolute ${
              isLargeScreen ? "-top-2 -right-4 dark:bg-blue-900" : "-top-5 -right-3 dark:bg-custom-gray-800"
            } bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center`}
          >
            {wishlistCount}
          </span>
        </span>
      </Link>

      {/* Cart Link */}
      <Link href="/cart" className="flex items-center space-x-1 cursor-pointer group">
        <FiShoppingCart
          className={`text-gray-700 dark:text-blue-100 text-lg md:text-xl group-hover:text-blue-600 dark:group-hover:text-white ${
            !isLargeScreen && "dark:group-hover:text-white"
          }`}
        />
        <span
          className={`relative text-gray-700 dark:text-blue-100 text-sm sm:text-base group-hover:text-blue-600 dark:group-hover:text-white ${
            !isLargeScreen && "dark:group-hover:text-white"
          }`}
        >
          {isLargeScreen && "Cart"}
          <span
            className={`absolute ${
              isLargeScreen ? "-top-2 -right-4 dark:bg-blue-900" : "-top-5 -right-3 dark:bg-custom-gray-800"
            } bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center`}
          >
            {cartItems?.length || 0}
          </span>
        </span>
      </Link>
    </div>
  );
}
