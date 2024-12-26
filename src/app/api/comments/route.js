import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { search, page = 1, pageSize = 10, isApproved, blogId, productId, userId } = Object.fromEntries(request.nextUrl.searchParams);

  const filters = {};
  if (isApproved !== undefined) filters.isApproved = isApproved === "true";
  if (blogId) filters.blogId = blogId;
  if (productId) filters.productId = productId;
  if (userId) filters.userId = userId;

  const comments = await db.comment.findMany({
    where: {
      AND: [
        filters,
        {
          OR: [
            { content: { contains: search, mode: "insensitive" } },
            { blog: { title: { contains: search, mode: "insensitive" } } },
            { product: { productTitle: { contains: search, mode: "insensitive" } } },
          ],
        },
      ],
    },
    skip: (page - 1) * pageSize,
    take: parseInt(pageSize),
    include: {
      user: true,
      blog: true,
      product: true,
      // parent: true,
      // categories: true,
    },
  });

  const totalComments = await db.comment.count({
    where: {
      AND: [
        filters,
        {
          OR: [
            { content: { contains: search, mode: "insensitive" } },
            { blog: { title: { contains: search, mode: "insensitive" } } },
            { product: { productTitle: { contains: search, mode: "insensitive" } } },
          ],
        },
      ],
    },
  });

  return NextResponse.json({
    data: comments,
    pagination: {
      total: totalComments,
      page: parseInt(page),
      pageSize: parseInt(pageSize),
      totalPages: Math.ceil(totalComments / pageSize),
    },
  });
}


export async function POST(request) {
  try {
    const { blogId, userId, content, parentId } = await request.json();

    // Validate required fields
    if (!blogId || !userId || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Ensure the blog exists
    const existingBlog = await db.blog.findUnique({
      where: { id: blogId },
    });
    if (!existingBlog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // Ensure the user exists
    const existingUser = await db.user.findUnique({
      where: { id: userId },
    });
    if (!existingUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // If parentId is provided, ensure the parent comment exists
    let parentComment = null;
    if (parentId) {
      parentComment = await db.comment.findUnique({
        where: { id: parentId },
      });
      if (!parentComment) {
        return NextResponse.json({ error: "Parent comment not found" }, { status: 404 });
      }
    }

    // Create the new comment
    const newComment = await db.comment.create({
      data: {
        content,
        isApproved: false, // For moderation
        blog: {
          connect: { id: blogId }, // Link comment to an existing blog
        },
        user: {
          connect: { id: userId }, // Link comment to an existing user
        },
        parent: parentId ? { connect: { id: parentId } } : undefined, // Link to parent comment if provided
      },
    });

    return NextResponse.json(
      { message: "Comment added successfully", comment: newComment },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating comment:", error.message || error);
    return NextResponse.json({ error: "Failed to add comment" }, { status: 500 });
  }
}