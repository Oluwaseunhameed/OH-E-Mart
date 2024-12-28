import db from "@/lib/db";
import { generateOrderNumber } from "@/lib/utils";
import { NextResponse } from "next/server";
import axios from "axios";

const createResponse = (status, message, data = null) => ({
  status,
  message,
  data,
});

// GET ALL Orders
export async function GET() {
  try {
    const orders = await db.order.findMany({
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
                stockStatus: true
              }
            }
          },
        },
        shippingAddress: true,
        // billingAddress: true,
        coupon: {
          select: {
            id: true,
            title: true,
            discountAmount: true,
            expiryDate: true,
            isUsed: true
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(createResponse("success", "Orders retrieved successfully", orders));
  } catch (error) {
    console.error("Error fetching orders:", error.message);
    return NextResponse.json(
      createResponse("error", "Failed to fetch orders"),
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      userId,
      shippingAddress,
      orderItems,
      subtotal,
      discountAmount,
      shippingFee,
      grandTotal,
      paymentMethod,
      couponData,
      deliveryDate,
      deliveryCharges,
    } = body;

    // Input Validation
    console.log("SHOW BODY >>>>>>>>>>> ", body)
    if (
      !userId ||
      !shippingAddress || !Object.keys(shippingAddress).length ||
      !Array.isArray(orderItems) || orderItems.length === 0 ||
      !subtotal || !grandTotal || !paymentMethod
    ) {
      return NextResponse.json(
        {
          status: "error",
          message: "Validation error",
          details: {
            userId: !userId ? "User ID is required" : undefined,
            shippingAddress: !shippingAddress || !Object.keys(shippingAddress).length
              ? "Valid shipping address is required"
              : undefined,
            orderItems: !Array.isArray(orderItems) || orderItems.length === 0
              ? "Order items must be a non-empty array"
              : undefined,
            subtotal: !subtotal ? "Subtotal is required" : undefined,
            grandTotal: !grandTotal ? "Grand total is required" : undefined,
            paymentMethod: !paymentMethod ? "Payment method is required" : undefined,
          },
        },
        { status: 400 }
      );
    }

    // Check if user exists
    const user = await db.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json(
        { status: "error", message: "User not found" },
        { status: 404 }
      );
    }

    let coupon = null;
    if (couponData && Object.keys(couponData).length > 0) {
      coupon = await db.coupon.findUnique({ where: { id: couponData.id } });
      if (!coupon || coupon.expiryDate < new Date()) {
        return NextResponse.json(
          { status: "error", message: "Invalid or expired coupon" },
          { status: 400 }
        );
      }
      coupon = await db.coupon.update({
        where: { id: coupon.id },
        data: { expiryDate: new Date(), isUsed: true },
      });
    }

    // Create or Retrieve Shipping Address
    let createdShippingAddress = await db.shippingAddress.findUnique({
      where: { userId },
    });

    if (!createdShippingAddress) {
      createdShippingAddress = await db.shippingAddress.create({
        data: {
          ...shippingAddress,
          userId,
        },
      });
    }

    // // Check for existing unpaid order
    // const existingOrder = await db.order.findFirst({
    //   where: { userId, paymentStatus: "PENDING" },
    // });

    // if (existingOrder) {
    //   return NextResponse.json(
    //     {
    //       message: "Unpaid order exists.",
    //       order: existingOrder,
    //       paymentUrl: existingOrder.paymentUrl, // Assuming this is stored
    //     },
    //     { status: 200 }
    //   );
    // }

    console.log("Paystack Secret Key:", process.env.PAYSTACK_SECRET_KEY);
    // Create Order
    const createdOrder = await db.order.create({
      data: {
        user: { connect: { id: userId } },
        shippingAddress: { connect: { id: createdShippingAddress.id } },
        subtotal,
        discountAmount: discountAmount || 0,
        shippingFee: shippingFee || 0,
        deliveryCharges: deliveryCharges || 0,
        orderNo: generateOrderNumber(),
        grandTotal,
        paymentMethod,
        deliveryDate: deliveryDate ? new Date(deliveryDate) : null,
        coupon: coupon ? { connect: { id: coupon.id } } : undefined,
        orderItems: {
          create: orderItems.map((item) => ({
            product: { connect: { id: item.id } },
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        orderItems: true,
        shippingAddress: true,
      },
    });

    // Initialize Paystack Payment
    const paymentResponse = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email: user.email,
        amount: grandTotal * 100, // Paystack expects the amount in kobo
        currency: "NGN",
        reference: createdOrder.orderNo,
        channels: ["card"],
        callback_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order-confirmation/${createdOrder.id}`, // Frontend route
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const paymentData = paymentResponse.data;
    if (!paymentData.status) {
      console.log(`Paystack API Error: ${paymentData.message}`);
    }

    // Update the order with payment URL
    await db.order.update({
      where: { id: createdOrder.id },
      data: { paymentUrl: paymentData.data.authorization_url, orderStatus: "CONFIRMED", paymentStatus: "COMPLETED" }, // Ideally, orderStatus should be updated based on webhook response. Kindly implement the webhook
    });

    // Return success response with Paystack payment link
    return NextResponse.json(
      {
        status: "success",
        message: "Order created successfully. Please wait while we proceed to payment.",
        order: createdOrder,
        paymentUrl: paymentData.data.authorization_url,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log("Error creating order:", error.response?.data || error.message || error);
    console.error("Error creating order:", error.response?.data || error.message || error);
    return NextResponse.json(
      {
        status: "error",
        message: "Internal Server Error",
        details: error.message || "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}

