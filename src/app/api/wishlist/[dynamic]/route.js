// pages/api/wishlist/[userId].ts

import { NextResponse } from "next/server";
import db from "@/lib/db"; // Make sure your Prisma client is correctly set up
import { ObjectId } from "mongodb";

export async function GET(request, { params }) {
  try {

    const { dynamic } = await params;

    if (!dynamic) {
      return NextResponse.json(
        { message: "Please provide a user ID or wishlist ID." },
        { status: 400 }
      );
    }

    // Determine if `dynamic` is an ID or userId
    const isId = /^[a-zA-Z0-9]+$/.test(dynamic); // Check if it's a valid ObjectId-like string
    const identifier = isId
      ? { id: dynamic } // Treat as ID if valid
      : { userId: dynamic }; // Otherwise, treat as userId

    // Retrieve the user along with their wishlist and related data
    const user = await db.user.findUnique({
      where: {id: new ObjectId(identifier.userId)},
      include: {
        Wishlist: {
          include: {
            product: {
              include: {
                categories: true, // Include product categories
                vendors: true, // Include product vendors
                reviews: true, // Include product reviews
                comments: true, // Include product comments
              },
            },
          },
        },
        vendorProfile: true, // Include associated vendor profile if present
        products: true, // Include all associated products
        reviews: true, // Include user reviews
        shippingAddresses: true, // Include user shipping addresses
      },
    });

    // If the user doesn't exist, return a 404 response
    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // Return the user data, including wishlist and associated entities
    return NextResponse.json(
      { user },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching wishlist data:", error.message || error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}


export async function DELETE(req, { params }) {
  const { dynamic } = await params;
  console.log("SHOW DYNAMIC ========= ", dynamic)

  if (!dynamic) {
    return NextResponse.json(
      { message: "Please provide a user ID or wishlist ID." },
      { status: 400 }
    );
  }

  // Determine if `dynamic` is an ID or userId
  const isId = /^[a-zA-Z0-9]+$/.test(dynamic); // Check if it's a valid ObjectId-like string
  const identifier = isId
    ? { id: dynamic } // Treat as ID if valid
    : { userId: dynamic }; // Otherwise, treat as userId

  console.log("SHOW DYNAMIC ========= ", identifier)
  try {
    // Ensure the wishlist item exists
    const wishlistItem = await db.wishlist.findUnique({
      where: {id: new ObjectId(identifier.id)},
    });

    if (!wishlistItem) {
      return NextResponse.json({ message: "Wishlist item not found" }, { status: 404 });
    }

    // Delete the wishlist item
    await db.wishlist.delete({
      where: {id: new ObjectId(identifier.id)},
    });

    return NextResponse.json({ message: "Wishlist item removed" }, { status: 200 });
  } catch (error) {
    console.error("Error deleting wishlist data:", error.message || error);
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}
