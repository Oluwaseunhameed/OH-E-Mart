// File: /app/api/orders/[userId]/route.js

import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { userId } = await params;

  try {
    // Validate userId
    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    // Fetch orders for the user
    const orders = await db.order.findMany({
      where: {
        userId: userId, // Match the userId
      },
      include: {
        orderItems: {
          include: {
            product: true, // Include product details in each order item
          },
        },
        coupon: true, // Include coupon details if any
        shippingAddress: true, // Include shipping address details
      },
    });

    // If no orders are found
    if (!orders || orders.length === 0) {
      return NextResponse.json(
        { message: "No orders found for this user." },
        { status: 404 }
      );
    }

    // Respond with the fetched data
    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error.message || error);

    // Handle errors gracefully
    return NextResponse.json(
      { error: "An error occurred while fetching orders." },
      { status: 500 }
    );
  }
}
