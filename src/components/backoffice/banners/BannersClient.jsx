"use client";
import { FaUpload, FaPlus, FaEdit, FaTrashAlt } from "react-icons/fa";
import Link from "next/link";
import { useState } from "react";
import ActionButton from "@/components/backoffice/ActionButton";
import Heading3 from "@/components/backoffice/Heading3";
import CustomDataTable from "@/components/backoffice/CustomDataTable";
import Image from "next/image";
import ConfirmationModal from "@/components/backoffice/ConfirmationModal";
import toast from "react-hot-toast";
import { deleteData } from "@/lib/deleteData";

export default function BannersClient({ banners: initialBanners = [] }) {
  const [banners, setBanners] = useState(initialBanners);
  const [selectedRow, setSelectedRow] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const headers = banners.length
    ? Object.keys(banners[0]).map((key) => key.toUpperCase())
    : [];
  const keys = banners.length ? Object.keys(banners[0]) : [];

  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();
    setSearchTerm(searchValue);

    const filteredBanners = initialBanners.filter((banner) =>
      keys.some((key) => {
        const value = banner[key];
        return typeof value === "string"
          ? value.toLowerCase().includes(searchValue)
          : value?.toString().toLowerCase().includes(searchValue);
      })
    );
    setBanners(filteredBanners);
  };

  const handleExport = () => {
    const csvHeaders = headers.join(",");
    const csvRows = banners.map((banner) =>
      keys
        .map((key) => `"${banner[key] || ""}"`)
        .join(",")
    );
    const csvContent = [csvHeaders, ...csvRows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "banners_table.csv");
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleDeleteClick = (row) => setSelectedRow(row);

  const handleConfirmDelete = async () => {
    if (selectedRow) {
      setLoading(true);
      try {
        const result = await deleteData(`banners/${selectedRow.id}`);
        if (result?.message === "Banner deleted successfully") {
          toast.success(result.message);
          setBanners((prev) => prev.filter((banner) => banner.id !== selectedRow.id));
        }
      } catch (error) {
        toast.error("Failed to delete banner. Please try again.");
      } finally {
        setLoading(false);
        setSelectedRow(null);
      }
    }
  };

  return (
    <div>
      {/* Search and Action Section */}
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
            color="bg-gray-500 text-white"
            className="flex-grow-0 flex-shrink-0 w-auto px-4 py-2 flex items-center justify-center"
            onClick={() => {
              setSearchTerm("");
              setBanners(initialBanners);
            }}
          />
          <ActionButton
            label="Export"
            icon={FaUpload}
            color="bg-gray-200"
            onClick={handleExport}
            className="flex-grow-0 flex-shrink-0 w-auto px-4 py-2 border dark:border dark:bg-custom-gray-800 text-gray-500 dark:text-white"
          />
          <Link href="/dashboard/banners/new">
            <ActionButton
              label="Add Banner"
              icon={FaPlus}
              color="bg-blue-500 text-white"
              className="flex-grow-0 flex-shrink-0 w-auto px-4 py-2"
            />
          </Link>
        </div>
      </div>

      {/* Banner Table Section */}
      <div className="px-6">
        <Heading3 title="Banners" />
        <CustomDataTable
          headers={headers}
          data={banners}
          keys={keys}
          itemsPerPage={8}
          renderRow={(row) => [
            row.id,
            row.urlName,
            row.url,
            row.imageDescription,
            <div
              key={`image-${row.id}`}
              className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-gray-200 dark:bg-gray-700"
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
            row.isPublished ? "Yes" : "No",
            row.createdAt,
            row.updatedAt,
            <div key={`actions-${row.id}`} className="flex space-x-3">
              <Link href={`banners/update/${row.id}`}>
                <FaEdit className="text-lg text-blue-600" />
              </Link>
              <button
                className="text-red-600"
                onClick={() => handleDeleteClick(row)}
              >
                <FaTrashAlt className="text-lg" />
              </button>
            </div>,
          ]}
        />

        {/* Delete Confirmation Modal */}
        <ConfirmationModal
          isOpen={!!selectedRow}
          onClose={() => setSelectedRow(null)}
          onConfirm={handleConfirmDelete}
          message={
            <>
              Are you sure you want to delete this record:
              <span className="font-bold text-red-500"> {selectedRow?.urlName || "unknown"}</span>?
            </>
          }
          loading={loading}
        />
      </div>
    </div>
  );
}
