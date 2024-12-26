import Image from "next/image";
import Link from "next/link";

export default function CategoryCards({ vendors }) {
  return (
    <div data-aos="zoom-in" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 px-4">
      {vendors.map((vendor) => (
        <div
          key={vendor.id}
          className="border border-gray-200 p-4 rounded-lg bg-white dark:bg-custom-gray-600 dark:border-none shadow-sm"
        >
          {/* vendor Header */}
          <div className="flex items-center mb-4 border-b py-2">
            <Image
              src={vendor.profileCoverUrl}
              alt={`${vendor.name} logo`}
              width={48} // Adjust as per your desired dimensions
              height={48}
              unoptimized={true}
              className="rounded-full mr-3 border border-3 dark:border-none"
            />
            <div>
              <h3 className="text-lg font-bold dark:text-blue-100">{vendor.name}</h3>
              <p className="text-sm text-gray-500 dark:text-blue-200">{vendor.products.length} Products</p>
            </div>
          </div>

          {/* Rating and Sales */}
          <div className="flex items-center justify-between text-gray-500 dark:text-blue-200 mb-4">
            <div className="flex">
              <Link href={`/vendors/${vendor.slug}`} className="text-md hover:text-blue-600 hover:underline text-black dark:text-blue-300 underline dark:hover:text-white">visit page</Link>
            </div>
            <span>Sales</span>
          </div>

          {/* Product Images */}
          <Link href={`/vendors/${vendor.slug}`}>
            <div className="grid grid-cols-2 gap-2">
              {vendor.products.length === 0 
                ? null 
                : vendor.products.slice(0, 4).map((item) => (
                    <Image
                      key={item?.productId}
                      src={item?.product?.imageUrls[0]}
                      alt={item?.product?.productTitle || 'Product Image'}
                      width={500} // Replace with actual width or adjust
                      height={500} // Replace with actual height or adjust
                      unoptimized={true}
                      className="w-full h-full object-contain rounded-lg transition-transform duration-300 hover:scale-110 border dark:border-blue-800"
                    />
                  ))
              }
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
