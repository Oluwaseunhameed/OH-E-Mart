"use client";
import { FaUpload, FaPlus, FaEdit, FaTrashAlt } from "react-icons/fa";
import Link from "next/link";
import { useState } from "react";

import ActionButton from "@/components/backoffice/ActionButton";
import Heading3 from "@/components/backoffice/Heading3";
import CustomDataTable from "@/components/backoffice/CustomDataTable";
import ConfirmationModal from "@/components/backoffice/ConfirmationModal";
import toast from "react-hot-toast";
import { deleteData } from "@/lib/deleteData";

export default function CouponsClient({ coupons: initialCoupons = [] }) {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [selectedRow, setSelectedRow] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  // Extract headers and keys
  const headers = initialCoupons.length > 0 ? Object.keys(initialCoupons[0]).map((key) => key.toUpperCase()) : [];
  const keys = initialCoupons.length > 0 ? Object.keys(initialCoupons[0]) : [];

  const handleDeleteClick = (row) => {
    setSelectedRow(row);
  };

  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();
    setSearchTerm(searchValue);

    const filteredCoupons = initialCoupons.filter((coupon) =>
      keys.some((key) => {
        const value = coupon[key];
        return typeof value === "string"
          ? value.toLowerCase().includes(searchValue)
          : value?.toString().toLowerCase().includes(searchValue);
      })
    );
    setCoupons(filteredCoupons);
  };

  const handleExport = () => {
    const csvHeaders = headers.join(",");
    const csvRows = coupons.map((coupon) =>
      keys
        .map((key) => `"${coupon[key] || ""}"`) // Escape values with quotes
        .join(",")
    );
    const csvContent = [csvHeaders, ...csvRows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "coupons_table.csv");
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleConfirmDelete = async () => {
    if (selectedRow) {
      setLoading(true);
      try {
        const result = await deleteData(`coupons/${selectedRow.id}`);
        if (result?.message === "Coupon deleted successfully") {
          toast.success(result.message);
          setCoupons((prev) => prev.filter((coupon) => coupon.id !== selectedRow.id));
        }
      } catch (error) {
        console.error("Error deleting coupon:", error.message);
        toast.error("Failed to delete coupon. Please try again.");
      } finally {
        setLoading(false);
        setSelectedRow(null);
      }
    }
  };

  return (
    <>
      <div className="bg-gray-100 dark:bg-custom-gray-800 dark:text-white p-6 py-0">
        {/* Search and Filter Section */}
        <div className="flex flex-wrap items-center gap-4 mt-8 p-8 bg-white dark:bg-custom-gray-600 shadow-lg rounded-lg">
          <input
            type="text"
            placeholder="Filter table data"
            onChange={handleSearchChange}
            value={searchTerm}
            className="flex-grow p-2 rounded-md bg-gray-100 dark:bg-custom-gray-800 text-gray-500 dark:text-white placeholder-gray-400 focus:outline-none"
          />
          <ActionButton
            label="Reset"
            color="bg-gray-500 text-white"
            className="flex-grow-0 flex-shrink-0 w-auto px-4 py-2"
            onClick={() => {
              setSearchTerm("");
              setCoupons(initialCoupons);
            }}
          />
          <ActionButton
            label="Export"
            icon={FaUpload}
            color="bg-gray-200"
            className="flex-grow-0 flex-shrink-0 w-auto px-4 py-2 border dark:border dark:bg-custom-gray-800 text-gray-500 dark:text-white"
            onClick={handleExport}
          />
          <Link href="/dashboard/coupons/new">
            <ActionButton
              label="Add Coupon"
              icon={FaPlus}
              color="bg-blue-500 text-white"
              className="flex-grow-0 flex-shrink-0 w-auto px-4 py-2"
            />
          </Link>
        </div>
      </div>
      <div className="px-6">
        <Heading3 title="Coupons" />
        <CustomDataTable
          headers={headers}
          data={coupons}
          keys={keys}
          itemsPerPage={8}
          renderRow={(row) => [
            row.id,
            row.title,
            row.couponCode,
            row.expiryDate,
            row.discountAmount,
            row.discountType,
            row.isPublished ? "Yes" : "No",
            row.createdAt,
            row.updatedAt,
            <div key={`actions-${row.id}`} className="flex space-x-3">
              <Link key={`edit-${row.id}`} href={`coupons/update/${row.id}`}>
                <FaEdit className="text-lg text-blue-600" />
              </Link>
              <button key={`delete-${row.id}`} className="text-red-600" onClick={() => handleDeleteClick(row)}>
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
              Are you sure you want to delete this record:
              <span className="font-bold text-red-500"> {selectedRow?.title || "unknown"}?</span>
            </>
          }
          loading={loading}
        />
      </div>
    </>
  );
}
