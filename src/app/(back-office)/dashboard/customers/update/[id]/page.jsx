import { FaTimes } from "react-icons/fa";
import Heading from "@/components/backoffice/Heading";
import UpdateCustomerForm from "@/components/backoffice/UpdateCustomerForm";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { getData } from "@/lib/getData";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export default async function UpdateCustomer(context) {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  let user;
  try {
    const { id } = await context.params;
    user = await getData(`customers/${id}`)
  } catch (error) {
    console.log(error)
  }
  return (
    <>
      <div className="flex items-center justify-between mx-8 mt-8 rounded-md bg-white dark:bg-custom-gray-600">
        <Heading title="Update Customer" />
        <Link href="/dashboard/customers"
          className="text-gray-500 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none mr-8"
          aria-label="Close"
        >
          <FaTimes size={20} />
        </Link>
      </div>
      <Breadcrumbs px="px-14"/>
      <UpdateCustomerForm user={user.customer} />
    </>
  );
}
