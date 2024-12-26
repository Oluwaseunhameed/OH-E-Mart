"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import ProfileHeader from "@/components/frontend/ProfileHeader";
import SidebarFilter from "@/components/frontend/SidebarFilter";
import TopBarFilter from "@/components/frontend/TopBarFilter";
import ProductCard from "@/components/frontend/ProductCard";
import Pagination from "@/components/frontend/Pagination";

const itemsPerPage = 10;

export default function CategoryClient({ category = {} }) {
  const [sortOption, setSortOption] = useState("nameAsc");
  const [viewMode, setViewMode] = useState("grid");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // const handleFilteredProducts = useCallback(
  //   (products) => {
  //     setFilteredProducts(products);
  //     setCurrentPage(1);
  //   },
  //   [] // Add necessary dependencies if any.
  // );

  const handleFilteredProducts = useCallback(filteredProducts => {
    setFilteredProducts(filteredProducts);
  }, []);

  // console.log("SHOW CATEGORY HERE +++++++++++++++ ", category)

  // Filter and map products when category changes
  const transformedArray = useMemo(() => {
  return (category.products || [])
    .filter(item => item.product?.productTitle) // Filter out products with no name
    .map(item => ({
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
      categories: item.product?.categories || [],
      reviews: item.product?.reviews || [],
      orderItems: item.product?.orderItems || []
    }));
}, [category.products]);

  // console.log("SHOW TRANSFORMED ARRAY >>>>>>>>>> ", transformedArray)

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginatedData = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    setFilteredProducts(transformedArray);
  }, [category]);

  return (
    <>
      <ProfileHeader
        title={category?.title}
        subtitle={`( ${category?.description} )`}
        bannerImage={category?.imageUrl}
        level="Level : 5 out of 10"
        products={`${transformedArray.length} Products`}
        className="h-[200px]"
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-4 dark:bg-custom-gray-800">
        <div className="md:col-span-3 lg:col-span-3 p-4 rounded-lg">
          {/* Pass products directly, not the transformedArray function */}
          <SidebarFilter
            products={transformedArray}
            onFilteredProducts={handleFilteredProducts}
          />

        </div>

        <div className="md:col-span-9 lg:col-span-9">
          <div className="bg-blue-100 dark:bg-custom-gray-600 py-4 px-2 mr-4 mt-4 rounded-lg dark:text-blue-100">
            <TopBarFilter onSortChange={setSortOption} onViewModeChange={setViewMode} />
          </div>

          <div className="py-4 px-4 md:px-0 md:pr-4 rounded-lg">
            <ProductCard products={paginatedData} sortOption={sortOption} viewMode={viewMode} />
          </div>

          <div className="px-4 md:px-0 md:pr-4">
            <Pagination className="border-t dark:border-none pt-8" twoColumn={true} totalPages={totalPages} currentPage={currentPage} onPageChange={handlePageChange} />
          </div>
        </div>
      </div>
    </>
  );
}
