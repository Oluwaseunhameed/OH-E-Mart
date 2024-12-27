"use client"
import { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa'; // Importing the scroll-up icon from React Icons

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  // Listen to scroll events to toggle button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) { // Show button after scrolling down 300px
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when the component is unmounted
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Function to smoothly scroll to the top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    isVisible && (
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        aria-label="Scroll to top"
      >
        <FaArrowUp className="text-2xl" />
      </button>
    )
  );
}
