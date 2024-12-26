export default function AddressCard () {
  <div className="border p-4 rounded bg-gray-50 dark:bg-gray-800">
    <h4 className="font-bold">Richard Doe</h4>
    <p className="text-gray-600">1/4 Watson Street Flat, East Coastal Road, Ohio City</p>
    <div className="flex gap-2 mt-2">
      <span className="px-2 py-1 text-xs bg-gray-200 rounded">Home</span>
      <span className="px-2 py-1 text-xs bg-gray-200 rounded">Default billing address</span>
    </div>
    <div className="flex justify-end mt-4 space-x-4">
      <button className="text-red-500">Remove</button>
      <button className="text-blue-500">Edit</button>
    </div>
  </div>
}
