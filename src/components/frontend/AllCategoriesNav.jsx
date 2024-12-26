"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { HiOutlineViewGrid } from "react-icons/hi";
import LeftSidebar from "@/components/frontend/LeftSidebar";
import { useScreenSize } from "../../context/ScreenSizeContext";
import { iconMapping } from "@/data";
import Link from "next/link";

export default function AllCategoriesNav({ categoriesData = [] }) {
  const { isLargeScreen } = useScreenSize();
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);
  const hoverCategory = (id) => setHoveredCategory(id);
  const unhoverCategory = () => setHoveredCategory(null);

  // Map categoriesData to include icons from iconMapping
  const categories = categoriesData.map((category) => ({
    ...category,
    icon: iconMapping[category.title] || FaPuzzlePiece, // Default to FaPuzzlePiece if no icon mapping found
  }));

  return (
    <div className="relative">
      {isLargeScreen ? (
        <DesktopDropdown
          isMenuOpen={isMenuOpen}
          onOpenMenu={openMenu}
          onCloseMenu={closeMenu}
          categories={categories}
          hoveredCategory={hoveredCategory}
          onHoverCategory={hoverCategory}
          onUnhoverCategory={unhoverCategory}
        />
      ) : (
        <MobileSidebar
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          categoryLinks={categories.map((category) => ({
            href: category.slug, // assuming category slug can be used as the link
            label: category.title,
          }))}
        />
      )}
    </div>
  );
}

function DesktopDropdown({
  isMenuOpen,
  onOpenMenu,
  onCloseMenu,
  categories,
  hoveredCategory,
  onHoverCategory,
  onUnhoverCategory,
}) {
  const handleSubmenuClick = () => {
    onUnhoverCategory(); // Clear the hovered category
    onCloseMenu(); // Close the main menu
  };

  return (
    <div
      className="hidden md:flex items-center space-x-4 border-x border-gray-300 dark:border-custom-gray-800 p-4 cursor-pointer hover:bg-blue-100 dark:hover:bg-custom-gray-800"
      onMouseEnter={onOpenMenu}
      onMouseLeave={onCloseMenu}
    >
      <div className="flex items-center space-x-1 text-gray-900 dark:text-white text-md md:text-lg hover:text-blue-800">
        <HiOutlineViewGrid />
        <span className="font-bold text-gray-700 dark:text-white pl-4 pr-2">All Categories</span>
        {isMenuOpen ? (
          <FiChevronUp className="transition-transform duration-200" />
        ) : (
          <FiChevronDown className="transition-transform duration-200" />
        )}
      </div>
      {isMenuOpen && (
        <div className="absolute -left-4 top-full -mt-0 bg-blue-50 dark:bg-custom-gray-600 border dark:border-none rounded shadow-lg w-64 z-20">
          <ul>
            {categories.map((category) => (
              <li
                key={category.id}
                className="flex items-center px-4 py-3 hover:bg-blue-100 dark:hover:bg-custom-gray-800 text-gray-700 dark:text-blue-100 cursor-pointer hover:font-bold hover:text-gray-700 dark:hover:text-white"
                onMouseEnter={() => onHoverCategory(category.id)}
              >
                <span className="mr-3">
                  {category.icon ? <category.icon size={20} /> : "📁"}
                </span>
                <Link href={`/categories/${category.slug}`} className="flex-grow">{category.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {hoveredCategory && (
        <SubcategoryMenu
          category={categories.find((cat) => cat.id === hoveredCategory)}
          onCloseSubmenu={handleSubmenuClick} // Pass submenu close handler
        />
      )}
    </div>
  );
}




function SubcategoryMenu({ category, onCloseSubmenu }) {
  return (
    <div
      className="absolute left-[14rem] top-12 mt-2 bg-blue-50 dark:bg-custom-gray-600 border dark:border-none rounded shadow-lg w-64 z-30"
    >
      <ul>
        {category.subcategories?.map((subcategory, index) => (
          <li
            key={index}
            className="px-4 py-3 hover:bg-blue-100 dark:hover:bg-custom-gray-800 dark:text-blue-100 hover:font-bold cursor-pointer dark:hover:text-white"
          >
            <Link href={`/categories/${subcategory.slug}`} onClick={onCloseSubmenu}>
              {subcategory.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}




function MobileSidebar({ isSidebarOpen, toggleSidebar, categoryLinks }) {
  return (
    <>
      <div className="flex items-center space-x-4">
        <div
          className="flex items-center space-x-1 text-gray-800 dark:text-white text-sm md:text-lg cursor-pointer"
          onClick={toggleSidebar}
        >
          <HiOutlineViewGrid />
          <span className="font-bold text-gray-700 dark:text-white pl-4 pr-2">All Categories</span>
        </div>
      </div>
      <LeftSidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        logoSrc="/oh-real-log.png"
        logoText="E - Mart"
        links={categoryLinks}
      />
    </>
  );
}
