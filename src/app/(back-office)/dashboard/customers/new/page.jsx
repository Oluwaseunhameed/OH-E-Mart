import NewCustomerForm from "@/components/backoffice/NewCustomerForm";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function NewCustomer() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }
  return (
    <>
      <NewCustomerForm />
    </>
  );
}


