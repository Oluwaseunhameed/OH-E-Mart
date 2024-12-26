import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import { getData } from '@/lib/getData';
import ProductsClient from "@/components/backoffice/products/ProductsClient";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  // Fetch categories and vendors concurrently
  const productsData = await getData("products");
  return (
    <>
      <Heading title="Products" />
      <Breadcrumbs px="px-6"/>
      <ProductsClient products={productsData?.products} />
    </>
  )
}