import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import CategoriesClient from "@/components/backoffice/categories/CategoriesClient";
import Heading from "@/components/backoffice/Heading";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }
  // Fetch categories and vendors concurrently
  const CategoriesData = await getData("categories");
  return (
    <>
      <Heading title="Categories" />
      <Breadcrumbs px="px-6"/>
      <CategoriesClient categories={CategoriesData?.data} />
    </>
  )
}