"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome } from "react-icons/fi";

export default function Breadcrumbs({ px, className="", textColor="" }) {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter((segment) => segment);

  // Generate breadcrumb links
  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
    const isLast = index === pathSegments.length - 1;

    // Format segment for display
    const label = segment
      .replace(/[-_]/g, " ") // Replace "-" and "_" with spaces
      .toLowerCase() // Convert the entire string to lowercase
      .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize the first letter of each word


    return isLast ? (
      <span key={href} className="text-gray-500 dark:text-white">
        {label}
      </span>
    ) : (
      <Link key={href} href={href}>
        <span className={`${textColor ? textColor : "text-blue-400"} hover:underline`}>{label}</span>
      </Link>
    );
  });

  return (
    <nav className={`${className ? className : "flex text-sm mb-8 -mt-6 pb-2"} ${px} `} aria-label="Breadcrumb">
      <ul className="flex items-center justify-between space-x-1">
        <FiHome className={`${textColor ? textColor : "text-blue-400"}`} />
        <li>
          <Link href="/">
            <span className={`${textColor ? textColor : "text-blue-400"} font-semibold hover:underline`}>Home</span>
          </Link>
        </li>
        {breadcrumbs.map((crumb, index) => (
          <li key={index} className={`flex items-center ${textColor ? textColor : "text-gray-700" } dark:text-blue-400 dark:font-normal`}>
            <span className={`mx-2 ${textColor ? textColor : "text-gray-700" } font-semibold dark:text-blue-400 dark:font-normal`}>/</span>
            {crumb}
          </li>
        ))}
      </ul>
    </nav>
  );
}
