import UpdateProductForm from "@/components/backoffice/UpdateProductForm";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function UpdateProduct(context) {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  const { id } = await context.params;
  // Fetch categories vendors, markets and single product concurrently
  const [CategoriesData, VendorData, MarketData, ProductData] = await Promise.all([
    getData("categories"),
    getData("vendors"),
    getData("markets"),
    getData(`products/${id}`)
  ]);

  // Map categories and vendors to select options
  const categoryOptions = CategoriesData?.data.map((category) => ({
    id: category.id,
    label: category.title,
    value: category.title,
  }));

  const vendorOptions = VendorData?.data.map((vendor) => ({
    id: vendor.id,
    label: vendor.name,
    value: vendor.name,
  }));

  const marketOptions = MarketData?.map((market) => ({
    id: market.id,
    label: market.title,
    value: market.title,
  }));

  return (
    <>
      <UpdateProductForm  categories={categoryOptions} vendors={vendorOptions} markets={marketOptions} product={ProductData} />
    </>
  );
}
