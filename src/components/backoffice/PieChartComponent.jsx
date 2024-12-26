"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Process data to aggregate product sales
const getProductSalesData = (orderData) => {
  const productSales = {};

  orderData.forEach((order) => {
    order.orderItems.forEach((item) => {
      const productName = item.product.productTitle;
      const quantity = item.quantity;
      if (productSales[productName]) {
        productSales[productName] += quantity;
      } else {
        productSales[productName] = quantity;
      }
    });
  });

  return Object.keys(productSales).map((product) => ({
    name: product,
    value: productSales[product],
  }));
};

const COLORS = ["#36A2EB", "#FF6384", "#4BC0C0", "#9966FF"];

const PieChartComponent = ({ orderData = [] }) => {
  const data = getProductSalesData(orderData); // Process data to get product sales data

  return (
    <div className="bg-white dark:bg-custom-gray-600 p-5 rounded-lg">
      <h2 className="text-gray-500 dark:text-white text-xl font-semibold mb-6">Best Selling Products</h2> {/* Adjusted margin-bottom */}
      <ResponsiveContainer width="100%" height={350}> {/* Increased height for more space */}
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} label> {/* Increased outerRadius */}
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChartComponent;
