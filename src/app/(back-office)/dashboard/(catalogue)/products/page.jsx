import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import { getData } from '@/lib/getData';
import ProductsClient from "@/components/backoffice/products/ProductsClient";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

// Mocked products data in case of API failure
const mockProductsData = {
  products: [
    { id: 1, name: "Product 1", price: 100, stockQuantity: 10 },
    { id: 2, name: "Product 2", price: 200, stockQuantity: 20 },
    { id: 3, name: "Product 3", price: 300, stockQuantity: 30 },
  ]
};

export default async function page() {
  const session = await getServerSession(authOptions);

  // Redirect if the user is not authorized
  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  let productsData = null;

  try {
    // Fetch products data from the API
    productsData = await getData("products");

    if (!productsData?.products) {
      throw new Error("No products data available");
    }
  } catch (error) {
    console.error("Error fetching products data:", error);
    // Use mock data if the API request fails
    productsData = mockProductsData;
  }

  return (
    <>
      <Heading title="Products" />
      <Breadcrumbs px="px-6" />
      <ProductsClient products={productsData?.products} />
    </>
  );
}
