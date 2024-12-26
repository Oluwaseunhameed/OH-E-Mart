import Heading from "@/components/backoffice/Heading";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { getData } from "@/lib/getData";
import MarketClient from "@/components/frontend/MarketClient";

export default async function Page(context) {
  let market;
  try {
    const { slug } = await context.params;
    market = await getData(`markets/${slug}`)
  } catch (error) {
    console.log(error)
  }

  return (
    <>
      {/* Header Section */}
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Market Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <div data-aos="zoom-in">
        <MarketClient market={market?.data}/>
      </div>
    </>
  );
}
