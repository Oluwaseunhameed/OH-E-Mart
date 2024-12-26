import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import UpdateVendorForm from "@/components/backoffice/UpdateVendorForm";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function UpdateVendors(context) {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  let vendor;
  try {
    const { id } = await context.params;
    vendor = await getData(`vendors/${id}`)

  } catch (error) {
    console.log(error)
  }

  return (
    <>
      <Heading title="Update Vendors" />
      <Breadcrumbs px="px-6" />
      <UpdateVendorForm vendor={vendor} />
    </>
  )
}