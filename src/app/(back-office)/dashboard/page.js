// Example: Server Component in app directory (for dynamic fetching)
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import DashboardClient from "@/components/backoffice/DashboardClient";
import { redirect } from "next/navigation";

export default async function Page() {
  // Server-side session handling
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR", "VENDOR"].includes(session.user?.role)) {
    return redirect("/"); // Server-side redirect if the session is invalid
  }

  // Fetching data (orders)
  let orders;
  try {
    orders = await getData(`orders`);
  } catch (error) {
    console.error('Failed to fetch orders:', error);
    orders = null;
  }

  return (
    <>
      <DashboardClient data={orders?.data} />
    </>
  );
}
