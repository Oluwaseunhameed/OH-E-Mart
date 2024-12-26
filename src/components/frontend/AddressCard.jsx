"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const AddressCard = ({ name, address, phone, isDefault, onSetDefault, onEdit, onDelete, header, avatar }) => {
  const { data: session } = useSession();

  return (
    <div
      className={`dosis border dark:border-none rounded-lg p-6 shadow-md ${
        isDefault ? "bg-blue-50 border-blue-300 dark:bg-blue-900" : "bg-white dark:bg-custom-gray-600"
      }`}
    >
      {header && (
        <div className="text-gray-700 dark:text-white py-2 text-2xl">
          <h2>Account Details</h2>
        </div>
      )}
      {/* Avatar at the top center */}
      <div className="flex justify-center mb-4">
        <Image
          src={avatar || "/default-avatar.png"} // Fallback avatar
          alt="User Avatar"
          width={96} // Corresponds to w-24 in Tailwind
          height={96} // Corresponds to h-24 in Tailwind
          unoptimized={true}
          className="rounded-full object-cover border-2 border-blue-500"
        />
      </div>

      {/* Address Details */}
      <div>
        <h3 className="font-semibold text-lg dark:text-blue-100 text-center">{name}</h3>
        <p className="text-sm text-gray-700 dark:text-blue-100 mt-1 text-center">{address}</p>
        <p className="text-sm text-gray-500 dark:text-blue-200 mt-1 text-center">{phone}</p>
        {isDefault && <p className="text-green-600 text-sm mt-1 text-center">Default Address</p>}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-4">
        {!header && (
          <button
            onClick={onSetDefault}
            disabled={isDefault}
            className={`text-sm font-medium ${
              isDefault ? "text-gray-400 cursor-not-allowed" : "text-blue-500 hover:underline"
            }`}
          >
            SET AS DEFAULT
          </button>
        )}
        <div className="flex items-center space-x-2">
          {onEdit && (
            <Link
              href={`/customer/my-account/${session?.user?.id}`}
              onClick={onEdit}
              className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-custom-gray-800 rounded-full"
            >
              <FiEdit2 size={16} />
            </Link>
          )}
          {onDelete && (
            <button
              onClick={onDelete}
              className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-custom-gray-800 rounded-full"
            >
              <FiTrash2 size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddressCard;
