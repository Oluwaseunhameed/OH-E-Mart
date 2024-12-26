import UserAccountClient from "@/components/frontend/UserAccountClient";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login")
  }

  let customer;
  try {
    customer = await getData(`customers/${session?.user?.id}`);
  } catch (error) {
    console.error('Failed to fetch customer:', error);
    customer = null;
  }

  return (
    <div className="bg-white dark:bg-custom-gray-800">
      <UserAccountClient customer={customer?.customer}/>
    </div>
  )
}