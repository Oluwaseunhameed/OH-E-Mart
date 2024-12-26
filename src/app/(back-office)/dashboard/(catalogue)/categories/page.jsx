import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import CategoriesClient from "@/components/backoffice/categories/CategoriesClient";
import Heading from "@/components/backoffice/Heading";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export const revalidate = 60; // revalidate every 1 minute

export default async function Page() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  try {
    // Fetch categories and vendors concurrently
    const categoriesData = await getData("categories");

    if (!categoriesData) {
      throw new Error("Failed to fetch categories");
    }

    return (
      <>
        <Heading title="Categories" />
        <Breadcrumbs px="px-6" />
        <CategoriesClient categories={categoriesData.data} />
      </>
    );
  } catch (error) {
    console.error(error);
    return (
      <>
        <Heading title="Error" />
        <p>Failed to load categories</p>
      </>
    );
  }
}