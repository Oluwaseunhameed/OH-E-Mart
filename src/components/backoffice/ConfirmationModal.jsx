"use client";

import React from "react";
import { FaSpinner } from "react-icons/fa";

const ConfirmationModal = ({ isOpen, onClose, onConfirm, message, loading = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white dark:bg-custom-gray-700 rounded-lg p-6 w-full max-w-md shadow-lg">
        <p className="text-gray-700 dark:text-white mb-6">{message}</p>
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded text-gray-700 bg-gray-200 hover:bg-gray-300 dark:bg-white dark:hover:bg-gray-500 dark:hover:text-white"
          >
            Cancel
          </button>
          <button
            className={`bg-red-500 text-white px-4 py-2 rounded-md flex items-center justify-center ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:bg-red-600"
            }`}
            onClick={onConfirm}
            disabled={loading} // Disable while loading
          >
            {loading ? (
              <FaSpinner className="animate-spin mr-2" />
            ) : null}
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
