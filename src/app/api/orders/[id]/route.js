import db from "@/lib/db";
import { NextResponse } from "next/server";

const createResponse = (status, message, data = null) => ({
  status,
  message,
  data,
});

export async function GET(req, {params}) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        createResponse("error", "Order ID is required"),
        { status: 400 }
      );
    }

    const order = await db.order.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        orderItems: {
          include: {
            product: {
              select: {
                id: true,
                productTitle: true,
                productPriceBfDisc: true,
                productSalePriceDisc: true,
                imageUrls: true,
                slug: true
              },
            },
          },
        },
        shippingAddress: true,
        reviews: {
          include: {
            user: true,
          }
        },
        coupon: {
          select: {
            id: true,
            title: true,
            discountAmount: true,
            discountType: true,
            isUsed: true
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        createResponse("error", "Order not found"),
        { status: 404 }
      );
    }

    return NextResponse.json(createResponse("success", "Order retrieved successfully", order));
  } catch (error) {
    console.error("Error fetching order:", error.message);
    return NextResponse.json(
      createResponse("error", "Failed to fetch order"),
      { status: 500 }
    );
  }
}


export async function PUT(req, { params }) {
  const { id } = await params;
  const { status, totalAmount } = await req.json();

  const order = await db.order.update({
    where: { id },
    data: { status, totalAmount },
  });
  return NextResponse.json(createResponse("success", "Order updated successfully", order));
}


export async function DELETE(req, { params }) {
  const { id } = await params;

  await db.order.delete({ where: { id } });

  // return NextResponse.json({ success: true, data: order });
  return NextResponse.json(createResponse("success", "Order deleted successfully"));
}
