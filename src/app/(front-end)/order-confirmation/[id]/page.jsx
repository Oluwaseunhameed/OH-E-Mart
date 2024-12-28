
import Heading from '@/components/backoffice/Heading';
import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import OrderConfirmationClient from '@/components/frontend/order/OrderConfirmationClient';
import { getData } from '@/lib/getData';

export default async function OrderConfirmationPage(context) {
  let order;
  try {
    const { id } = await context.params;
    order = await getData(`orders/${id}`)
  } catch (error) {
    console.log(error)
  }

  return (
    <>
      <div className="dosis flex items-center justify-between py-4 bg-blue-200 dark:bg-blue-900">
        <Heading title="Order Confirmation Page" className="px-4 md:text-sm" textColor="text-gray-800" />
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      <OrderConfirmationClient order={order?.data} />
    </>
  );
}
