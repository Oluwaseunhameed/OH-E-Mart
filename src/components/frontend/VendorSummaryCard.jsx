import Image from "next/image";
import Link from "next/link";

const VendorHeader = ({ logo, name, products }) => (
  <div className="flex items-center mb-4 border-b py-2 space-x-4">
    <div className="relative w-12 h-12">
      <Image
        src={logo}
        alt={`${name} logo`}
        width={48}
        height={48}
        unoptimized={true}
        className="rounded-full object-contain border dark:border-none"
      />
    </div>
    <div>
      <h3 className="text-lg font-bold dark:text-blue-100">{name}</h3>
      <p className="text-sm text-gray-500 dark:text-blue-200">{products} Products</p>
    </div>
  </div>
);

const VendorActions = ({ name, sales, slug }) => (
  <div className="flex items-center justify-between text-gray-500 dark:text-blue-200 mb-4">
    <Link
      href={`/vendors/${slug}`}
      className="text-md hover:text-blue-600 hover:underline text-black dark:text-blue-300 dark:hover:text-white"
    >
      Visit page
    </Link>
    <span>{sales} Sales</span>
  </div>
);

const ProductImages = ({ items }) => (
  <div className="grid grid-cols-2 gap-2">
    {items.slice(0, 4).map((imageUrl, index) => (
      <div key={`${imageUrl}-${index}`} className="relative w-full h-24">
        <Image
          src={imageUrl}
          alt={`Product image ${index + 1}`}
          width={96}
          height={96}
          unoptimized={true}
          className="w-full h-full object-contain rounded-lg transition-transform duration-300 hover:scale-110 border dark:border-blue-800"
        />
      </div>
    ))}
  </div>
);

export default function VendorSummaryCard({ vendors }) {
  return (
    <div data-aos="zoom-in" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 px-4">
      {vendors.map((vendor) => (
        <div
          key={vendor.id}
          className="border border-gray-200 p-4 rounded-lg bg-white dark:bg-custom-gray-600 dark:border-none shadow-sm"
        >
          {/* Vendor Header */}
          <VendorHeader logo={vendor.logo} name={vendor.name} products={vendor.products} />

          {/* Rating and Sales */}
          <VendorActions name={vendor.name} sales={vendor.sales} slug={vendor.slug}/>

          {/* Product Images */}
          <Link href={`/vendors/${vendor.slug}`}>
            <ProductImages items={vendor.items || []} />
          </Link>
        </div>
      ))}
    </div>
  );
}
