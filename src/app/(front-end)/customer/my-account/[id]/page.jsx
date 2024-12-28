import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import Heading from "@/components/backoffice/Heading";
import UpdateProfile from "@/components/frontend/UpdateProfile";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData"
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function page(context) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login")
  }

  let customer;
  try {
    const { id } = await context.params;
    customer = await getData(`customers/${id}`)
    console.log(customer)
  } catch (error) {
    console.log(error)
  }

  return (
    <div className="bg-white dark:bg-custom-gray-800">
      {/* Page Header */}
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Customer Profile Update" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>

      {/* Page Content */}
      <UpdateProfile customer={customer?.customer}/>
    </div>
  );
}
