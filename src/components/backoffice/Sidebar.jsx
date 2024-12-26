"use client";

import { useSidebarContext } from "@/context/backofficeContext/SidebarContext";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function Sidebar() {
  const { sidebarCollapsed, isMobile, toggleSidebar } = useSidebarContext();
  const [openMenus, setOpenMenus] = useState({});
  const [activeLink, setActiveLink] = useState("");
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setActiveLink(window.location.pathname);
    }
  }, []);

  useEffect(() => {
    if (!session) {
      router.push("/login");
    }
  }, [session, router]);

  // Define navigation items with memoization
  const navItems = useMemo(() => {
    const isAdmin = session?.user?.role === "ADMIN";
    const isVendor = session?.user?.role === "VENDOR";
    const isModerator = session?.user?.role === "MODERATOR";

    return [
      ...(isAdmin || isVendor || isModerator ? [{ name: "Dashboard", icon: "fas fa-th-large", link: "/dashboard" }] : []),
      {
        name: "Catalogue",
        icon: "fas fa-layer-group",
        submenu: [
          ...(isAdmin || isVendor || isModerator ? [{ name: "Products", icon: "fas fa-box", link: "/dashboard/products" }] : []),
          ...(isAdmin || isModerator
            ? [
                { name: "Categories", icon: "fas fa-tags", link: "/dashboard/categories" },
                { name: "Coupons", icon: "fas fa-ticket-alt", link: "/dashboard/coupons" },
                { name: "Store Banners", icon: "fas fa-ticket-alt", link: "/dashboard/banners" },
              ]
            : []),
        ],
      },
      ...(isAdmin || isModerator ? [{ name: "Customers", icon: "fas fa-user-friends", link: "/dashboard/customers" }] : []),
      // ...(isAdmin || isVendor ? [{ name: "Orders", icon: "fas fa-shopping-cart", link: "/dashboard/orders" }] : []),
      // ...(isAdmin ? [{ name: "Staff", icon: "fas fa-user", link: "/dashboard/staff" }] : []),
      ...(isAdmin || isVendor || isModerator ? [{ name: "Settings", icon: "fas fa-wrench", link: "/dashboard/settings" }] : []),
      ...(isAdmin || isVendor || isModerator ? [{ name: "Reviews", icon: "fas fa-star", link: "/dashboard/reviews" }] : []),
      ...(isAdmin || isModerator ? [{ name: "Markets", icon: "fas fa-shopping-basket", link: "/dashboard/markets" }] : []),
      ...(isAdmin || isModerator ? [{ name: "Vendors", icon: "fas fa-universal-access", link: "/dashboard/vendors" }] : []),
      ...(isAdmin || isVendor || isModerator ? [{ name: "Blogs", icon: "fas fa-rss", link: "/dashboard/blogs" }] : []),
      ...(isAdmin ? [{ name: "Wallet", icon: "fas fa-money-bill-wave", link: "/dashboard/wallet" }] : []),
    ];
  }, [session]);

  const handleNavigation = (link, menu = null) => {
    setActiveLink(link);
    router.push(link);

    if (menu) {
      setOpenMenus((prev) => ({ ...prev, [menu]: true }));
    }
    if (isMobile) toggleSidebar();
  };

  // Toggle submenu visibility
  const toggleMenu = (menu) =>
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));

  // Conditional rendering for sidebar
  if (isMobile && sidebarCollapsed) return null;

  // Check if submenu contains active link
  const isSubmenuActive = (submenu) =>
    submenu.some((subItem) => subItem.link === activeLink);

  return (
    <div
      className={`bg-white dark:bg-custom-gray-600 dark:text-white shadow-md fixed top-[75px] left-0 z-20 pl-2 transition-all duration-300 
        ${isMobile ? (sidebarCollapsed ? "w-0" : "w-60") : sidebarCollapsed ? "w-16" : "w-60"} 
        h-[calc(100vh-4rem)] overflow-y-scroll`}
    >
      {/* Navigation */}
      <nav className="flex flex-col">
        {navItems.map((item, idx) => (
          <div key={idx} className="flex flex-col">
            <div
              className={`flex items-center gap-5 p-4 cursor-pointer transition-all duration-300 
                ${sidebarCollapsed ? "justify-center" : ""} 
                ${
                  activeLink === item.link || (item.submenu && isSubmenuActive(item.submenu))
                    ? "border-l-[3px] border-blue-400 text-blue-400 font-bold bg-gray-100 dark:bg-custom-gray-800"
                    : "hover:border-l-[3px] hover:border-blue-400 hover:text-blue-400"
                }`}
              onClick={() =>
                item.link ? handleNavigation(item.link) : toggleMenu(item.name)
              }
            >
              <i
                className={`${item.icon} text-xl ${
                  activeLink === item.link || (item.submenu && isSubmenuActive(item.submenu))
                    ? "text-blue-400"
                    : ""
                }`}
              ></i>
              {!sidebarCollapsed && <span>{item.name}</span>}
              {item.submenu && !sidebarCollapsed && (
                <i
                  className={`fas ${
                    openMenus[item.name] ? "fa-chevron-down" : "fa-chevron-right"
                  } ml-auto`}
                ></i>
              )}
            </div>
            {item.submenu && openMenus[item.name] && !sidebarCollapsed && (
              <div>
                {item.submenu.map((subItem, subIdx) => (
                  <div
                    key={subIdx}
                    className="flex items-center bg-gray-100 dark:bg-custom-gray-800 gap-3 pl-16 pt-2 pr-2 pb-2 cursor-pointer transition-all duration-300 hover:text-blue-400"
                    onClick={() => handleNavigation(subItem.link, item.name)}
                  >
                    <i
                      className={`${subItem.icon} ${
                        activeLink === subItem.link ? "text-blue-400" : "text-gray-400 dark:text-gray-200"
                      }`}
                    ></i>
                    <span
                      className={`${
                        activeLink === subItem.link ? "text-blue-400 font-bold" : "text-gray-500 dark:text-white"
                      }`}
                    >
                      {subItem.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}
