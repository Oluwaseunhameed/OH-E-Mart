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
import { filterObjectProperties } from "@/lib/utils";

export default function VendorsProfileClient({ vendors: initialVendors = [] }) {
  const [vendors, setVendors] = useState(initialVendors);
  const [selectedRow, setSelectedRow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const keys = [
    "name",
    "phone",
    "email",
    "physicalAddress",
    "profileCoverUrl",
    "logoImageUrl",
    "contactPerson",
    "contactPersonPhone",
    "facebookUrl",
    "linkedinUrl",
    "twitterUrl",
    "pinterestUrl",
    "isActive",
  ];

  const extractedVendorProperties = filterObjectProperties(vendors, keys);
  const headers = extractedVendorProperties.length
    ? Object.keys(extractedVendorProperties[0]).map((key) => key.toUpperCase())
    : [];

  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();
    setSearchTerm(searchValue);

    const filteredVendors = initialVendors.filter((vendor) =>
      keys.some((key) => {
        const value = vendor[key];
        return value
          ? value.toString().toLowerCase().includes(searchValue)
          : false;
      })
    );
    setVendors(filteredVendors);
  };

  const handleExport = () => {
    const csvHeaders = headers.join(",");
    const csvRows = vendors.map((vendor) =>
      keys
        .map((key) => `"${vendor[key] || ""}"`)
        .join(",")
    );
    const csvContent = [csvHeaders, ...csvRows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "vendors_table.csv");
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleDeleteClick = (row) => setSelectedRow(row);

  const handleConfirmDelete = async () => {
    if (!selectedRow) return;

    setLoading(true);
    try {
      const result = await deleteData(`vendors/${selectedRow.id}`);
      if (result?.message === "Vendor deleted successfully") {
        toast.success(result.message);
        setVendors((prev) => prev.filter((vendor) => vendor.id !== selectedRow.id));
      }
    } catch (error) {
      console.error("Error deleting vendor:", error.message);
      toast.error("Failed to delete vendor. Please try again.");
    } finally {
      setLoading(false);
      setSelectedRow(null);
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
            color="bg-gray-500 text-white"
            onClick={() => {
              setSearchTerm("");
              setVendors(initialVendors);
            }}
            className="w-auto px-4 py-2"
          />
          <ActionButton
            label="Export"
            icon={FaUpload}
            color="bg-gray-200"
            onClick={handleExport}
            className="w-auto px-4 py-2 border dark:border dark:bg-custom-gray-800 text-gray-500 dark:text-white"
          />
          <Link href="/dashboard/vendors/new">
            <ActionButton
              label="Add Vendors"
              icon={FaPlus}
              color="bg-blue-500 text-white"
              className="w-auto px-4 py-2"
            />
          </Link>
        </div>
      </div>
      <div className="px-6">
        <Heading3 title="Vendors" />
        <CustomDataTable
          headers={headers}
          data={vendors}
          keys={keys}
          itemsPerPage={8}
          renderRow={(row) => [
            row.name,
            row.phone,
            row.email,
            row.physicalAddress,
            row.contactPerson,
            row.contactPersonPhone,
            row.facebookUrl,
            row.linkedinUrl,
            row.pinterestUrl,
            row.twitterUrl,
            <Image
              key={`profile-cover-${row.id}`}
              src={row.profileCoverUrl}
              alt="Profile Cover"
              width={48}
              height={48}
              unoptimized={true}
              className="w-8 h-8 rounded-full object-cover"
            />,
            <Image
              key={`logo-${row.id}`}
              src={row.logoImageUrl}
              alt="Vendor Logo"
              width={48}
              height={48}
              unoptimized={true}
              className="w-8 h-8 rounded-full object-cover"
            />,
            row.isActive ? "Yes" : "No",
            <div key={`actions-${row.id}`} className="flex space-x-3">
              <Link href={`vendors/update/${row.id}`}>
                <FaEdit className="text-lg text-blue-600" />
              </Link>
              <button onClick={() => handleDeleteClick(row)}>
                <FaTrashAlt className="text-lg text-red-600" />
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
              <span className="font-bold text-red-500">{selectedRow?.name || "unknown"}</span>?
            </>
          }
          loading={loading}
        />
      </div>
    </>
  );
}
