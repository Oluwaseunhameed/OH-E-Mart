"use client";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";

import { useScreenSize } from "@/context/ScreenSizeContext";
import AllCategoriesNav from "@/components/frontend/AllCategoriesNav";
import BottomHeader from "@/components/frontend/BottomHeader";
import CenterHeaderNav from "@/components/frontend/CenterHeaderNav";
import Logo from "@/components/frontend/Logo";
import MainSearchBar from "@/components/frontend/mainHeader/MainSearchBar";
import Tel from "@/components/frontend/Tel";
import WishCart from "@/components/frontend/WishCart";
import MobileMainNav from "@/components/frontend/MobileMainNav";
import CartSidebar from "@/components/frontend/CartSidebar"
import ThemeSwitcherBtn from "@/components/ThemeSwitcherBtn";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import Spinner from "../Spinner";

export default function MainHeaderClient({ categoriesData = [] }) {
  // const router = useRouter()
  const { isLargeScreen } = useScreenSize();
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const openSearchModal = () => setIsSearchModalOpen(true);
  const closeSearchModal = () => setIsSearchModalOpen(false);

  const [isCartOpen, setCartOpen] = useState(false);
  // const { status } = useSession();
  const toggleCart = () => setCartOpen(!isCartOpen);

  return (
    <>
      {/* Top Header */}
      <header className="plus_jakarta_sans main-header bg-blue-100 dark:bg-custom-gray-800 dark:text-blue-200 shadow-md">
        <div className={`flex items-center justify-between px-4 py-4 ${isLargeScreen && "px-4 pr-8"}`}>
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Logo />
          </div>

          {/* Search Bar (Only for Large Screens) */}
          {isLargeScreen && (
            <div className="">
              <MainSearchBar categoriesData={categoriesData} />
            </div>
          )}

          {/* Wishlist/Cart or Tel */}
          <div className="flex items-center space-x-4">
            {isLargeScreen ? (
              <>
                <ThemeSwitcherBtn className="text-gray-500 dark:text-blue-100 hover:text-blue-600 dark:hover:text-white"/>
                <WishCart />
                <CartSidebar isOpen={isCartOpen} toggleCart={toggleCart} />
              </>
            ) : (
              <Tel />
            )}
          </div>
        </div>
      </header>

      {/* Bottom Header */}
      <BottomHeader>
        {/* Left Section - All Categories */}
          <AllCategoriesNav categoriesData={categoriesData}/>
        {/* Center Header Nav */}
        {isLargeScreen && <CenterHeaderNav />}
        {/* Telephone (Only on Large Screens) */}
          {isLargeScreen && <Tel />}

        {/* Right Section */}
        {!isLargeScreen && <div
          className={`flex items-center justify-end space-x-4 flex-row`}
        >
          <button
            onClick={openSearchModal}
            className="p-2 text-gray-700 dark:text-blue-100 dark:hover:text-white hover:text-blue-600"
          >
            <FiSearch size={20} />
          </button>
          {/* Wishlist/Cart & Mobile Navigation */}
          {!isLargeScreen && (<><ThemeSwitcherBtn className="text-gray-500 dark:text-blue-100 hover:text-blue-600 dark:hover:text-white"/><WishCart toggleCart={toggleCart} /><CartSidebar isOpen={isCartOpen} toggleCart={toggleCart} /></>)}
          {!isLargeScreen && <MobileMainNav />}

          {/* Telephone (Only on Large Screens) */}
          {isLargeScreen && <Tel />}
        </div>}
      </BottomHeader>
      {/* Search Modal */}
      {isSearchModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
          onClick={closeSearchModal}
        >
          <div
            className="bg-white dark:bg-custom-gray-800 w-full max-w-lg mx-auto p-6 rounded-lg shadow-lg"
            onClick={(e) => e.stopPropagation()} // Prevent click propagation
          >
            {/* Close Button */}
            <button
              onClick={closeSearchModal}
              className="absolute top-4 right-4 text-gray-700 dark:text-blue-100 hover:text-red-600"
            >
              ✕
            </button>

            {/* Search Input */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Type your search..."
                className="w-full p-3 border dark:text-blue-100 border-gray-300 dark:border-none rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

