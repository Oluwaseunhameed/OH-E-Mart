import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import BlogCard from "@/components/frontend/BlogCard";
import { getData } from "@/lib/getData";

export default async function Page() {

  // Fetch user wishlist data
  let blogs = [];

  try {
    const apiUrl = `blogs`;
    blogs = await getData(apiUrl);
  } catch (error) {
    if (error.message.includes("Not Found")) {
      console.warn("No blog post at the moment.");
      blogs = []; // Fallback to an empty blog
    } else {
      console.error("Failed to fetch blogs:", error.message);
      blogs = null;
    }
  }

  return (
    <>
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Blog" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div className="bg-white dark:bg-custom-gray-800 py-10 px-4">
        <h2 className="text-3xl font-bold text-gray-700 dark:text-white mb-10">
          Latest Fashion Blogs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogs?.data.map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </div>
      </div>
    </>
  );
}
