import MainHeaderClient from "@/components/frontend/mainHeader/MainHeaderClient";
import { getData } from "@/lib/getData";

export default async function MainHeader() {
  // Fetch categories and vendors concurrently
  const CategoriesData = await getData("categories");
  CategoriesData?.data.sort((a, b) => a.title.localeCompare(b.title));
  return <MainHeaderClient categoriesData={CategoriesData?.data} />;

}
