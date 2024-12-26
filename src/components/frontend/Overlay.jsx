"use client";

export default function Overlay({ isSidebarOpen, toggleSidebar }) {
  if (!isSidebarOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
      onClick={toggleSidebar}
      aria-hidden="true"
    />
  );
}
