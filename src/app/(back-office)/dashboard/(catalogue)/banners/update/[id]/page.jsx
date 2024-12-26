import { FaTimes } from "react-icons/fa";
import Heading from "@/components/backoffice/Heading";
import UpdateBannerForm from "@/components/backoffice/banners/UpdateBannerForm";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { getData } from "@/lib/getData";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";

export default async function UpdateBanner(context) {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  let banner;
  try {
    const { id } = await context.params;
    banner = await getData(`banners/${id}`)

  } catch (error) {
    console.log(error)
  }
  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Update Banner" />
        <Link href="/dashboard/banners"
          className="text-gray-500 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none mr-8"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </Link>
      </div>
      <Breadcrumbs px="px-14"/>
      <UpdateBannerForm banner={banner} />
    </>
  );
}
