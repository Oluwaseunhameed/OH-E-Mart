"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeSwitcherBtn({className = ""}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [isClient, setIsClient] = useState(false);

  // Ensure the component renders only after mounting on the client
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null; // Prevent SSR/CSR mismatch

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      className={`p-2 rounded transition-colors ${className ? className : ""}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
    >
      {resolvedTheme === "light" ? (
        <i className="fas fa-moon text-xl" aria-hidden="true"></i>
      ) : (
        <i className="fas fa-sun text-xl" aria-hidden="true"></i>
      )}
    </button>
  );
}
