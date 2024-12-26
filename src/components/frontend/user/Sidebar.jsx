"use client";
import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import TitleBar from "../TitleBar";
import { usePathname } from "next/navigation"; // Import usePathname
import { signOut, useSession } from "next-auth/react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname(); // Get current pathname

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };
  
  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  // if (status === "loading") {
  //   return <p>Loading...</p>;
  // }

  if (session?.user?.role === "USER") {
    return (
      <>
        {/* Sidebar Toggle Button for Mobile */}
        <button
          onClick={toggleSidebar}
          className="absolute top-[11.5rem] left-48 z-50 block md:hidden p-2 bg-gray-200 rounded-md shadow-md dark:bg-gray-700"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Sidebar */}
        <aside
          className={`fixed md:static top-0 left-0 h-full min-h-screen w-60 bg-white dark:bg-custom-gray-800 transition-transform transform z-[150] py-4 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0`}
        >
          <div className="p-4 text-xl font-semibold text-black dark:text-white">
            <TitleBar title={session?.user?.name} />
          </div>
          <p className="px-4 text-gray-600 dark:text-blue-100 italic">Welcome to your account.</p>
          <nav className="mt-8 text-gray-600 dark:text-blue-100 ml-4 space-y-2">
            {[
              "Orders",
              "Wishlist",
              "My Account",
              "Inbox",
              "Coupon",
              "Logout",
            ].map((item, index) => {
              const href = `/customer/${item.split(" ").join("-").toLowerCase()}`;
              const isActive = pathname === href; // Check if the current pathname matches the href

              return item === "Logout" ? (
                // Render a button for "Logout"
                <button
                  key={`menu-item-${index}`}
                  onClick={handleLogout}
                  className={`py-2 pl-12 hover:font-semibold ${
                    isActive
                      ? "font-bold border-l-2 border-blue-900 bg-gray-100 dark:bg-custom-gray-600"
                      : ""
                  }`}
                >
                  {item}
                </button>
              ) : (
                // Render a Link for other items
                <Link
                  key={`menu-item-${index}`}
                  href={href}
                  className={`block px-4 py-2 pl-12 hover:bg-gray-100 dark:hover:bg-custom-gray-600 hover:font-semibold ${
                    isActive
                      ? "font-bold border-l-2 border-blue-900 dark:border-blue-600 bg-gray-100 dark:bg-custom-gray-600"
                      : ""
                  }`}
                >
                  {item}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Overlay when Sidebar is open (on mobile) */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-[250] md:hidden"
            onClick={toggleSidebar}
          />
        )}
      </>
    );
  }

  // Fallback for non-USER roles or no session
  return null;
};

export default Sidebar;
