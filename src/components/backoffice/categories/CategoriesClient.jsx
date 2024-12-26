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
import { filterObjectProperties } from "@/lib/utils";
import { deleteData } from "@/lib/deleteData";

export default function CategoriesClient({ categories: initialCategories = [] }) {
  const [categories, setCategories] = useState(initialCategories);
  const [selectedRow, setSelectedRow] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  // Extract headers dynamically from categories
  const keys = ["id", "title", "slug", "description", "imageUrl", "isPublished", "createdAt"];
  const extractedCategoryProperties = filterObjectProperties(categories, keys);
  const headers = extractedCategoryProperties.length
    ? Object.keys(extractedCategoryProperties[0]).map((key) => key.toUpperCase())
    : [];

  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();
    setSearchTerm(searchValue);

    const filteredCategories = initialCategories.filter((category) =>
      keys.some((key) => {
        const value = category[key];
        return typeof value === "string"
          ? value.toLowerCase().includes(searchValue)
          : value?.toString().toLowerCase().includes(searchValue);
      })
    );
    setCategories(filteredCategories);
  };

  const handleExport = () => {
    const csvHeaders = headers.join(",");
    const csvRows = categories.map((category) =>
      keys.map((key) => `"${category[key] || ""}"`).join(",")
    );
    const csvContent = [csvHeaders, ...csvRows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "categories_table.csv");
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleDeleteClick = (row) => setSelectedRow(row);

  const handleConfirmDelete = async () => {
    if (selectedRow) {
      setLoading(true);
      try {
        const result = await deleteData(`categories/${selectedRow.id}`);
        if (result?.message === "Category deleted successfully.") {
          toast.success(result.message);
          setCategories((prev) => prev.filter((category) => category.id !== selectedRow.id));
        }
      } catch (error) {
        toast.error("Failed to delete category. Please try again.");
      } finally {
        setLoading(false);
        setSelectedRow(null);
      }
    }
  };

  return (
    <>
      <div className="bg-gray-100 dark:bg-custom-gray-800 dark:text-white p-6 py-0">
        <div className="flex flex-wrap items-center gap-4 mt-8 p-8 bg-white dark:bg-custom-gray-600 shadow-lg rounded-lg">
          <input
            type="text"
            placeholder="Filter table data"
            onChange={handleSearchChange}
            className="flex-grow p-2 rounded-md bg-gray-100 dark:bg-custom-gray-800 text-gray-500 dark:text-white placeholder-gray-400 focus:outline-none"
          />
          <ActionButton
            label="Reset"
            color="bg-gray-500 text-white"
            className="w-auto px-4 py-2"
            onClick={() => {
              setSearchTerm("");
              setCategories(initialCategories);
            }}
          />
          <ActionButton
            label="Export"
            icon={FaUpload}
            color="bg-gray-200 dark:text-white"
            className="w-auto px-4 py-2 border dark:border dark:bg-custom-gray-800 text-gray-500"
            onClick={handleExport}
          />
          <Link href="/dashboard/categories/new">
            <ActionButton
              label="Add Category"
              icon={FaPlus}
              color="bg-blue-500 text-white"
              className="w-auto px-4 py-2"
            />
          </Link>
        </div>
      </div>
      <div className="px-6">
        <Heading3 title="Categories" />
        <CustomDataTable
          headers={headers}
          data={categories}
          keys={keys}
          itemsPerPage={8}
          renderRow={(row) => [
            row.id,
            row.title,
            row.slug,
            <div
              key={`image-${row.id}`}
              className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-gray-200 dark:bg-gray-700"
            >
              <Image
                src={row.imageUrl}
                alt={row.title || "Thumbnail"}
                width={48}
                height={48}
                unoptimized={true}
                className="object-cover"
              />
            </div>,
            row.description,
            row.isPublished ? "Yes" : "No",
            row.createdAt,
            <div key={`actions-${row.id}`} className="flex space-x-3">
              <Link href={`categories/update/${row.id}`} key={`edit-${row.id}`}>
                <FaEdit className="text-blue-600 text-lg" />
              </Link>
              <button
                key={`delete-${row.id}`}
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
              Are you sure you want to delete this record:{" "}
              <span className="font-bold text-red-500">
                {selectedRow?.title || "unknown"}
              </span>
              ?
            </>
          }
          loading={loading}
        />
      </div>
    </>
  );
}
