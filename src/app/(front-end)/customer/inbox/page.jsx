import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login")
  }
  return (
    <div className="p-4 dark:text-blue-100 text-gray-700 bg-white dark:bg-custom-gray-800">
      <div className="dosis flex items-center justify-between">
        <h1 className="text-xl font-bold mb-4 dark:text-white pt-4">Inbox</h1>
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div className="">
        <h2>Inbox Messages</h2>
      </div>
    </div>
  )
}