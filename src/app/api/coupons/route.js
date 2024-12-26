import db from "@/lib/db";
import { NextResponse } from "next/server";

// POST route to create a new coupon
export async function POST(request) {
  try {
    // Parse request body
    const body = await request.json();
    body.discountType = body.discountType.toUpperCase();
    const { title, couponCode, expiryDate, discountAmount, discountType, isPublished } = body;

    // Validate required fields
    if (!title || !couponCode || !expiryDate || !discountAmount || !discountType) {
      return NextResponse.json(
        { message: "All required fields must be provided." },
        { status: 400 }
      );
    }

    // Validate discountType (must be 'PERCENTAGE' or 'FIXED')
    const validDiscountTypes = ["PERCENTAGE", "FIXED"];
    if (!validDiscountTypes.includes(discountType)) {
      return NextResponse.json(
        { message: `Invalid discountType. Allowed values: ${validDiscountTypes.join(", ")}` },
        { status: 400 }
      );
    }

    // Check if the coupon code already exists
    const existingCoupon = await db.coupon.findUnique({
      where: { couponCode },
    });

    if (existingCoupon) {
      return NextResponse.json(
        { message: "Coupon code already exists. Please use a unique code." },
        { status: 409 }
      );
    }

    // Create the new coupon
    const newCoupon = await db.coupon.create({
      data: {
        title,
        couponCode,
        expiryDate: new Date(expiryDate),
        discountAmount: parseFloat(discountAmount),
        discountType,
        isPublished: isPublished || false,
      },
    });

    return NextResponse.json(newCoupon, { status: 201 });
  } catch (error) {
    console.error("Error creating coupon:", error.message || error);
    return NextResponse.json(
      { message: "Failed to create coupon", error: error.message },
      { status: 500 }
    );
  }
}

// GET - Fetch all coupons
export async function GET() {
  try {
    // Fetch all coupons from the database
    const coupons = await db.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(coupons, { status: 200 });
  } catch (error) {
    console.error("Error retrieving coupons:", error.message || error);
    return NextResponse.json(
      { message: "Failed to retrieve coupons", error: error.message },
      { status: 500 }
    );
  }
}



