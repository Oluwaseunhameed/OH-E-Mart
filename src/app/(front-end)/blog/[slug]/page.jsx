import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import BlogDetailsClient from "@/components/frontend/BlogDetailsClient";
import { getData } from "@/lib/getData";

export default async function page(context) {
  let blog;
  try {
    const { slug } = await context.params;
    blog = await getData(`blogs/${slug}`)
  } catch (error) {
    console.log(error)
  }

  return (
    <>
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Blog Detail" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <BlogDetailsClient blogDetails={blog?.data}/>
    </>
  );
}
