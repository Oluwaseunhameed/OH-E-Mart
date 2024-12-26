import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineClose } from "react-icons/ai";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";

const LeftSidebar = ({
  isOpen,
  toggleSidebar,
  logoSrc,
  logoText = "",
  links = [], // Default empty array to prevent errors
  overlayClassName = "",
  sidebarClassName = "",
}) => {
  const [openMenus, setOpenMenus] = useState({}); // To track which menus are open

  const toggleMenu = (index) => {
    setOpenMenus((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div>
      {/* Overlay */}
      {isOpen && (
        <div
          className={`fixed inset-0 bg-black bg-opacity-50 z-40 ${overlayClassName}`}
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-blue-50 dark:bg-custom-gray-800 z-50 shadow-lg transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${sidebarClassName}`}
      >
        {/* Close Button */}
        <button
          onClick={toggleSidebar}
          className="absolute top-4 right-4 text-gray-500 dark:text-blue-100 hover:text-blue-700 dark:hover:text-white"
        >
          <AiOutlineClose size={24} />
        </button>

        {/* Sidebar Content */}
        <div className="p-6">
          {/* Logo */}
          {logoSrc && (
            <Link href="/" className="flex items-center space-x-4 mb-8">
              <Image src={logoSrc} alt="Logo" width={40} height={40} unoptimized={true} />
              {logoText && <h2 className="text-2xl text-blue-900 dark:text-blue-100 font-bold">{logoText}</h2>}
            </Link>
          )}

          {/* Navigation Links */}
          <ul className="space-y-4">
            {links.map(({ href, label, subItems, icon: Icon }, index) => (
              <li key={index}>
                <div
                  className="flex items-center justify-between text-gray-500 dark:text-blue-100 dark:hover:white hover:text-blue-600 font-bold cursor-pointer"
                  onClick={() => toggleMenu(index)}
                >
                  <div className="flex items-center space-x-2">
                    {/* Render the icon component directly */}
                    <Link href={`/categories/${href}`}>
                      {Icon && <Icon className="text-lg" />} 
                    <span>{label || "Unnamed Link"}</span>
                    </Link>
                  </div>
                  {subItems?.length > 0 && (
                    <span>
                      {openMenus[index] ? (
                        <FiChevronDown className="text-lg" />
                      ) : (
                        <FiChevronRight className="text-lg" />
                      )}
                    </span>
                  )}
                </div>
                {openMenus[index] && subItems?.length > 0 && (
                  <ul className="ml-6 mt-2 space-y-2">
                    {subItems.map(({ title, link }, subIndex) => (
                      <li key={subIndex}>
                        <Link
                          href={link || "#"} // Fallback for missing link
                          className="text-md text-gray-600 dark:text-blue-100 dark:hover:text-white hover:text-blue-500"
                        >
                          {title || "Unnamed Subcategory"} {/* Fallback for missing title */}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;
