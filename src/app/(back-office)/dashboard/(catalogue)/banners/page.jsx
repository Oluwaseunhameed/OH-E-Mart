import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import BannersClient from '@/components/backoffice/banners/BannersClient';
import { getData } from "@/lib/getData";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export default async function BannersPage() {
  // Get the session in one step
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  // Fetch banners data if user is an admin
  const bannersData = await getData("banners");

  // Render the page for admin
  return (
    <>
      <Heading title="Store Banners" />
      <Breadcrumbs px="px-6"/>
      <BannersClient banners={bannersData} />
    </>
  );
}
