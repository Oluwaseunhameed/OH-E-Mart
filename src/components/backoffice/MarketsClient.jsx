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

export default function MarketsClient({ markets: initialMarkets = [] }) {
  const [markets, setMarkets] = useState(initialMarkets);
  const [selectedRow, setSelectedRow] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const keys = ["title", "slug", "description", "marketLogoUrl", "isActive"];
  const filteredMarkets = filterObjectProperties(markets, keys);

  const headers =
    filteredMarkets.length > 0
      ? Object.keys(filteredMarkets[0]).map((key) => key.toUpperCase())
      : [];

  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();
    setSearchTerm(searchValue);

    const filteredResults = initialMarkets.filter((market) =>
      keys.some((key) => {
        const value = market[key];
        return typeof value === "string"
          ? value.toLowerCase().includes(searchValue)
          : value?.toString().toLowerCase().includes(searchValue);
      })
    );

    setMarkets(filteredResults);
  };

  const handleExport = () => {
    const csvHeaders = headers.join(",");
    const csvRows = markets.map((market) =>
      keys
        .map((key) => `"${market[key] || ""}"`) // Escape and handle missing values
        .join(",")
    );

    const csvContent = [csvHeaders, ...csvRows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "markets_table.csv");
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleDeleteClick = (row) => setSelectedRow(row);

  const handleConfirmDelete = async () => {
    if (selectedRow) {
      setLoading(true);
      try {
        const result = await deleteData(`markets/${selectedRow.id}`);
        if (result?.message === "Market and associated data deleted successfully.") {
          toast.success(result.message);
          setMarkets((prev) => prev.filter((market) => market.id !== selectedRow.id));
        }
      } catch (error) {
        console.error("Error deleting market:", error.message);
        toast.error("Failed to delete market. Please try again.");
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
            className="flex-grow p-2 rounded-md bg-gray-100 dark:bg-custom-gray-800 text-gray-500 dark:text-white placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none"
          />
          <ActionButton
            label="Reset"
            color="bg-gray-500 text-white"
            className="w-auto px-4 py-2"
            onClick={() => {
              setSearchTerm("");
              setMarkets(initialMarkets);
            }}
          />
          <ActionButton
            label="Export"
            icon={FaUpload}
            color="bg-gray-200"
            onClick={handleExport}
            className="w-auto px-4 py-2 border dark:bg-custom-gray-800"
          />
          <Link href="/dashboard/markets/new">
            <ActionButton
              label="Add Market"
              icon={FaPlus}
              color="bg-blue-500 text-white"
              className="w-auto px-4 py-2"
            />
          </Link>
        </div>
      </div>
      <div className="px-6">
        <Heading3 title="Markets" />
        <CustomDataTable
          headers={headers}
          data={markets}
          keys={keys}
          itemsPerPage={8}
          renderRow={(row) => [
            <div key={`title-${row.id}`}>{row.title}</div>,
            <div key={`slug-${row.id}`}>{row.slug}</div>,
            <div key={`description-${row.id}`}>{row.description}</div>,
            <div
              key={`logo-${row.id}`}
              className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-gray-200 dark:bg-gray-700"
            >
              <Image
                src={row.marketLogoUrl}
                alt={row.title || "Thumbnail"}
                width={48}
                height={48}
                unoptimized={true}
                className="object-cover"
              />
            </div>,
            <div key={`isActive-${row.id}`}>{row.isActive ? "Yes" : "No"}</div>,
            <div key={`actions-${row.id}`} className="flex space-x-3">
              <Link href={`markets/update/${row.id}`} key={`edit-${row.id}`}>
                <button className="text-blue-600">
                  <FaEdit className="text-lg" />
                </button>
              </Link>
              <button
                className="text-red-600"
                onClick={() => handleDeleteClick(row)}
                key={`delete-${row.id}`}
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
              Are you sure you want to delete this record:
              <span className="font-bold text-red-500"> {selectedRow?.title || "unknown"}</span>?
            </>
          }
          loading={loading}
        />
      </div>
    </>
  );
}
