import NewMarketForm from "@/components/backoffice/NewMarketForm"
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function NewMarket() {
  const session = await getServerSession(authOptions);

  if (!session || !["ADMIN", "MODERATOR"].includes(session.user?.role)) {
    return redirect("/");
  }

  // Fetch categories and vendors concurrently
  const CategoriesData = await getData("categories");


  const categoryOptions = CategoriesData?.data.map((category) => ({
    id: category.id,
    label: category.title,
    value: category.title,
  }));

  return (
    <>
      <NewMarketForm categories={categoryOptions} />
    </>
  );
}


