import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import { getData } from "@/lib/getData";
import CouponsClient from "@/components/backoffice/coupons/CouponsClient";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export default async function CouponsPage() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  const couponsData = await getData("coupons");
  return (
    <>
      <Heading title="Coupons" />
      <Breadcrumbs px="px-6"/>
      <CouponsClient coupons={couponsData} />
    </>
  )
}