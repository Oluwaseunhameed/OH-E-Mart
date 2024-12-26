// app/api/coupon/validate/route.js
import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { couponCode } = body;
    console.log("Where are you ++++++++ ", couponCode)

    if (!couponCode) {
        return NextResponse.json(
            { message: "Coupon code is required." },
            { status: 400 }
        );
    }

    // Connect to the database
    const coupon = await db.coupon.findUnique({
        where: { couponCode },
    });

    // Check if the coupon exists
    if (!coupon) {
        return NextResponse.json(
            { message: "Invalid coupon code." },
            { status: 404 }
        );
    }

    // Check if the coupon has expired
    const currentDate = new Date();
    if (new Date(coupon.expiryDate) < currentDate) {
        return NextResponse.json(
            { message: "Coupon has expired." },
            { status: 410 }
        );
    }

    // Return coupon details if valid
    return NextResponse.json(
        {
            message: "Coupon applied",
            coupon: {
                id: coupon.id,
                title: coupon.title,
                discountAmount: coupon.discountAmount,
                discountType: coupon.discountType,
                expiryDate: coupon.expiryDate,
            },
        },
        { status: 200 }
    );
  } catch (error) {
    console.error("Error validating coupon:", error);
    return NextResponse.json(
        { message: "An error occurred while validating the coupon." },
        { status: 500 }
    );
  }
}
