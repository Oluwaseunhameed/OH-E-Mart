"use client";

import { useState } from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { format } from "date-fns"; // to format the createdAt date for months

// Process data to aggregate sales per month
const getSalesData = (data) => {
  const monthlySales = {};

  data.forEach((order) => {
    const month = format(new Date(order.createdAt), "MMMM");
    if (monthlySales[month]) {
      monthlySales[month] += order.grandTotal;
    } else {
      monthlySales[month] = order.grandTotal;
    }
  });

  return Object.keys(monthlySales).map((month) => ({
    name: month,
    Sales: monthlySales[month],
  }));
};

const LineChartComponent = ({ data = [] }) => {
  const [selectedDataset, setSelectedDataset] = useState("Sales");
  const salesData = getSalesData(data); // Use the processed sales data from the passed prop

  return (
    <div className="bg-white dark:bg-custom-gray-600 p-5 rounded-lg">
      <h2 className="text-gray-500 dark:text-white text-xl font-semibold mb-4">Monthly Sales</h2>
      
      {/* Toggle Buttons for Sales */}
      <div className="flex space-x-4 mb-4">
        <span
          onClick={() => setSelectedDataset("Sales")}
          className={`cursor-pointer font-bold ${
            selectedDataset === "Sales" ? "text-red-500" : "text-gray-500 dark:text-white"
          }`}
        >
          Sales
        </span>
      </div>
      
      {/* Responsive Line Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={salesData}>
          <CartesianGrid stroke="#444" strokeDasharray="5 5" />
          <XAxis dataKey="name" stroke="#bbb9b9" />
          <YAxis stroke="#bbb9b9" />
          <Tooltip />
          <Legend />
          
          {/* Render Line based on selectedDataset */}
          <Line
            type="monotone"
            dataKey={selectedDataset}
            stroke={selectedDataset === "Sales" ? "#FF6384" : "#36A2EB"}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;

