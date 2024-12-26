"use client";

import { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import Pagination from "@/components/frontend/Pagination";
import CategoryCard from "@/components/frontend/CategoryCard";

export default function FilteredCard({ vendors, itemsPerPage }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("latest"); // Default sort option
  const [currentPage, setCurrentPage] = useState(1); // Track current page
  const [filteredVendors, setFilteredVendors] = useState([]); // Store filtered vendors
  const totalPages = Math.ceil(filteredVendors.length / itemsPerPage);

  useEffect(() => {
    // Filter vendors based on the search query
    let filtered = vendors.filter((vendor) =>
      vendor.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Sort vendors based on the selected sort option
    if (sortOption === "latest") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortOption === "oldest") {
      filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortOption === "popular") {
      filtered.sort((a, b) => b.sales - a.sales); // Assuming 'sales' is a property
    }

    setFilteredVendors(filtered); // Update the filtered vendors list
    setCurrentPage(1); // Reset to the first page after filtering/sorting
  }, [searchQuery, sortOption, vendors]);

  // Calculate vendors to display for the current page
  const currentVendors = filteredVendors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      <div className="dosis flex flex-col sm:flex-row items-center justify-between gap-4 p-4 pt-20 pb-12 dark:text-blue-100 dark:bg-custom-gray-800">
        {/* Left Section: Results Info */}
        <div className="flex items-center justify-center border text-lg font-medium text-gray-800 dark:text-blue-100 px-4 py-2 rounded-full">
          Showing {currentVendors.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
          {Math.min(currentPage * itemsPerPage, filteredVendors.length)} of{" "}
          {filteredVendors.length} results
        </div>

        {/* Right Section: Search and Sort */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Search Input */}
          <div className="flex items-center border pl-4 pr-2 py-2 rounded-full shadow-sm gap-4 dark:text-blue-100">
            <input
              type="text"
              placeholder="Search vendors by name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent dark:text-blue-100 outline-none text-lg text-gray-600 flex-grow"
            />
            <button className="bg-blue-500 text-white rounded-full p-2">
              <FiSearch size={18} />
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center py-2 rounded-full text-lg font-medium text-gray-800 dark:text-blue-100">
            <span>Sort by:</span>
            <select
              className="bg-transparent outline-none ml-2 text-gray-800 dark:text-blue-100 border rounded-full p-2"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="popular">Popular</option>
            </select>
          </div>
        </div>
      </div>

      {/* Render CategoryCards with current vendors */}
      <CategoryCard vendors={currentVendors} />

      {/* Pagination Component */}
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </>
  );
}
