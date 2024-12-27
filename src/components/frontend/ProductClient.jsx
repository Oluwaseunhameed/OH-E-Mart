"use client";
import { useState, useEffect, useMemo, useCallback } from "react";
import SidebarFilter from "@/components/frontend/SidebarFilter";
import TopBarFilter from "@/components/frontend/TopBarFilter";
import ProductCard from "@/components/frontend/ProductCard";
import Pagination from "@/components/frontend/Pagination";
import { getAverageRating, getStarDisplay } from "@/lib/utils";

const itemsPerPage = 20;

export default function ProductClient({ products = [] }) {
  const [sortOption, setSortOption] = useState("nameAsc");
  const [viewMode, setViewMode] = useState("grid");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Memoize the transformed array to prevent unnecessary recalculations
  const transformedArray = useMemo(() => {
    return (products.products || [])
      .filter(item => item?.productTitle) // Filter out products with no name
      .map(item => {
        const averageRating = getAverageRating(item?.reviews);
        const starDisplay = getStarDisplay(averageRating);
        return {
          id: item.id, // Assuming productId is directly in item
          slug: item?.slug, // Safely access slug if product exists
          name: item?.productTitle,
          productSku: item?.productSku,
          productBarcode: item?.productBarcode,
          images: item?.imageUrls || [],
          productShortDesc: item?.productShortDesc,
          originalPrice: item?.productPriceBfDisc,
          price: item?.productSalePriceDisc,
          rating: starDisplay,
          totalReviews: item?.reviews?.length || undefined,
          productDescription: item?.productDescription,
          colorSize: item?.colorSize,
          productTags: item?.productTags || [],
          isPublished: item?.isPublished,
          stockQuantity: item?.stockQuantity,
          stockStatus: item?.stockStatus,
          createdAt: item?.createdAt,
          updatedAt: item?.updatedAt,
          categories: item?.categories || [],
          reviews: item?.reviews || [],
          orderItems: item?.orderItems || []
        };
      });
  }, [products.products]);

  // Memoize the totalPages to prevent recalculating on each render
  const totalPages = useMemo(() => {
    return Math.ceil(filteredProducts.length / itemsPerPage);
  }, [filteredProducts]);

  // Slice the data based on the current page
  const paginatedData = useMemo(() => {
    return filteredProducts.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [filteredProducts, currentPage]);

  // Memoize the filtered products handler to prevent re-creating it on every render
  const handleFilteredProducts = useCallback((products) => {
    setFilteredProducts(products);
  }, []);

  // Memoize the page change handler to prevent re-creating it on every render
  const handlePageChange = useCallback((page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  }, [totalPages]);

  // Update filtered products whenever transformedArray changes
  useEffect(() => {
    setFilteredProducts(transformedArray);
  }, [transformedArray]);

  return (
    <>
      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-4 dark:bg-custom-gray-800">
        {/* Sidebar */}
        <div className="md:col-span-3 lg:col-span-3 p-4 rounded-lg">
          <SidebarFilter
            products={transformedArray}
            onSubmitFilter
            onFilteredProducts={handleFilteredProducts}
            includeContactSection={false}
          />
        </div>

        {/* Right Section */}
        <div className="md:col-span-9 lg:col-span-9">
          {/* TopBarFilter */}
          <div className="bg-blue-100 dark:bg-custom-gray-600 py-4 px-2 mt-4 rounded-lg dark:text-blue-100">
            <TopBarFilter onSortChange={setSortOption} onViewModeChange={setViewMode} />
          </div>

          {/* Product Cards */}
          <div className="py-4 px-4 md:px-0 md:pr-4 rounded-lg">
            <ProductCard products={paginatedData} sortOption={sortOption} viewMode={viewMode} />
          </div>

          {/* Pagination */}
          <div className="px-4 md:px-0 md:pr-4">
            <Pagination
              className="border-t dark:border-none pt-8"
              twoColumn={true}
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </>
  );
}
