"use client";

import React, { useState } from "react";
import AddressCard from "@/components/frontend/AddressCard";

const addresses = [
  {
    id: 1,
    name: "OLUWASEUN HAMEED",
    address: "1007 BAC, Fara park Estate, Lagos. LEKKI-AJAH (SANGOTEDO), Lagos",
    phone: "+234 8062948801",
    isDefault: true,
  },
  {
    id: 2,
    name: "OLUWASEUN HAMEED",
    address: "Green villa estate, Badore road, Ajah. Lagos. LEKKI-AJAH (BADORE), Lagos",
    phone: "+234 8062948801",
    isDefault: false,
  },
  {
    id: 3,
    name: "Hajara Muhammed",
    address: "Mission road off ugbagwe junction, Benin-Ring road, Edo",
    phone: "+234 7018894534",
    isDefault: false,
  },
  {
    id: 4,
    name: "OLUWASEUN HAMEED",
    address: "Handsworth Hotel, opposite PetShop & Blenco Supermarket, Sangotedo, Lagos",
    phone: "+234 8062948801",
    isDefault: false,
  },
];

export default function AddressListClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState(null);

  const handleSetDefault = (id) => {
    console.log(`Set address ${id} as default`);
  };

  const handleEdit = (id) => {
    console.log(`Edit address ${id}`);
  };

  const handleDelete = (id) => {
    console.log(`Delete address ${id}`);
    setIsModalOpen(false);  // Close the modal after deletion
  };

  const openDeleteModal = (id) => {
    setAddressToDelete(id);
    setIsModalOpen(true);  // Open modal when delete button is clicked
  };

  const closeModal = () => {
    setIsModalOpen(false);  // Close the modal
    setAddressToDelete(null);
  };

  return (
    <div className="">
      {/* Address Cards */}
      <div className="flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-screen-xl w-full">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              name={address.name}
              address={address.address}
              phone={address.phone}
              isDefault={address.isDefault}
              onSetDefault={() => handleSetDefault(address.id)}
              onEdit={() => handleEdit(address.id)}
              onDelete={() => openDeleteModal(address.id)}
            />
          ))}
        </div>
      </div>

      {/* Delete Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-custom-gray-600 dark:text-blue-100 p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h2 className="text-xl font-semibold mb-4">Confirm Deletion</h2>
            <p>Are you sure you want to delete this address?</p>
            <div className="flex justify-end space-x-4 mt-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 text-black rounded-md"
              >
                CLOSE
              </button>
              <button
                onClick={() => handleDelete(addressToDelete)}
                className="px-4 py-2 bg-red-600 text-white rounded-md"
              >
                DELETE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
