
import { getData } from "@/lib/getData";
import OrderDetailsClient from "@/components/frontend/order/OrderDetailsClient"
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";

export default async function OrderDetailsPage(context) {
  let orderDetails;
  try {
    const { orderId } = await context.params;
    orderDetails = await getData(`orders/${orderId}`)
  } catch (error) {
    console.log(error)
  }

  return (
    <div className="p-4">
      <div className="dosis flex items-center justify-between">
        <h1 className="text-2xl font-bold mb-4 dark:text-white pt-4">Order Details</h1>
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <OrderDetailsClient orderDetails={orderDetails?.data}/>
    </div>
  );
}
