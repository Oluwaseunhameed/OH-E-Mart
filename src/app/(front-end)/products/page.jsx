import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { getData } from "@/lib/getData";
import ProductClient from "@/components/frontend/ProductClient";

export default async function Page() {
  let products = [];
  try {
    products = await getData("products") || [];
  } catch (error) {
    console.error("Failed to fetch products. Using fallback data.", error);
    products = [
      { id: 1, name: "Mock Product 1" },
      { id: 2, name: "Mock Product 2" },
    ];
  }

  return (
    <>
      {/* Header Section */}
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Product Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <ProductClient products={products} />
    </>
  );
}
