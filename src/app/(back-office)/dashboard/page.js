import DashboardClient from "@/components/backoffice/DashboardClient";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";

export default async function page() {
  const session = await getServerSession(authOptions);

  // If no session or user ID is found, return a fallback UI or an error message
  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  let orders;
  try {
    orders = await getData(`orders`);
  } catch (error) {
    console.error('Failed to fetch order:', error);
    orders = null;
  }
  
  return (
    <>
      <DashboardClient data={orders?.data} />
    </>
  )
}