"use client";
import React, { useState, useEffect, useRef } from "react";
import { FaUserCircle } from "react-icons/fa";
import { IoIosHelpCircle } from "react-icons/io";
import Link from "next/link";
import {
  FiUser,
  FiShoppingCart,
  FiMail,
  FiGift,
  FiHeart,
  FiLogOut,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";
import { RiContactsFill } from "react-icons/ri";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { generateRandomColor } from "@/lib/utils";
import Spinner from "./Spinner";

const NAV_LINKS = [
  { href: "/register-vendor", label: "Become A Vendor" },
  { href: "/about-us", label: "About Us" },
  { href: "/policy", label: "Returns Policy" },
];

const HELP_CENTER_LINKS = [
  { href: "/faq", label: "FAQs", icon: IoIosHelpCircle },
  { href: "/contact", label: "Contact Us", icon: RiContactsFill },
];

const ACCOUNT_LINKS = [
  { href: "/customer/my-account", label: "My Account", icon: FiUser },
  { href: "/customer/orders", label: "Orders", icon: FiShoppingCart },
  { href: "/customer/inbox", label: "Inbox", icon: FiMail },
  { href: "/customer/coupon", label: "Coupon", icon: FiGift },
  { href: "/customer/wishlist", label: "My Wishlist", icon: FiHeart },
  { href: "/customer", label: "Logout", icon: FiLogOut },
];

export default function TopNav() {
  const router = useRouter();
  const [isHelpCenterOpen, setIsHelpCenterOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [randomColor, setRandomColor] = useState("#");
  const { data: session, status } = useSession();

  const initials = session?.user?.name
    ?.split(" ")
    .map((part) => part[0].toUpperCase())
    .join("");

  const helpCenterRef = useRef(null);
  const accountRef = useRef(null);

  const toggleHelpCenter = () => setIsHelpCenterOpen((prev) => !prev);
  const toggleAccount = () => setIsAccountOpen((prev) => !prev);

  const handleClickOutside = (event) => {
    if (helpCenterRef.current && !helpCenterRef.current.contains(event.target)) {
      setIsHelpCenterOpen(false);
    }
    if (accountRef.current && !accountRef.current.contains(event.target)) {
      setIsAccountOpen(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  useEffect(() => {
    setRandomColor(generateRandomColor());
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="bg-white dark:bg-custom-gray-800 flex items-center justify-center h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="plus_jakarta_sans bg-blue-900 text-white dark:text-blue-100 dark:bg-custom-gray-600 text-sm w-full">
      <div className="px-4 py-2 flex justify-between items-center">
        {/* Left side navigation links */}
        <div className="hidden md:flex items-center space-x-4">
          {NAV_LINKS.filter(
            (link) =>
              !(link.label === "Become A Vendor" && status !== "unauthenticated")
          ).map((link, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Link href={link.href} className="hover:underline">
                {link.label}
              </Link>
              {index < NAV_LINKS.length - 1 && (
                <span className="border-l border-white h-4 mx-2"></span>
              )}
            </div>
          ))}
        </div>

        {/* Right side navigation links */}
        <div className="flex items-center w-full md:w-auto justify-between md:justify-end space-x-4 relative">
          {/* Help Center Dropdown */}
          <div ref={helpCenterRef} className="relative flex items-center">
            <button
              onClick={toggleHelpCenter}
              className="flex items-center space-x-1 cursor-pointer focus:outline-none"
            >
              <span>Help Center</span>
              {isHelpCenterOpen ? (
                <FiChevronUp size={16} />
              ) : (
                <FiChevronDown size={16} />
              )}
            </button>
            {isHelpCenterOpen && (
              <div className="absolute left-0 mt-[6.8rem] cursor-pointer bg-white dark:bg-custom-gray-600 text-gray-800 w-40 dark:text-blue-100 shadow-lg z-[300]">
                {HELP_CENTER_LINKS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center space-x-2 px-4 py-2 hover:font-bold hover:bg-blue-200 dark:hover:bg-custom-gray-800 cursor-pointer"
                    >
                      <Icon
                        size={18}
                        className="text-gray-500 dark:text-blue-100"
                      />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Account or Login dropdown */}
          {status === "unauthenticated" ? (
            <button onClick={toggleAccount}>
              <Link
                href="/register"
                className="flex items-center space-x-1 cursor-pointer focus:outline-none"
              >
                <FaUserCircle className="text-lg" />
                <span>My Account</span>
              </Link>
            </button>
          ) : (
            <div ref={accountRef} className="relative flex items-center">
              <button
                onClick={toggleAccount}
                className="flex items-center space-x-1 cursor-pointer focus:outline-none"
              >
                <div
                  className="w-8 h-8 flex items-center justify-center rounded-full text-white font-bold"
                  style={{ backgroundColor: randomColor }}
                >
                  {initials}
                </div>
                <span>My Account</span>
                {isAccountOpen ? (
                  <FiChevronUp size={16} />
                ) : (
                  <FiChevronDown size={16} />
                )}
              </button>
              {isAccountOpen && (
                <div className="absolute -left-12 mt-[16.4rem] bg-white dark:bg-custom-gray-600 text-gray-800 w-44 dark:text-blue-100 shadow-lg z-[300]">
                  {ACCOUNT_LINKS.map(({ href, label, icon: Icon }) => {
                    if (label === "Logout") {
                      return (
                        <button
                          key={label}
                          onClick={handleLogout}
                          className="flex items-center space-x-2 px-4 py-2 w-full text-left hover:font-bold hover:bg-blue-200 dark:hover:bg-custom-gray-800 cursor-pointer"
                        >
                          <Icon
                            size={18}
                            className="text-gray-500 dark:text-blue-100"
                          />
                          <span>{label}</span>
                        </button>
                      );
                    }
                    return (
                      <Link
                        key={href}
                        href={href}
                        className="flex items-center space-x-2 px-4 py-2 hover:font-bold hover:bg-blue-200 dark:hover:bg-custom-gray-800 cursor-pointer"
                      >
                        <Icon
                          size={18}
                          className="text-gray-500 dark:text-blue-100"
                        />
                        <span>{label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
