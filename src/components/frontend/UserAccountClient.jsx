"use client"

import AddressCard from "@/components/frontend/AddressCard";
import Breadcrumbs from "../backoffice/Breadcrumbs";

export default function UserAccountClient({ customer }) {

  const handleEdit = (id) => {
    console.log(`Edit address ${id}`);
  };

  return (
    <div className="p-4">
      {/* Address Cards */}
      <div className="flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-screen-xl w-full">
          {customer?.shippingAddresses?.length > 0 ? (
            customer.shippingAddresses.map((address) => (
              <AddressCard
                key={address.id}
                name={address.name}
                avatar={customer.avatar || ""}
                phone={address.phone || customer.phone}
                address={address.addressLine1}
                isDefault={address.isDefault}
                onEdit={() => handleEdit(address.id)}
                header={true}
              />
            ))
          ) : (
            <div className="text-center col-span-full dark:text-blue-50">
              No addresses / shipping addresses available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
