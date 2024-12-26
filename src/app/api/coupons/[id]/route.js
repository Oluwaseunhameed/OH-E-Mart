import db from "@/lib/db";
import { NextResponse } from "next/server";

// GET /api/coupons/:id
// Purpose: Retrieve a specific coupon by ID.
// Request
// * Method: GET
// * Endpoint: /api/coupons/64db39f81234567890123456
// Response
// * Status Code: 200
// * Sample Response Body:
// {
//   "id": "64db39f81234567890123456",
//   "title": "10% Off Summer Sale",
//   "couponCode": "SUMMER10",
//   "expiryDate": "2024-12-31T23:59:59.999Z",
//   "discountAmount": 10,
//   "discountType": "PERCENTAGE",
//   "isPublished": true,
//   "createdAt": "2024-01-01T12:00:00.000Z",
//   "updatedAt": "2024-01-01T12:00:00.000Z"
// }

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const coupon = await db.coupon.findUnique({ where: { id } });

    if (!coupon) {
      return NextResponse.json(
        { message: "Coupon not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(coupon);
  } catch (error) {
    console.error("Error fetching coupon:", error.message);
    return NextResponse.json(
      { message: "Failed to fetch coupon", error: error.message },
      { status: 500 }
    );
  }
}

// PUT /api/coupons/:id
// Purpose: Update a specific coupon by ID.
// Request
// * Method: PUT
// * Endpoint: /api/coupons/64db39f81234567890123456
// Request Body
// {
//   "title": "15% Off Summer Sale",
//   "couponCode": "SUMMER15",
//   "expiryDate": "2024-12-15T23:59:59.999Z",
//   "discountAmount": 15,
//   "discountType": "PERCENTAGE",
//   "isPublished": false
// }
// Response
// * Status Code: 200
// * Sample Response Body:
// {
//   "id": "64db39f81234567890123456",
//   "title": "15% Off Summer Sale",
//   "couponCode": "SUMMER15",
//   "expiryDate": "2024-12-15T23:59:59.999Z",
//   "discountAmount": 15,
//   "discountType": "PERCENTAGE",
//   "isPublished": false,
//   "createdAt": "2024-01-01T12:00:00.000Z",
//   "updatedAt": "2024-10-01T12:15:00.000Z"
// }

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, couponCode, expiryDate, discountAmount, discountType, isPublished } = body;

    const updatedCoupon = await db.coupon.update({
      where: { id },
      data: {
        title,
        couponCode,
        expiryDate: expiryDate ? new Date(expiryDate) : undefined,
        discountAmount,
        discountType,
        isPublished,
      },
    });

    return NextResponse.json(updatedCoupon);
  } catch (error) {
    console.error("Error updating coupon:", error.message);
    return NextResponse.json(
      { message: "Failed to update coupon", error: error.message },
      { status: 500 }
    );
  }
}

// DELETE /api/coupons/:id
// Purpose: Delete a coupon by ID.
// Request
// * Method: DELETE
// * Endpoint: /api/coupons/64db39f81234567890123456
// Response
// * Status Code: 204
// * Sample Response Body: No content returned for successful deletion.

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const deletedCoupon = await db.coupon.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: "Coupon deleted successfully", coupon: deletedCoupon }
    );
  } catch (error) {
    console.error("Error deleting coupon:", error.message);
    return NextResponse.json(
      { message: "Failed to delete coupon", error: error.message },
      { status: 500 }
    );
  }
}