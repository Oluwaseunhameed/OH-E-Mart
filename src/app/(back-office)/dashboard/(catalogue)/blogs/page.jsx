import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import { getData } from '@/lib/getData';
import BlogsClient from "@/components/backoffice/BlogsClient";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
      return redirect("/");
  }

  const blogsData = await getData("blogs");
  return (
    <>
      <Heading title="Blogs Page" />
      <Breadcrumbs px="px-6"/>
      <BlogsClient blogs={blogsData?.data} />
    </>
  )
}