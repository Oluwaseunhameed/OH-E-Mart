"use client";
import { usePathname } from "next/navigation";  // Import usePathname hook
import AddressCard from './AddressCard';
import { useState } from 'react';
import AddAddressModal from './AddAddressModal';

export default function AccountDetails() {
  const [isModalOpen, setModalOpen] = useState(false);
  const pathname = usePathname();  // Get the current route/path

  const handleAddAddress = () => setModalOpen(true);

  // Only render the component if the user is on '/customer/my-account'
  if (pathname !== "/customer/my-account") {
    return null;  // Return null if not on the right page
  }

  return (
    <div className="">
      <h2 className="text-2xl font-semibold">My Account</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
        <div>
          <h3 className="text-lg font-semibold">Contact Details</h3>
          <div className="mt-4">
            <div className="flex justify-between">
              <p>Your Name</p>
              <span>Richard Doe</span>
              <button className="text-blue-600">Change</button>
            </div>
            <div className="flex justify-between mt-2">
              <p>Phone Number</p>
              <span>+9686 6864 3434</span>
              <button className="text-blue-600">Change</button>
            </div>
            <div className="flex justify-between mt-2">
              <p>Email Address</p>
              <span>richard@gmail.com</span>
              <button className="text-blue-600">Change</button>
            </div>
            <div className="flex justify-between mt-2">
              <p>Password</p>
              <span>*********</span>
              <button className="text-blue-600">Change</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold">My Contact Address</h3>
        <button
          onClick={handleAddAddress}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Add Address
        </button>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <AddressCard />
          <AddressCard />
        </div>
      </div>

      {isModalOpen && (
        <AddAddressModal onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
};
