"use client";

import { useState, useCallback } from "react";
import { GrFormPrevious, GrFormNext } from "react-icons/gr";
import ConfirmationModal from "@/components/backoffice/ConfirmationModal";

const TableHeader = ({ headers, onSort, sortConfig, onSelectAll, isAllSelected }) => (
  <thead className="bg-gray-50 dark:bg-custom-gray-600">
    <tr>
      <th className="px-4 text-left whitespace-nowrap">
        <input
          type="checkbox"
          onChange={onSelectAll}
          checked={isAllSelected}
          className="cursor-pointer"
        />
      </th>
      {headers.map((header, index) => (
        <th
          key={header} // Use the header text as the key for better consistency
          className="px-4 py-2 text-left whitespace-nowrap cursor-pointer"
          onClick={() => onSort(index)} // Trigger sorting on column click
        >
          <div className="flex items-center">
            {header}
            {sortConfig?.key === index && (
              <span className={`ml-1 ${sortConfig.direction === "asc" ? "rotate-180" : ""}`}>
                &#9660;
              </span>
            )}
          </div>
        </th>
      ))}
    </tr>
  </thead>
);

const TableRow = ({ rowData, rowIndex, isChecked, onCheckRow }) => (
  <tr
    key={rowIndex} // Add a unique key here
    className={`border-t border-gray-100 dark:border-gray-700 ${isChecked ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
  >
    <td className="px-4 py-2 whitespace-nowrap">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={() => onCheckRow(rowIndex)}
        className="cursor-pointer"
      />
    </td>
    {rowData.map((cell, index) => (
      <td key={index} className="px-4 py-2 whitespace-nowrap">
        {cell}
      </td>
    ))}
  </tr>
);

const CustomDataTable = ({
  data = [],
  headers = [],
  keys = [], // Keys that correspond to the column fields
  itemsPerPage = 8,
  renderRow,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState(null);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [dataState, setDataState] = useState(data);
  const [modalState, setModalState] = useState({ isOpen: false, rowIndex: null });

  // Total pages calculation
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const handleDeleteClick = (row) => {
    setSelectedRow(row);
    setModalOpen(true);
  };

  const handleConfirmDelete = () => {
    // Logic to delete the selected row
    console.log("Deleting row:", selectedRow);

    // Close the modal
    setModalOpen(false);
  };

  // Sorting logic
  const sortedData = [...data]; // Create a copy to sort without mutating original data
  if (sortConfig) {
    const { key, direction } = sortConfig;
    sortedData.sort((a, b) => {
      const aValue = a[key] || "";
      const bValue = b[key] || "";
      if (aValue < bValue) return direction === "asc" ? -1 : 1;
      if (aValue > bValue) return direction === "asc" ? 1 : -1;
      return 0;
    });
  }

  // Filtering logic (keeping the current search functionality)
  const filteredData = sortedData.filter((row) => {
    if (!searchQuery) return true; // No query, show all rows.

    const searchTerms = searchQuery.toLowerCase().split(" ").filter(Boolean);
    return keys.some((key) => {
      const columnValue = row[key]?.toString().toLowerCase() || "";
      return searchTerms.every((term) => columnValue.includes(term));
    });
  });

  // Paginate filtered and sorted data
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = useCallback((newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  }, [totalPages]);

  const renderPageButtons = () => {
    const pageButtons = [];
    const maxVisibleButtons = 3;

    let startPage = Math.max(1, currentPage - 1);
    let endPage = Math.min(totalPages, currentPage + 1);

    if (endPage - startPage + 1 < maxVisibleButtons) {
      if (startPage === 1) {
        endPage = Math.min(totalPages, startPage + maxVisibleButtons - 1);
      } else if (endPage === totalPages) {
        startPage = Math.max(1, endPage - maxVisibleButtons + 1);
      }
    }

    for (let page = startPage; page <= endPage; page++) {
      pageButtons.push(
        <button
          key={page} // Added key for better performance and consistency
          onClick={() => handlePageChange(page)}
          className={`px-3 py-1 rounded ${
            currentPage === page ? "bg-blue-400" : "bg-gray-700"
          } text-white`}
        >
          {page}
        </button>
      );
    }

    return pageButtons;
  };

  // Handle sorting by column
  const handleSort = useCallback((columnIndex) => {
    const key = keys[columnIndex]; // Get the key corresponding to the column index
    const newDirection = sortConfig?.direction === "asc" ? "desc" : "asc"; // Toggle direction
    setSortConfig({ key, direction: newDirection });
  }, [keys, sortConfig]);

  // Handle checkbox logic
  const handleCheckRow = (rowIndex) => {
    const newSelectedRows = new Set(selectedRows);
    if (newSelectedRows.has(rowIndex)) {
      newSelectedRows.delete(rowIndex);
    } else {
      newSelectedRows.add(rowIndex);
    }
    setSelectedRows(newSelectedRows);
  };

  const handleSelectAll = () => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      const newSelectedRows = new Set(paginatedData.map((_, index) => index));
      setSelectedRows(newSelectedRows);
    }
  };

  const isAllSelected = selectedRows.size === paginatedData.length;

  return (
    <div className="pb-4 bg-gray-100 dark:bg-custom-gray-800 text-gray-500 dark:text-white">
      {/* Search Controls */}
      <div className="flex items-center mb-4">
        <input
          type="text"
          placeholder="Search by any field..."
          className="px-3 py-2 rounded border dark:bg-custom-gray-600 dark:text-white dark:border-gray-600 mr-4"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto bg-white dark:bg-custom-gray-700 rounded-lg">
          <TableHeader
            headers={headers}
            onSort={handleSort}
            sortConfig={sortConfig}
            onSelectAll={handleSelectAll}
            isAllSelected={isAllSelected}
          />
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item, index) => (
                <TableRow
                  key={index}
                  rowData={renderRow(item)}
                  rowIndex={index}
                  isChecked={selectedRows.has(index)}
                  onCheckRow={handleCheckRow}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={headers.length + 1}
                  className="text-center py-4 text-gray-500 dark:text-blue-100"
                >
                  No results found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap justify-between items-center mt-4">
        <span className="text-sm">
          Showing {itemsPerPage * (currentPage - 1) + 1}-
          {Math.min(itemsPerPage * currentPage, filteredData.length)} of{" "}
          {filteredData.length}
        </span>
        <div className="flex space-x-2 items-center mt-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <GrFormPrevious
              className={`text-lg ${
                currentPage === 1 ? "text-gray-400" : "text-gray-600"
              }`}
            />
          </button>

          {renderPageButtons()}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <GrFormNext
              className={`text-lg ${
                currentPage === totalPages ? "text-gray-400" : "text-gray-600"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomDataTable;
