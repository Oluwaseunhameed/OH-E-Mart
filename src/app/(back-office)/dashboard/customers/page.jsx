import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import CustomersClient from "@/components/backoffice/CustomersClient";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function Customers() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  const customers = await getData("customers");
  return (
    <>
      <Heading title="Our Customers" />
      <Breadcrumbs px="px-6"/>
      <CustomersClient customers={customers?.data} />
    </>
  )
}