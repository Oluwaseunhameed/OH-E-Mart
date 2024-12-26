import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import { getData } from '@/lib/getData';
import MarketsClient from "@/components/backoffice/MarketsClient";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  const marketsData = await getData("markets");
  return (
    <>
      <Heading title="Markets" />
      <Breadcrumbs px="px-6"/>
      <MarketsClient markets={marketsData?.data} />
    </>
  )
}