import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import { authOptions } from '@/lib/authOptions';
import { getServerSession } from 'next-auth';
import { getData } from '@/lib/getData';
import OrderClient from '@/components/frontend/order/OrderClient';

export default async function page() {
  const session = await getServerSession(authOptions);

  // If no session or user ID is found, return a fallback UI or an error message
  if (!session?.user?.id) {
    return (
      <div className="p-4">
        <p className="text-red-500">You need to be logged in to view your order.</p>
      </div>
    );
  }

  let userOrder;
  try {
    userOrder = await getData(`orders/user/${session.user.id}`);
  } catch (error) {
    console.error('Failed to fetch user order:', error);
    userOrder = null;
  }

  return (
    <div className="p-4">
      <div className="dosis flex items-center justify-between">
        <h1 className="text-2xl font-bold mb-4 dark:text-white pt-4">My Order</h1>
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>

      {/* Check if the userOrder exists, if not display a message */}
      {userOrder ? (
        <OrderClient userOrder={userOrder} />
      ) : (
        <div className="text-center text-gray-500">
          <p>No orders found.</p>
          <p className="mt-2 text-sm">You haven’t placed any orders yet. Please check back later or make an order.</p>
        </div>
      )}
    </div>
  );
}
