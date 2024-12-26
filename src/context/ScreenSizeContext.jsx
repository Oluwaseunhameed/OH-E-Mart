"use client"
// contexts/ScreenSizeContext.js
import React, { createContext, useState, useEffect, useContext } from "react";

// Create the context
const ScreenSizeContext = createContext();

// Provider Component
export const ScreenSizeProvider = ({ children }) => {
  const [screenWidth, setScreenWidth] = useState(null);

  // Helper booleans for specific breakpoints
  const isSmallScreen = screenWidth <= 768; // For screens ≤ 768px
  const isMediumScreen = screenWidth > 768 && screenWidth <= 1060; // Between 769px and 1060px
  const isLargeScreen = screenWidth > 1060; // For screens > 1060px

  // Update screen width on resize
  useEffect(() => {
    const updateScreenWidth = () => setScreenWidth(window.innerWidth);

    // Set initial screen width
    updateScreenWidth();

    // Add event listener
    window.addEventListener("resize", updateScreenWidth);

    // Cleanup listener on component unmount
    return () => window.removeEventListener("resize", updateScreenWidth);
  }, []);

  return (
    <ScreenSizeContext.Provider
      value={{ screenWidth, isSmallScreen, isMediumScreen, isLargeScreen }}
    >
      {children}
    </ScreenSizeContext.Provider>
  );
};

// Custom hook for consuming the context
export const useScreenSize = () => {
  const context = useContext(ScreenSizeContext);
  if (!context) {
    throw new Error("useScreenSize must be used within a ScreenSizeProvider");
  }
  return context;
};
