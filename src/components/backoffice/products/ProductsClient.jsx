"use client";

import { FaUpload, FaPlus, FaEdit, FaTrashAlt } from "react-icons/fa";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

import ActionButton from "@/components/backoffice/ActionButton";
import Heading3 from "@/components/backoffice/Heading3";
import CustomDataTable from "@/components/backoffice/CustomDataTable";
import ConfirmationModal from "@/components/backoffice/ConfirmationModal";
import { deleteData } from "@/lib/deleteData";
import { filterObjectProperties, formatPrice } from "@/lib/utils";

export default function ProductsClient({ products: initialProducts = [] }) {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [selectedRow, setSelectedRow] = useState(null);
  const [loading, setLoading] = useState(false);

  const keysToInclude = [
    "id",
    "productTitle",
    "productSku",
    "productBarcode",
    "imageUrls",
    "productPriceBfDisc",
    "productSalePriceDisc",
    "stockQuantity",
    "stockStatus",
    "isPublished",
  ];

  const headers =
    products.length > 0
      ? keysToInclude.map((key) => key.replace(/([A-Z])/g, " $1").toUpperCase())
      : [];

  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();
    setSearchTerm(searchValue);

    const filteredProducts = initialProducts.filter((product) =>
      keysToInclude.some((key) =>
        product[key]?.toString().toLowerCase().includes(searchValue)
      )
    );
    setProducts(filteredProducts);
  };

  const handleExport = () => {
    const csvHeaders = headers.join(",");
    const csvRows = products.map((product) =>
      keysToInclude
        .map((key) => `"${product[key] || ""}"`)
        .join(",")
    );
    const csvContent = [csvHeaders, ...csvRows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", "products_table.csv");
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteClick = (row) => {
    setSelectedRow(row);
  };

  const handleConfirmDelete = async () => {
    if (!selectedRow?.id) {
      toast.error("No product selected for deletion.");
      return;
    }

    setLoading(true);
    try {
      const result = await deleteData(`products/${selectedRow.id}`);
      if (result?.message === "Product and all related data deleted successfully.") {
        toast.success(result.message);
        setProducts((prev) => prev.filter((product) => product.id !== selectedRow.id));
        setSelectedRow(null);
      } else {
        toast.error("Failed to delete product. Please try again.");
      }
    } catch (error) {
      toast.error("Error deleting product. Please try again.");
      console.error("Error deleting product:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-gray-100 dark:bg-custom-gray-800 dark:text-white p-6 py-0">
        <div className="flex flex-wrap items-center gap-4 mt-8 p-8 bg-white dark:bg-custom-gray-600 shadow-lg rounded-lg">
          <input
            type="text"
            placeholder="Filter table data"
            value={searchTerm}
            onChange={handleSearchChange}
            className="flex-grow p-2 rounded-md bg-gray-100 dark:bg-custom-gray-800 text-gray-500 dark:text-white placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none"
          />
          <ActionButton
            label="Reset"
            color="bg-gray-500 dark:text-white text-white"
            onClick={() => {
              setSearchTerm("");
              setProducts(initialProducts);
            }}
            className="px-4 py-2"
          />
          <ActionButton
            label="Export"
            icon={FaUpload}
            color="bg-gray-200"
            onClick={handleExport}
            className="px-4 py-2 border dark:border dark:bg-custom-gray-800 text-gray-500 dark:text-white"
          />
          <Link href="/dashboard/products/new">
            <ActionButton label="Add Product" icon={FaPlus} color="bg-blue-500 text-white" className="px-4 py-2" />
          </Link>
        </div>
      </div>

      <div className="px-6">
        <Heading3 title="Products" />
        <CustomDataTable
          headers={headers}
          data={products}
          keys={keysToInclude}
          itemsPerPage={8}
          renderRow={(row) => [
            row.id, // Ensure unique key usage
            row.productTitle,
            row.productSku,
            row.productBarcode,
            formatPrice(row.productPriceBfDisc),
            formatPrice(row.productSalePriceDisc),
            row.stockQuantity,
            row.stockStatus,
            <div
              key={`${row.id}-image`}
              className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-gray-200 dark:bg-gray-700"
            >
              <Image
                src={row.imageUrls[0]}
                alt={row.productTitle || "Thumbnail"}
                width={48}
                height={48}
                unoptimized={true}
                className="object-cover"
              />
            </div>,
            row.isPublished ? "Yes" : "No",
            <div key={`${row.id}-actions`} className="flex space-x-3">
              <button key={`${row.id}-edit`} className="text-blue-600">
                <Link href={`/dashboard/products/update/${row.id}`}>
                  <FaEdit className="text-lg" />
                </Link>
              </button>
              <button
                key={`${row.id}-delete`}
                className="text-red-600"
                onClick={() => handleDeleteClick(row)}
              >
                <FaTrashAlt className="text-lg" />
              </button>
            </div>,
          ]}
        />
        <ConfirmationModal
          isOpen={!!selectedRow}
          onClose={() => setSelectedRow(null)}
          onConfirm={handleConfirmDelete}
          message={
            <>
              Are you sure you want to delete the selected product?
              <br />
              <span className="font-bold text-red-500">
                {selectedRow?.productTitle || "unknown"}
              </span>
            </>
          }
          loading={loading}
        />
      </div>
    </>
  );
}
