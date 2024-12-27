"use client";

import { useState, useEffect, useRef } from "react";
import { useSidebarContext } from "@/context/backofficeContext/SidebarContext";
import Image from "next/image";
import Link from "next/link";
import ThemeSwitcherBtn from "../ThemeSwitcherBtn";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function HeaderClient({ session }) {
  const router = useRouter();
  const { toggleSidebar, sidebarCollapsed, isMobile } = useSidebarContext();
  const [setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  const initials = session?.user?.name
  ? session.user.name
      .split(" ")
      .map((part) => part[0].toUpperCase())
      .join("")
  : "?";

  // const initials = session?.user?.name.split(" ").map((part) => part[0].toUpperCase()).join("");

  // Close dropdown if click is outside of them
  useEffect(() => {
    // Handler to close dropdowns if clicked outside
    const handleClickOutside = (event) => {
      if (
        notificationRef.current && !notificationRef.current.contains(event.target) &&
        profileRef.current && !profileRef.current.contains(event.target)
      ) {
        setIsNotificationOpen(false);
        setIsProfileOpen(false);
      }
    };

    // Add event listener
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup event listener on component unmount
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsNotificationOpen]);

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <header className="bg-white dark:bg-custom-gray-600 dark:text-white flex items-center justify-between px-6 py-4 w-full fixed top-0 left-0 z-10">
      {/* Left Section: Logo and Sidebar Toggle */}
      <div className="flex items-center gap-4">
        {/* Logo and Logo Text */}
        <div className={`flex items-center w-52`}>
          <Link href="/">
            <Image src="/oh-real-log.png" alt="Logo" width={30} height={30} />
          </Link>
          {(sidebarCollapsed || !sidebarCollapsed || isMobile) && (
            <div className="ml-4 text-2xl font-bold">
              <Link href="/" className="text-gray-500 dark:text-white">E - Mart</Link>
            </div>
          )}
        </div>
        <button
          onClick={toggleSidebar}
          className="text-gray-500 dark:text-white focus:outline-none"
        >
          <i className="fas fa-bars text-xl"></i>
        </button>
        
      </div>

      {/* Right Section: Icons and Profile */}
      <div className="flex items-center gap-6">

        {/* <i className="fas fa-sun text-xl" aria-hidden="true"></i> */}
        <ThemeSwitcherBtn />
        {/* <div className="relative" ref={notificationRef}>
          <button type="button" className="relative inline-flex items-center p-1 text-sm font-medium text-center text-gray-500 dark:text-white rounded-lg" onClick={() => setIsNotificationOpen(!isNotificationOpen)}>
            <i className="fas fa-bell text-xl"></i>
            <span className="sr-only">Notifications</span>
            <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 rounded-full -top-2.5 -end-2.5">20</div>
          </button>
          {isNotificationOpen && (<div className="absolute right-0 mt-2 w-96 bg-white dark:bg-custom-gray-700 text-gray-500 dark:text-slate-100 shadow-lg rounded rounded-lg overflow-hidden">
            {[
              {
                text: "Yellow Sweet Corn Stock out, please check!",
                status: "Stock Out",
                date: "Dec 12 2021 - 12:40PM",
                icon: "/globe.svg",
                statusColor: "bg-red-500",
              },
              {
                text: "Sam L. Placed $300 USD order!",
                status: "New Order",
                date: "Nov 30 2021 - 2:40PM",
                icon: "/globe.svg",
                statusColor: "bg-green-500",
              },
              {
                text: "Radicchio Stock out, please check!",
                status: "Stock Out",
                date: "Dec 15 2021 - 12:40PM",
                icon: "/globe.svg",
                statusColor: "bg-red-500",
              },
              {
                text: "Organic Baby Carrot Stock out, please check!",
                status: "Stock Out",
                date: "Dec 20 2021 - 12:40PM",
                icon: "/globe.svg",
                statusColor: "bg-red-500",
              },
              {
                text: "Orange Stock out, please check!",
                status: "Stock Out",
                date: "Dec 25 2021 - 12:40PM",
                icon: "/globe.svg",
                statusColor: "bg-red-500",
              },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 hover:bg-gray-100 dark:hover:bg-custom-gray-800 hover:text-gray-700 dark:hover:text-white cursor-pointer"
                >
                  <img
                    src={item.icon}
                    alt="icon"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium">{item.text}</p>
                    <p className="text-xs text-gray-400">{item.date}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-1 text-xs rounded-md text-white ${item.statusColor}`}
                    >
                      {item.status}
                    </span>
                    <button className="text-gray-400 hover:text-gray-700 dark:hover:text-white">
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                </div>
              ))}
          </div>)}
        </div> */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 focus:outline-none cursor-pointer"
          >
            {/* Circular Background */}
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold">
              {/* Initials or Icon */}
              {initials}
            </div>
            {/* Dropdown Icon */}
            <i className="fas fa-caret-down text-gray-700 dark:text-slate-50 hover:text-gray-700 dark:hover:text-white"></i>
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-custom-gray-700 text-gray-700 dark:text-slate-50 shadow-lg rounded-lg py-2">
              {session && ["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role) && (
                <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-custom-gray-800 hover:text-gray-700 dark:hover:text-slate-50">
                  <i className="fas fa-layer-group"></i>
                  <span>Dashboard</span>
                </Link>
              )}
              {/* <Link href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-custom-gray-800 hover:text-gray-700 dark:hover:text-slate-50">
                <i className="fas fa-pencil"></i>
                <span>Edit Profile</span>
              </Link> */}
              <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-custom-gray-800 hover:text-gray-700 dark:hover:text-slate-50">
                <i className="fas fa-sign-out"></i>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
