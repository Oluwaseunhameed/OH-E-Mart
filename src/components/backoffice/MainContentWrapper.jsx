"use client"
import { useSidebarContext } from "@/context/backofficeContext/SidebarContext";

export default function MainContentWrapper({ children }) {
  const { isMobile, sidebarCollapsed } = useSidebarContext();
  return (
    <div
      className={`flex-1 overflow-auto bg-gray-100 dark:bg-custom-gray-800 dark:text-white mt-16 ${
        isMobile ? "w-full" : sidebarCollapsed ? "ml-16" : "ml-60"
      }`}
      style={{ height: "calc(100vh - 4rem)", overflowY: "auto" }} // Adjust height for fixed layout
    >
      {children}
    </div>
  );
}