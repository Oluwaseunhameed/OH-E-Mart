"use client";

import { useEffect, useState, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Card from "@/components/backoffice/Card";
import Heading from "@/components/backoffice/Heading";
import Heading3 from "@/components/backoffice/Heading3";
import LineChartComponent from "@/components/backoffice/LineChartComponent";
import PieChartComponent from "@/components/backoffice/PieChartComponent";
import CustomDataTable from "@/components/backoffice/CustomDataTable";
import ConfirmationModal from "@/components/backoffice/ConfirmationModal";
import Breadcrumbs from "@/components/backoffice/Breadcrumbs";
import { FaEdit, FaTrash } from "react-icons/fa";
import { headers } from "@/data";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export default function DashboardClient({ data = [] }) {
  const router = useRouter();
  const { data: session } = useSession();

  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!session) router.push("/login");
  }, [session, router]);

  // Restrict access for non-admin users
  if (session?.user?.role !== "ADMIN") return null;

  // Handle delete confirmation
  const handleDeleteClick = (row) => {
    setSelectedRow(row);
    setModalOpen(true);
  };

  const handleConfirmDelete = () => {
    console.log("Deleting row:", selectedRow);
    setModalOpen(false);
  };

  // Compute order statistics
  const stats = useMemo(() => {
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);

    const startOfToday = new Date(now.setHours(0, 0, 0, 0));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    return data.reduce(
      (acc, order) => {
        const orderDate = new Date(order.createdAt);
        const { grandTotal, orderStatus } = order;

        if (orderDate >= startOfToday) acc.todayOrders += grandTotal;
        if (orderDate >= yesterday && orderDate < startOfToday)
          acc.yesterdayOrders += grandTotal;
        if (orderDate >= startOfMonth) acc.thisMonthOrders += grandTotal;

        acc.allTimeSales += grandTotal;
        acc.totalOrders += 1;

        switch (orderStatus) {
          case "PENDING":
            acc.ordersPending += 1;
            break;
          case "PROCESSING":
            acc.ordersProcessing += 1;
            break;
          case "DELIVERED":
            acc.ordersDelivered += 1;
            break;
          default:
            break;
        }

        return acc;
      },
      {
        todayOrders: 0,
        yesterdayOrders: 0,
        thisMonthOrders: 0,
        allTimeSales: 0,
        totalOrders: 0,
        ordersPending: 0,
        ordersProcessing: 0,
        ordersDelivered: 0,
      }
    );
  }, [data]);

  // Row rendering logic
  const renderRow = (row) => [
    row.id,
    row.user.name,
    row.user.email,
    row.orderNo,
    formatPrice(row.grandTotal),
    renderBadge(row.orderStatus),
    renderBadge(row.paymentStatus, true),
    renderActions(row),
  ];

  const renderBadge = (status, isPayment = false) => {
    const colorClasses = {
      PENDING: "bg-yellow-500",
      DELIVERED: "bg-green-600",
      COMPLETED: "bg-green-600",
      PROCESSING: "bg-blue-500",
      DEFAULT: "bg-red-600",
    };

    return (
      <span
        key={`${status}-${isPayment ? "payment" : "order"}`}
        className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
          colorClasses[status] || colorClasses.DEFAULT
        }`}
      >
        {status}
      </span>
    );
  };

  const renderActions = (row) => (
    <div key={`${row.id}-actions`} className="flex space-x-3">
      <Link href={`/orders/update/${row.id}`} className="text-blue-600">
        <FaEdit className="text-lg" />
      </Link>
      <button className="text-red-600" onClick={() => handleDeleteClick(row)}>
        <FaTrash className="text-lg" />
      </button>
    </div>
  );

  return (
    <>
      <Heading title="Dashboard Overview" />
      <Breadcrumbs px="px-6" />
      <div className="px-8 dark:text-white min-h-screen">
        {/* Revenue Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {[
            { key: "today", title: "Today Orders", value: stats.todayOrders, color: "bg-green-500" },
            { key: "yesterday", title: "Yesterday Orders", value: stats.yesterdayOrders, color: "bg-blue-500" },
            { key: "month", title: "This Month", value: stats.thisMonthOrders, color: "bg-orange-500" },
            { key: "sales", title: "All-Time Sales", value: stats.allTimeSales, color: "bg-purple-500" },
          ].map(({ key, title, value, color }) => (
            <Card
              key={key}
              title={title}
              value={formatPrice(value)}
              icon="fa-layer-group"
              backgroundColor={color}
              isRevenueCard
            />
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <LineChartComponent data={data} />
          <PieChartComponent orderData={data} />
        </div>

        {/* Orders Table */}
        <Heading3 title="Orders" />
        <CustomDataTable
          headers={headers}
          data={data}
          keys={data.length > 0 ? Object.keys(data[0]) : []}
          itemsPerPage={8}
          renderRow={renderRow}
        />

        {/* Confirmation Modal */}
        <ConfirmationModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          onConfirm={handleConfirmDelete}
          message="Are you sure you want to delete this record?"
        />
      </div>
    </>
  );
}
