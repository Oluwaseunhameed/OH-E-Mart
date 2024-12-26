import db from "@/lib/db";
import { NextResponse } from "next/server";

// API Endpoint for searching products
export async function GET(req) {
  try {
    const { searchQuery, categoryId } = Object.fromEntries(new URL(req.url).searchParams);

    // Validate searchQuery
    if (!searchQuery || searchQuery.length < 3) {
      return NextResponse.json(
        { error: "Search query must be at least 3 characters long." },
        { status: 400 }
      );
    }

    // Build the query
    let products;

    if (categoryId) {
      // Search within a specific category
      products = await db.product.findMany({
        where: {
          isPublished: true,
          categories: {
            some: {
              category: {
                id: categoryId, // Match the specific category ID
              },
            },
          },
          OR: [
            {
              productTitle: {
                contains: searchQuery, // Perform a case-insensitive search
                mode: "insensitive",
              },
            },
            {
              productShortDesc: {
                contains: searchQuery, // Perform a case-insensitive search
                mode: "insensitive",
              },
            },
          ],
        },
        select: {
          id: true,
          productTitle: true,
          productPriceBfDisc: true,
          productSalePriceDisc: true,
          slug: true,
          imageUrls: true,
          categories: {
            select: {
              category: {
                select: {
                  id: true,
                },
              },
            },
          },
        },
      });
    } else {
      // General search across all categories
      products = await db.product.findMany({
        where: {
          isPublished: true,
          OR: [
            {
              productTitle: {
                contains: searchQuery,
                mode: "insensitive",
              },
            },
            {
              productShortDesc: {
                contains: searchQuery,
                mode: "insensitive",
              },
            },
          ],
        },
        select: {
          id: true,
          productTitle: true,
          slug: true,
          imageUrls: true,
          categories: {
            select: {
              category: {
                select: {
                  id: true,
                },
              },
            },
          },
        },
      });
    }

    // Ensure the products array is included in the response
    return NextResponse.json({
      success: true,
      products: products || [], // Fallback to an empty array if no products are found
    });
  } catch (error) {
    console.error("Error searching products:", error.message || error);
    return NextResponse.json(
      { error: "An error occurred while searching for products." },
      { status: 500 }
    );
  }
}

// GET /api/search-products?searchQuery=phone&categoryId=12345
// GET /api/search-products?searchQuery=phone
