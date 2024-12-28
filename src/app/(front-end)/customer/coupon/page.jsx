import Breadcrumbs from '@/components/backoffice/Breadcrumbs';
import CustomCard from '@/components/frontend/CustomCard';
import { authOptions } from '@/lib/authOptions';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

// const orders = [
//   {
//     image: 'https://via.placeholder.com/100', // Replace with an actual image URL
//     title: "STANDARD 12'' RECHARGEABLE TABLE FAN FRCT-30-A1",
//     orderNumber: '1663234462',
//     status: 'Delivered',
//     date: '03-03-2023',
//   },
//   {
//     image: 'https://via.placeholder.com/100', // Replace with an actual image URL
//     title: 'Professional Rechargeable Hair Clipper',
//     orderNumber: '1419984322',
//     variation: '1',
//     status: 'Delivered',
//     date: '30-01-2023',
//   },
// ];

export default async function page() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login")
  }
  return (
    <div className="p-4 dark:bg-custom-gray-800 bg-white">
      <div className="dosis flex items-center justify-between">
        <h1 className="text-xl font-bold mb-4 dark:text-white pt-4">My Coupon</h1>
        <Breadcrumbs px="px-4" className="mt-0" textColor="text-blue-800 dark:text-blue-300"/>
      </div>
      {/* <div className="min-h-screen">
        <div className="space-y-4">
          {orders.map((order, index) => (
            <CustomCard key={index} {...order} />
          ))}
        </div>
      </div> */}
    </div>
  );
}
