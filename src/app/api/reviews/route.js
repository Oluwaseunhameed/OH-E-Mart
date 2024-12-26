// app/api/reviews/route.js

import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { userId, productId, orderId, rating, comment } = body;

    // Validation
    if (!userId || !productId || !orderId || !rating) {
      return NextResponse.json(
        { message: "All required fields (userId, productId, orderId, rating) must be provided." },
        { status: 400 }
      );
    }

    // Check if the user has already reviewed this product
    const existingReview = await db.review.findFirst({
      where: {
        userId,
        productId,
      },
    });

    if (existingReview) {
      return NextResponse.json(
        { message: "You have already reviewed this product." },
        { status: 400 }
      );
    }

    // Create review
    const newReview = await db.review.create({
      data: {
        userId,
        productId,
        orderId,
        rating,
        comment,
        isApproved: false, // Default to not approved
      },
    });

    return NextResponse.json(
      { message: "Review created successfully.", review: newReview },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating review:", error);
    return NextResponse.json(
      { message: "An error occurred while creating the review." },
      { status: 500 }
    );
  }
}


export async function GET() {
  try {
    // Fetch all reviews with related data
    const reviews = await db.review.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        product: {
          select: { id: true, productTitle: true, slug: true },
        },
        order: {
          select: { id: true, orderNo: true, grandTotal: true },
        },
        vendorProfile: {
          select: { id: true }
        }
      },
      orderBy: {
        createdAt: "desc", // Sort by most recent
      },
    });

    return NextResponse.json(
      { message: "Reviews fetched successfully.", reviews },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching reviews:", error.message || error);
    return NextResponse.json(
      { message: "An error occurred while fetching reviews." },
      { status: 500 }
    );
  }
}
