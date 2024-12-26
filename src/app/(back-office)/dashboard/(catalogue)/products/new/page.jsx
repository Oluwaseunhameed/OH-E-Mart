import ProductForm from "@/components/backoffice/ProductForm"
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function NewProduct() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
    return redirect("/");
  }
  // Fetch categories and vendors concurrently
  const [CategoriesData, VendorData, MarketData] = await Promise.all([
    getData("categories"),
    getData("vendors"),
    getData("markets")
  ]);

  // Map categories and vendors to select options
  const categoryOptions = CategoriesData?.data.map((category) => ({
    id: category.id,
    label: category.title,
    value: category.title,
  }));

  const vendorOptions = VendorData?.map((vendor) => ({
    id: vendor.id,
    label: vendor.name,
    value: vendor.name,
  }));

  const marketOptions = MarketData?.data.map((market) => ({
    id: market.id,
    label: market.title,
    value: market.title,
  }));

  return (
    <>
      <ProductForm  categories={categoryOptions} vendors={vendorOptions} markets={marketOptions}/>
    </>
  );
}
