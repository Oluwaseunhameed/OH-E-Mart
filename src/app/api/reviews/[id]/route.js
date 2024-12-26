import db from "@/lib/db";
import { NextResponse } from "next/server";

// GET /api/reviews/:id
export async function GET(req, { params }) {
  const { id } = params;

  try {
    const review = await db.review.findUnique({
      where: { id },
      include: { user: true, product: true },
    });

    if (!review) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }

    return NextResponse.json(review);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch review" }, { status: 500 });
  }
}

// PUT /api/reviews/:id
export async function PUT(req, { params }) {
  const { id } = params;
  const { rating, comment, isApproved } = await req.json();

  try {
    const updatedReview = await db.review.update({
      where: { id },
      data: { rating, comment, isApproved },
    });

    return NextResponse.json(updatedReview);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update review" }, { status: 500 });
  }
}

// DELETE /api/reviews/:id
export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    await db.review.delete({ where: { id } });
    return NextResponse.json({ message: "Review deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete review" }, { status: 500 });
  }
}
