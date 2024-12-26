import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function Wallet() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login")
  }

  if (session?.user?.role === "ADMIN"){
    return (
      <>
        <Heading title="Wallet" />
        <Breadcrumbs px="px-6"/>
      </>
    )
  }
  return null
}