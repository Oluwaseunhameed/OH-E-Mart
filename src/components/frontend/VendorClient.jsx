"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import ProfileHeader from "@/components/frontend/ProfileHeader";
import SidebarFilter from "@/components/frontend/SidebarFilter";
import TopBarFilter from "@/components/frontend/TopBarFilter";
import ProductCard from "@/components/frontend/ProductCard";
import Pagination from "@/components/frontend/Pagination";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { convertIsoDateToNormal } from "@/lib/utils";

const itemsPerPage = 20;

export default function VendorClient({ vendor = {} }) {
  const [sortOption, setSortOption] = useState("nameAsc");
  const [viewMode, setViewMode] = useState("grid");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Memoize the transformed data
  const transformedArray = useMemo(() => {
    return (vendor.products || []).map((item) => ({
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
      orderItems: item.product?.orderItems || [],
    }));
  }, [vendor.products]);

  // Callback for handling filtered products
  const handleFilteredProducts = useCallback((products) => {
    setFilteredProducts(products);
    setCurrentPage(1); // Reset to the first page when filters are applied
  }, []);

  // Memoize paginated data to avoid recalculation
  const paginatedData = useMemo(() => {
    return filteredProducts.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [filteredProducts, currentPage]);

  // Callback for page changes
  const handlePageChange = useCallback((page) => {
    if (page >= 1 && page <= Math.ceil(filteredProducts.length / itemsPerPage)) {
      setCurrentPage(page);
    }
  }, [filteredProducts]);

  // Sync filtered products with transformedArray on vendor change
  useEffect(() => {
    setFilteredProducts(transformedArray);
  }, [transformedArray]);

  return (
    <>
      <ProfileHeader
        title={vendor?.name}
        subtitle={`( ${vendor?.subtitle || "E-commerce"} )`}
        bannerImage={vendor?.profileCoverUrl}
        profileImage={vendor?.logoImageUrl}
        aboutTitle="ABOUT MY BUSINESS"
        aboutDescription={vendor?.businessDescription || "This is a description about my business."}
        level="Level : 5 out of 10"
        products={`${vendor?.products?.length || 0} Products`}
        sellerSince={convertIsoDateToNormal(vendor?.createdAt)}
        socialLinks={[
          { href: `${vendor?.facebookUrl}`, icon: FaFacebookF, label: "Facebook" },
          { href: `${vendor?.twitterUrl}`, icon: FaTwitter, label: "Twitter" },
          { href: `${vendor?.pinterestUrl}`, icon: FaInstagram, label: "Pinterest" },
          { href: `${vendor?.linkedinUrl}`, icon: FaLinkedinIn, label: "LinkedIn" },
        ]}
        className="h-[200px]"
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-4 dark:bg-custom-gray-800">
        <div className="md:col-span-3 lg:col-span-3 p-4 rounded-lg">
          <SidebarFilter
            products={transformedArray}
            onFilteredProducts={handleFilteredProducts}
          />
        </div>

        <div className="md:col-span-9 lg:col-span-9">
          <div className="bg-blue-100 dark:bg-custom-gray-600 py-4 px-2 mr-4 rounded-lg dark:text-blue-100">
            <TopBarFilter onSortChange={setSortOption} onViewModeChange={setViewMode} />
          </div>

          <div className="py-4 px-4 md:px-0 md:pr-4 rounded-lg">
            <ProductCard
              products={paginatedData}
              sortOption={sortOption}
              viewMode={viewMode}
            />
          </div>

          <div className="px-4 md:px-0 md:pr-4">
            <Pagination
              className="border-t dark:border-none pt-8"
              twoColumn={true}
              totalPages={Math.ceil(filteredProducts.length / itemsPerPage)}
              currentPage={currentPage}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </>
  );
}
