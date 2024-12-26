"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import SidebarFilter from "@/components/frontend/SidebarFilter";
import TopBarFilter from "@/components/frontend/TopBarFilter";
import ProductCard from "@/components/frontend/ProductCard";
import Pagination from "@/components/frontend/Pagination";

const itemsPerPage = 10;

export default function MarketClient({ market = {} }) {
  const [sortOption, setSortOption] = useState("nameAsc");
  const [viewMode, setViewMode] = useState("grid");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Memoize the transformed array to avoid recreating it on every render
  const transformedArray = useMemo(() => {
    return (market.ProductMarket || [])
      .filter((item) => item.product?.productTitle) // Filter out items without a product title
      .map((item) => ({
        id: item.productId,
        slug: item.product?.slug,
        name: item.product?.productTitle,
        productSku: item.product?.productSku,
        productBarcode: item.product?.productBarcode,
        images: item.product?.imageUrls || [],
        productShortDesc: item.product?.productShortDesc,
        originalPrice: item.product?.productPriceBfDisc,
        price: item.product?.productSalePriceDisc,
        productDescription: item.product?.productDescription,
        colorSize: item.product?.colorSize,
        productTags: item.product?.productTags || [],
        isPublished: item.product?.isPublished,
        stockQuantity: item.product?.stockQuantity,
        stockStatus: item.product?.stockStatus,
        createdAt: item.product?.createdAt,
        updatedAt: item.product?.updatedAt,
        categories: item.product?.categories || [], // Attach categories from market
        reviews: item.product?.reviews || [],
        orderItems: item.product?.orderItems || [],
      }));
  }, [market.ProductMarket, market.categories]);

  // Memoize the filtered products callback
  const handleFilteredProducts = useCallback((filteredProducts) => {
    setFilteredProducts(filteredProducts);
    setCurrentPage(1); // Reset to first page when filtered products change
  }, []);

  // Calculate total pages
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Paginate data
  const paginatedData = useMemo(
    () =>
      filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      ),
    [filteredProducts, currentPage]
  );

  // Handle page change
  const handlePageChange = useCallback((page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  }, [totalPages]);

  // Initialize filtered products when transformedArray changes
  useEffect(() => {
    setFilteredProducts(transformedArray);
  }, [transformedArray]);

  return (
    <div className="relative min-h-screen bg-white dark:bg-custom-gray-800 flex flex-col items-center justify-center">
      {/* Sticky Section */}
      <div
        className="relative w-full sticky top-10 bg-white dark:bg-custom-gray-600 shadow-md dark:shadow-blue-900 z-[200] p-6"
        style={{
          backgroundImage: `url(${market?.marketLogoUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-blue-900 bg-opacity-70"></div>

        {/* <div className="dosis absolute top-2 left-0 flex w-full items-center justify-between py-4">
          <Heading title="Market" className="px-4 md:text-sm" textColor="text-white" />
          <Breadcrumbs px="px-4" className="mt-0" textColor="text-white" />
        </div> */}

        {/* Content */}
        <div className="relative text-center">
          <Image
            src={market?.marketLogoUrl}
            alt={market?.title}
            width={120}
            height={120}
            unoptimized={true}
            className="mx-auto w-24 h-24 rounded-full border-4 border-blue-100 dark:border-blue-900 shadow-md dark:shadow-blue-900 object-cover"
          />
          <h1 className="text-2xl font-bold text-white mt-4">{market.title}</h1>
          <p className="text-blue-50 mt-2 text-sm sm:text-base">{market?.description}</p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 px-4 py-8 dark:bg-custom-gray-800">
        {/* Sidebar */}
        <div className="md:col-span-3 lg:col-span-3 rounded-lg">
          <SidebarFilter
            products={transformedArray}
            onFilteredProducts={handleFilteredProducts}
          />
        </div>

        {/* Right Section */}
        <div className="md:col-span-9 lg:col-span-9">
          <div className="bg-blue-100 dark:bg-custom-gray-600 py-4 px-2 rounded-lg dark:text-blue-100">
            <TopBarFilter onSortChange={setSortOption} onViewModeChange={setViewMode} />
          </div>

          <div className="py-4 px-4 md:px-0 md:pr-4 rounded-lg">
            <ProductCard products={paginatedData} sortOption={sortOption} viewMode={viewMode} />
          </div>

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
    </div>
  );
}
