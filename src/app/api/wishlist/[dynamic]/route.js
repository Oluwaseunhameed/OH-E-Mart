// pages/api/wishlist/[userId].ts

import { NextResponse } from "next/server";
import db from "@/lib/db"; // Ensure your Prisma client is correctly set up
import { ObjectId } from "mongodb";

export async function GET(request) {
  try {
    // Access dynamic parameter from the URL query
    const { searchParams } = new URL(request.url);
    const dynamic = searchParams.get("dynamic");

    if (!dynamic) {
      return NextResponse.json(
        { message: "Please provide a user ID or wishlist ID." },
        { status: 400 }
      );
    }

    // Determine if `dynamic` is an ID (valid MongoDB ObjectId-like string) or userId
    const isId = /^[a-fA-F0-9]{24}$/.test(dynamic); // MongoDB ObjectId is 24 characters, hex string
    const identifier = isId
      ? { id: dynamic } // Treat as wishlist ID if it's a valid ObjectId
      : { userId: dynamic }; // Otherwise, treat as userId

    let user;

    // Fetch user if dynamic is userId, else fetch wishlist if dynamic is wishlist ID
    if (identifier.userId) {
      // Retrieve the user along with their wishlist and related data
      user = await db.user.findUnique({
        where: { id: new ObjectId(identifier.userId) },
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
    } else {
      // Fetch wishlist item by ID if it's not a userId (i.e., wishlistId)
      user = await db.wishlist.findUnique({
        where: { id: new ObjectId(identifier.id) },
        include: {
          product: true,
        },
      });
    }

    // If the user or wishlist item doesn't exist, return a 404 response
    if (!user) {
      return NextResponse.json(
        { message: "User or wishlist item not found" },
        { status: 404 }
      );
    }

    // Return the user data (or wishlist data)
    return NextResponse.json(
      { user },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching data:", error.message || error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}



export async function DELETE(req, { params }) {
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
