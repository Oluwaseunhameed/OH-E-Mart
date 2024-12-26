import UpdateBlogForm from "@/components/backoffice/UpdateBlogForm"
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function UpdateBlog(context) {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  const { id } = await context.params;
  const [CategoriesData, blog] = await Promise.all([
    getData("categories"),
    getData(`blogs/${id}`)
  ]);

  const categoryOptions = CategoriesData?.data.map((category) => ({
    id: category.id,
    label: category.title,
    value: category.title,
  }));

  return (
    <>
      <UpdateBlogForm categories={categoryOptions} blog={blog?.data} />
    </>
  );
}