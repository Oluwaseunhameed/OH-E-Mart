"use client";

import React, { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import LeftSidebar from "./LeftSidebar";

const MobileMainNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { title: "Home", href: "/" },
    {
      title: "Pages",
      subItems: [
        { title: "About Us", link: "/about-us" },
        { title: "FAQ", link: "/faq" },
        { title: "Terms", link: "/terms-and-condition" },
      ],
    },
    {
      title: "Markets", href: "/markets"
    },
    { title: "Vendors", href: "/vendors" },
    { title: "Blog", href: "/blog" },
    { title: "Contact Us", href: "/contact" },
  ];

  return (
    <div>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-3 text-gray-500 dark:text-blue-100 dark:hover:text-white hover:text-blue-600"
      >
        <AiOutlineMenu size={24} />
      </button>

      {/* Sidebar */}
      <LeftSidebar
        isOpen={isOpen}
        toggleSidebar={() => setIsOpen(false)}
        logoSrc="/oh-real-log.png"
        logoText="E - Mart"
        links={menuItems.map((item) => ({
          label: item.title,
          href: item.href,
          subItems: item.subItems,
        }))}
        overlayClassName="bg-opacity-60"
        sidebarClassName="bg-blue-50"
      />
    </div>
  );
};

export default MobileMainNav;
