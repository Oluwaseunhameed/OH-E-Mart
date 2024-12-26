import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import { getData } from '@/lib/getData';
import VendorsProfileClient from "@/components/backoffice/VendorsProfileClient";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  const vendorsData = await getData("vendors");
  return (
    <>
      <Heading title="Vendors Profile Page" />
      <Breadcrumbs px="px-6"/>
      <VendorsProfileClient vendors={vendorsData} />
    </>
  )
}