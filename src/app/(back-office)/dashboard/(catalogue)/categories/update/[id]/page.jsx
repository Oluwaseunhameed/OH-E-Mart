import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import UpdateCategoryForm from "@/components/backoffice/categories/UpdateCategoryForm"
import { getData } from "@/lib/getData";
import { FaTimes } from "react-icons/fa";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import Link from "next/link";

export default async function page(context) {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  let category;
  try {
    const { id } = await context.params;
    category = await getData(`categories/${id}`)

  } catch (error) {
    console.log(error)
  }
  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title="Update Category" />
        <Link href="/dashboard/categories"
          className="text-gray-500 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none mr-8"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </Link>
      </div>
      <Breadcrumbs px="px-14" />
      <UpdateCategoryForm category={category}/>
    </>
  );
}
