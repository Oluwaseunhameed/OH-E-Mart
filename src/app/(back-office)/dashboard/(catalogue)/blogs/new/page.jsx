import NewBlogForm from "@/components/backoffice/NewBlogForm"
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function NewBlog() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
    return redirect("/");
  }
  // Fetch categories and vendors concurrently
  const CategoriesData = await getData("categories");

  const categoryOptions = CategoriesData?.data.map((category) => ({
    id: category.id,
    label: category.title,
    value: category.title,
  }));

  return (
    <>
      <NewBlogForm categories={categoryOptions} />
    </>
  );
}