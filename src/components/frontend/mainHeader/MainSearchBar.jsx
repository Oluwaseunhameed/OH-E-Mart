"use client"
import { useState, useEffect, useRef, useMemo } from "react";
import { FaSearch } from "react-icons/fa";
import debounce from "lodash.debounce";
import Image from "next/image";
import Link from "next/link"; // Import Link from Next.js

export default function MainSearchBar({ categoriesData = [] }) {
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const categoryDropdownRef = useRef(null);
  const categoryDropdownMenuRef = useRef(null);
  const searchDropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Toggle category dropdown
  const toggleCategoryDropdown = () => {
    setIsCategoryDropdownOpen((prevState) => !prevState);
  };

  // Handle category selection
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setIsCategoryDropdownOpen(false); // Close dropdown after selection
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        categoryDropdownRef.current && 
        !categoryDropdownRef.current.contains(event.target) &&
        categoryDropdownMenuRef.current && 
        !categoryDropdownMenuRef.current.contains(event.target)
      ) {
        setIsCategoryDropdownOpen(false);
      }

      // Close search result dropdown if clicked outside of the search dropdown or search input
      if (
        (searchDropdownRef.current && !searchDropdownRef.current.contains(event.target)) &&
        (searchInputRef.current && !searchInputRef.current.contains(event.target))
      ) {
        setSearchQuery(""); // Optionally reset the search query to close the results
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Memoize the debounced fetchProducts function
  const fetchProducts = useMemo(
    () =>
      debounce(async (query, category) => {
        if (query.length >= 3) {
          setIsLoading(true);
          try {
            const categoryIdParam = category ? `&categoryId=${category.id}` : "";
            const response = await fetch(
              `/api/search-products?searchQuery=${query}${categoryIdParam}`
            );
            const data = await response.json();
            setProducts(data.products || []); // Update state with fetched products
          } catch (error) {
            console.error("Error fetching products:", error);
          } finally {
            setIsLoading(false);
          }
        }
      }, 300),
    [] // Empty dependency array ensures that the debounced function is only created once
  );

  useEffect(() => {
    if (searchQuery.length >= 3) {
      fetchProducts(searchQuery, selectedCategory);
    } else {
      setProducts([]); // Clear results when query length is less than 3
    }
  }, [searchQuery, selectedCategory, fetchProducts]);

  return (
    <div className="plus_jakarta_sans search-div flex flex-grow w-full mx-2 relative">
      <div className="flex border border-gray-500 rounded-full w-full items-center overflow-hidden md:py-1">
        {/* Category Dropdown Toggle */}
        <div
          ref={categoryDropdownRef}
          className="flex items-center py-2 px-4 bg-blue-100 dark:bg-custom-gray-800 border-r border-gray-500 cursor-pointer"
          onClick={toggleCategoryDropdown}
        >
          <span className="text-gray-800 dark:text-blue-100 text-md">
            {selectedCategory ? selectedCategory.title : "Categories"}
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 ml-1 text-gray-500 dark:text-blue-100"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        {/* Category Dropdown Menu */}
        {isCategoryDropdownOpen && (
          <div
            ref={categoryDropdownMenuRef}
            className="absolute z-[400] left-0 top-12 bg-white dark:bg-custom-gray-800 shadow-lg rounded-lg w-full max-h-60 overflow-y-auto"
          >
            <ul>
              {categoriesData.map((category) => {
                return (
                  <li
                    key={category.id}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-custom-gray-700"
                    onClick={() => handleCategorySelect(category)}
                  >
                    {category.title}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Search Input */}
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search for a product or brand"
          className="flex-grow px-4 py-2 focus:outline-none bg-blue-100 dark:bg-custom-gray-800 text-sm md:text-md text-gray-700 dark:text-blue-100 placeholder-gray-700 dark:placeholder-blue-100"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {/* Search Button */}
        <button className="bg-blue-600 dark:bg-blue-900 p-2 flex items-center justify-center rounded-full w-8 h-8 sm:w-10 sm:h-10 mr-2">
          <FaSearch className="text-white dark:text-blue-100" />
        </button>
      </div>

      {/* Search Results Dropdown */}
      {searchQuery.length >= 3 && (
        <div
          ref={searchDropdownRef}
          className="absolute left-0 top-12 w-full bg-white dark:bg-custom-gray-800 shadow-lg rounded-lg max-h-64 overflow-y-auto z-[400]"
        >
          {isLoading ? (
            <div className="p-4 text-center text-gray-500 dark:text-blue-100">
              Searching...
            </div>
          ) : products.length > 0 ? (
            <ul>
              {products.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center px-4 py-2 hover:bg-gray-100 dark:hover:bg-custom-gray-700 cursor-pointer"
                >
                  <Link href={`/products/${product.slug}`} className="flex items-center"> {/* Link to product page */}
                    {/* <a className="flex items-center"> */}
                      <Image
                        src={product.imageUrls[0]} // Ensure this is a valid URL
                        alt={product.productTitle} // Accessible alt text
                        width={40} // Corresponds to w-10 in Tailwind (10 * 4 = 40px)
                        height={40} // Corresponds to h-10 in Tailwind
                        unoptimized={true}
                        className="rounded mr-4" // Additional styling
                      />
                      <span className="text-gray-800 dark:text-blue-100">
                        {product.productTitle}
                      </span>
                    {/* </a> */}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-center text-gray-500 dark:text-blue-100">
              No results found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
