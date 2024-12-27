import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import FilteredCard from "@/components/frontend/FilteredCard";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";
import { getData } from "@/lib/getData";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  // Fetch vendor data
  let vendors = [];
  try {
    const apiUrl = `vendors`;
    vendors = await getData(apiUrl) || [];
  } catch (error) {
    console.error("Failed to fetch vendors:", error.message);
    // Use mock data for testing if fetching vendors fails
    vendors = [
      { id: 1, name: "Vendor 1", description: "This is Vendor 1" },
      { id: 2, name: "Vendor 2", description: "This is Vendor 2" },
      { id: 3, name: "Vendor 3", description: "This is Vendor 3" },
      { id: 4, name: "Vendor 4", description: "This is Vendor 4" },
      { id: 5, name: "Vendor 5", description: "This is Vendor 5" }
    ];
  }

  const itemsPerPage = 5;

  return (
    <>
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Vendors Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300" />
      </div>

      <div className="dark:bg-custom-gray-800">
        <FilteredCard vendors={vendors} itemsPerPage={itemsPerPage} />
      </div>
    </>
  );
}
