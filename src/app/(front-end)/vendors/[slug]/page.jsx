import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import VendorClient from "@/components/frontend/VendorClient";
import { getData } from "@/lib/getData";

export default async function Page(context) {
  let vendor;
  try {
    const { slug } = await context.params;
    vendor = await getData(`vendors/${slug}`)
    // console.log("SHOW VENDOR HERE: ", vendor)
  } catch (error) {
    console.log(error)
  }

  return (
    <>
      {/* Header Section */}
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Vendor Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <VendorClient vendor={vendor}/>
    </>
  );
}
