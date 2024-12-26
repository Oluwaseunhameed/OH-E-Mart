import db from "@/lib/db";
import { NextResponse } from "next/server";

// 2. POST /api/banners
// Creates a new banner.
// Sample Request:
// POST /api/banners
// Content-Type: application/json

// {
//   "urlName": "new-banner",
//   "url": "https://example.com/new",
//   "imageDescription": "A new banner for promotions",
//   "imageUrl": "https://example.com/images/new.jpg",
//   "isPublished": true
// }

// Sample Response:
// {
//   "id": "64d9fbd19d1b084c402e58b3",
//   "urlName": "new-banner",
//   "url": "https://example.com/new",
//   "imageDescription": "A new banner for promotions",
//   "imageUrl": "https://example.com/images/new.jpg",
//   "isPublished": true,
//   "createdAt": "2024-11-30T12:00:00.000Z",
//   "updatedAt": "2024-11-30T12:00:00.000Z"
// }
export async function POST(request) {
  try {
    // Parse incoming request JSON
    const { urlName, url, imageDescription, imageUrl, isPublished } = await request.json();

    // Input validation (ensure required fields are provided)
    if (!urlName || !url || !imageDescription || !imageUrl) {
      return NextResponse.json(
        { message: "Missing required fields: urlName, url, imageDescription, or imageUrl" },
        { status: 400 }
      );
    }

    // Create new banner in the database
    const newBanner = await db.banner.create({
      data: {
        urlName,
        url,
        imageDescription,
        imageUrl,
        isPublished: isPublished ?? true, // default to true if isPublished is not provided
      },
    });

    console.log("New banner created:", newBanner);
    return NextResponse.json(newBanner, { status: 201 });
  } catch (error) {
    console.error("Error creating banner:", error.message || error);
    return NextResponse.json(
      { message: "Failed to create banner", error: error.message || error },
      { status: 500 }
    );
  }
}

// 1. GET /api/banners
// Retrieves all banners with support for search, advanced filtering, and pagination.

// Sample Request:
// GET /api/banners?search=promo&isPublished=true&page=1&limit=5
// Sample Response:
// {
//   "data": [
//     {
//       "id": "64d9fbd19d1b084c402e58b2",
//       "urlName": "promo-banner",
//       "url": "https://example.com/promo",
//       "imageDescription": "Promotional banner",
//       "imageUrl": "https://example.com/images/promo.jpg",
//       "isPublished": true,
//       "createdAt": "2024-01-01T12:00:00.000Z",
//       "updatedAt": "2024-01-02T12:00:00.000Z"
//     }
//   ],
//   "total": 1,
//   "page": 1,
//   "limit": 5
// }
export async function GET(request) {
  try {
    // Optional query parameters for pagination and filtering
    const { page = 1, limit = 10, isPublished } = request.nextUrl.searchParams;

    // Convert page and limit to integers
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);

    // Input validation for pagination
    if (isNaN(pageNumber) || pageNumber < 1 || isNaN(limitNumber) || limitNumber < 1) {
      return NextResponse.json(
        { message: "Invalid pagination parameters. 'page' and 'limit' must be positive integers." },
        { status: 400 }
      );
    }

    // Querying banners, with optional filters
    const banners = await db.banner.findMany({
      where: {
        ...(isPublished ? { isPublished: isPublished === 'true' } : {}), // Optional filter by 'isPublished'
      },
      orderBy: { createdAt: "desc" },
      skip: (pageNumber - 1) * limitNumber, // Pagination skip
      take: limitNumber, // Pagination limit
    });
    return NextResponse.json(banners, { status: 200 });
  } catch (error) {
    console.error("Error fetching banners:", error.message || error);
    return NextResponse.json(
      { message: "Failed to fetch banners", error: error.message || error },
      { status: 500 }
    );
  }
}

// Get a single banner by ID
export async function GET_BY_ID(request, { params }) {
  const { id } = params;

  try {
    const banner = await db.banner.findUnique({ where: { id } });

    if (!banner) {
      return NextResponse.json({ message: "Banner not found" }, { status: 404 });
    }

    return NextResponse.json(banner);
  } catch (error) {
    console.error("Error fetching banner:", error.message || error);
    return NextResponse.json(
      { message: "Failed to fetch banner", error: error.message || error },
      { status: 500 }
    );
  }
}

// Update a banner by ID
export async function PUT(request, { params }) {
  const { id } = params;

  try {
    const { urlName, url, imageDescription, imageUrl, isPublished } = await request.json();

    const updatedBanner = await db.banner.update({
      where: { id },
      data: {
        urlName,
        url,
        imageDescription,
        imageUrl,
        isPublished,
      },
    });

    console.log("Banner updated:", updatedBanner);
    return NextResponse.json(updatedBanner);
  } catch (error) {
    console.error("Error updating banner:", error.message || error);
    return NextResponse.json(
      { message: "Failed to update banner", error: error.message || error },
      { status: 500 }
    );
  }
}

// Delete a banner by ID
export async function DELETE(request, { params }) {
  const { id } = params;

  try {
    await db.banner.delete({ where: { id } });

    console.log("Banner deleted with ID:", id);
    return NextResponse.json({ message: "Banner deleted successfully" });
  } catch (error) {
    console.error("Error deleting banner:", error.message || error);
    return NextResponse.json(
      { message: "Failed to delete banner", error: error.message || error },
      { status: 500 }
    );
  }
}
