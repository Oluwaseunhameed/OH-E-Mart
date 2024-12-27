import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import CategoriesClient from "@/components/backoffice/categories/CategoriesClient";
import Heading from "@/components/backoffice/Heading";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Page() {
  const session = await getServerSession(authOptions);

  // Redirect if the user is not authenticated or lacks required roles
  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    redirect("/"); // Safe for runtime redirection
  }

  // Fetch categories
  const categoriesData = await getData("categories");

  return (
    <>
      <Heading title="Categories" />
      <Breadcrumbs px="px-6" />
      {categoriesData?.data?.length ? (
        <CategoriesClient categories={categoriesData.data} />
      ) : (
        <p>No categories found or failed to load data.</p>
      )}
    </>
  );
}
