// /app/api/likes/route.ts
import db from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

// Get all likes/dislikes with search, advanced filter, and pagination
export async function GET(request) {
  const { search, page = 1, pageSize = 10, filter } = request.url;

  const filters = {};

  // Apply search if present
  if (search) {
    filters.productId = { contains: search }; // Searching by productId
  }

  // Apply advanced filters (like 'isLike' field and date range, etc.)
  if (filter) {
    const parsedFilter = JSON.parse(filter);
    if (parsedFilter.isLike !== undefined) {
      filters.isLike = parsedFilter.isLike;
    }
    if (parsedFilter.dateRange) {
      filters.createdAt = {
        gte: new Date(parsedFilter.dateRange.startDate),
        lte: new Date(parsedFilter.dateRange.endDate),
      };
    }
  }

  const totalLikes = await db.like.count({ where: filters });
  const likes = await db.like.findMany({
    where: filters,
    skip: (page - 1) * pageSize, // Pagination: Skip the previous page's results
    take: pageSize, // Limit results to pageSize
    orderBy: { createdAt: "desc" }, // Ordering by created date (descending)
  });

  return NextResponse.json({
    data: likes,
    total: totalLikes,
    currentPage: page,
    totalPages: Math.ceil(totalLikes / pageSize),
  });
}


// Input validation schema using Zod
const LikeInputSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  productId: z.string().optional(),
  blogId: z.string().min(1, "Blog ID is required"),
  commentId: z.string().optional(),
  isLike: z.boolean(), // true for like, false for dislike
});

export async function POST(request) {
  try {
    // Parse and validate the request body
    const body = await request.json();
    const validatedData = LikeInputSchema.parse(body);

    const { userId, blogId, isLike } = validatedData;

    // Check if the like/dislike already exists for this user and entity
    const existingLike = await db.like.findFirst({
      where: {
        userId,
        blogId,
      },
    });

    // If a like/dislike already exists, update it
    if (existingLike) {
      const updatedLike = await db.like.update({
        where: { id: existingLike.id },
        data: {
          isLike, // Update the like/dislike status
        },
      });
      return NextResponse.json(updatedLike);
    }

    // If no existing like/dislike, create a new one
    const newLike = await db.like.create({
      data: {
        userId,
        blogId,
        isLike,
      },
    });

    return NextResponse.json(newLike);

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
