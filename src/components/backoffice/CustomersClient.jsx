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
import { filterObjectProperties } from "@/lib/utils";

export default function CustomersClient({ customers: initialUsers = [] }) {
  const [customers, setCustomers] = useState(initialUsers);
  const [selectedRow, setSelectedRow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const keys = ["name", "email", "emailVerified", "role"]; // Define relevant keys
  const extractedUsersProperties = filterObjectProperties(customers, keys);

  // Extract headers dynamically
  const headers =
    extractedUsersProperties.length > 0
      ? Object.keys(extractedUsersProperties[0]).map((key) => key.toUpperCase())
      : [];

  // Handle search input change
  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();
    setSearchTerm(searchValue);

    // Filter customers based on the search term
    const filteredCustomers = initialUsers.filter((customer) =>
      keys.some((key) => {
        const value = customer[key];
        return typeof value === "string"
          ? value.toLowerCase().includes(searchValue)
          : value?.toString().toLowerCase().includes(searchValue);
      })
    );
    setCustomers(filteredCustomers);
  };

  // Export table data as CSV
  const handleExport = () => {
    const csvHeaders = headers.join(",");
    const csvRows = customers.map((customer) =>
      keys
        .map((key) => `"${customer[key] || ""}"`) // Escape values with quotes
        .join(",")
    );
    const csvContent = [csvHeaders, ...csvRows].join("\n");

    // Create a blob and trigger download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "customers_table.csv");
    link.click();

    URL.revokeObjectURL(url); // Cleanup
  };

  const handleDeleteClick = (row) => setSelectedRow(row);

  const handleConfirmDelete = async () => {
    if (selectedRow) {
      setLoading(true);
      try {
        const result = await deleteData(`customers/${selectedRow.id}`);
        if (result?.message === "Customer deleted successfully") {
          toast.success(result.message);
          setCustomers((prev) =>
            prev.filter((customer) => customer.id !== selectedRow.id)
          );
        }
      } catch (error) {
        console.error("Error deleting user:", error.message);
        toast.error("Failed to delete user. Please try again.");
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
            value={searchTerm}
            onChange={handleSearchChange}
            className="flex-grow p-2 rounded-md bg-gray-100 dark:bg-custom-gray-800 text-gray-500 dark:text-white placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none"
          />
          <ActionButton
            label="Reset"
            color="bg-gray-500 text-white"
            className="px-4 py-2"
            onClick={() => {
              setSearchTerm("");
              setCustomers(initialUsers); // Reset to initial users
            }}
          />
          <ActionButton
            label="Export"
            icon={FaUpload}
            color="bg-gray-200"
            onClick={handleExport}
            className="px-4 py-2 border dark:border dark:bg-custom-gray-800 text-gray-500 dark:text-white"
          />
          <Link href="/dashboard/customers/new">
            <ActionButton
              label="Add Customer"
              icon={FaPlus}
              color="bg-blue-500 text-white"
              className="px-4 py-2"
            />
          </Link>
        </div>
      </div>
      <div className="px-6">
        <Heading3 title="Customers" />
        <div>
          <CustomDataTable
            headers={headers}
            data={customers}
            keys={keys}
            itemsPerPage={8}
            renderRow={(row) => [
              <div key={`${row.id}-name`}>{row.name}</div>,
              <div key={`${row.id}-email`}>{row.email}</div>,
              <div key={`${row.id}-emailVerified`}>
                {row.emailVerified ? "Yes" : "No"}
              </div>,
              <div key={`${row.id}-role`}>{row.role}</div>,
              <div key={`${row.id}-actions`} className="flex space-x-3">
                <Link href={`customers/update/${row.id}`}>
                  <button className="text-blue-600">
                    <FaEdit className="text-lg" />
                  </button>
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
          <ConfirmationModal
            isOpen={!!selectedRow}
            onClose={() => setSelectedRow(null)}
            onConfirm={handleConfirmDelete}
            message={
              <>
                Are you sure you want to delete this record:{" "}
                <span className="font-bold text-red-500">
                  {selectedRow?.name || "unknown"}
                </span>
                ?
              </>
            }
            loading={loading}
          />
        </div>
      </div>
    </>
  );
}
