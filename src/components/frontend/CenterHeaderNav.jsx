"use client"
import { useState } from "react"
import Link from "next/link";

import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { navItems } from "@/data"

export default function CenterHeaderNav() {
  const [hoveredMenu, setHoveredMenu] = useState(null);

  return (
    <div className="dosis flex items-center dark:bg-custom-gray-600 space-x-6 px-4 md:px-0 relative hide">
      {navItems.map((item, index) => (
        <div
          key={index}
          className="relative py-4"
          onMouseEnter={() => setHoveredMenu(item.name)}
          onMouseLeave={() => setHoveredMenu(null)}
        >
          {/* Main Link */}
          <Link
            href={item.href}
            className="text-gray-700 dark:text-blue-100 dark:hover:text-white hover:text-blue-600 font-bold text-md flex items-center"
          >
            {item.name}
            {item.dropdown && (
              hoveredMenu === item.name ? (
                <FiChevronUp className="ml-1 text-md transition-transform duration-300" />
              ) : (
                <FiChevronDown className="ml-1 text-md transition-transform duration-300" />
              )
            )}
          </Link>

          {/* Dropdown Menu */}
          {item.dropdown && hoveredMenu === item.name && (
            <div
              className="absolute left-0 mt-4 w-52 bg-blue-50 dark:bg-custom-gray-600 dark:border-none rounded-md shadow-lg border border-gray-200 animate-fade-in z-50"
            >
              <ul>
                {item.dropdown.map((submenu, subIndex) => (
                  <li key={subIndex} className="px-4 py-2 text-md text-gray-700 dark:text-blue-100 dark:hover:text-white hover:bg-blue-100 dark:hover:bg-custom-gray-800 hover:font-bold cursor-pointer transition-transform duration-300">
                    {/* Add Link to dropdown item */}
                    <Link
                      href={submenu.href}
                      className="block w-full"
                    >
                      {submenu.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}