import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(req) {
  try {
    // Parse the query parameters from the request URL
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    // Validate the userId
    if (!userId) {
      return NextResponse.json({ message: "User ID is required" }, { status: 400 });
    }

    // Fetch the wishlist items for the user
    const wishlistItems = await db.wishlist.findMany({
      where: { userId },
      include: {
        product: true, // Assuming `product` is a relation in the wishlist model
      },
    });

    // Check if no wishlist items exist
    if (!wishlistItems || wishlistItems.length === 0) {
      return NextResponse.json({ message: "No items in wishlist" }, { status: 404 });
    }

    // Return the wishlist items
    return NextResponse.json({ wishlistItems }, { status: 200 });
  } catch (error) {
    // Catch any errors and return a 500 response
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  const { userId, productId } = await req.json();

  try {
    // Ensure the userId and productId are valid
    if (!userId || !productId) {
      return NextResponse.json({ message: "Log in to start adding items to your Wishlist!" }, { status: 400 });
    }

    // Add to Wishlist
    const existingWishlistItem = await db.wishlist.findFirst({
      where: { userId, productId }
    });

    if (existingWishlistItem) {
      return NextResponse.json({ message: "Product already in wishlist" }, { status: 400 });
    }

    const wishlistItem = await db.wishlist.create({
      data: {
        userId,
        productId,
      },
    });

    return NextResponse.json({ message: "Product added to wishlist", wishlistItem }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}
