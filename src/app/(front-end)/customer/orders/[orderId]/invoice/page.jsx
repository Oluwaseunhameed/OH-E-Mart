import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import OrderInvoiceClient from "@/components/frontend/order/OrderInvoiceClient";
import { getData } from "@/lib/getData";

export default async function OrderInvoicePage(context) {
  let orderInvoice;
  try {
    const { orderId } = await context.params;
    orderInvoice = await getData(`orders/${orderId}`)
  } catch (error) {
    console.log(error)
  }
  

  return (
    <div className="p-4">
      <div className="dosis flex items-center justify-between">
        <h1 className="text-2xl font-bold mb-4 dark:text-white pt-4">Order Invoice Page</h1>
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <OrderInvoiceClient orderInvoice={orderInvoice?.data}/>
    </div>
  );
}
