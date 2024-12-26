import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { getData } from "@/lib/getData";
import CategoryClient from "@/components/frontend/CategoryClient";

export default async function Page(context) {
  let category;
  try {
    const { slug } = await context.params;
    category = await getData(`categories/${slug}`)
  } catch (error) {
    console.log(error)
  }

  return (
    <>
      {/* Header Section */}
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Category Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <CategoryClient category={category}/>
    </>
  );
}
