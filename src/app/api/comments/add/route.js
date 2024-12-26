import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(request) {
  try {
    const { blogId, userId, content, parentId } = await request.json();

    // Validate required fields
    if (!blogId || !userId || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newComment = await db.comment.create({
      data: {
        blogId,
        userId,
        content,
        parentId, // Optional, for nested comments
        isApproved: false, // For moderation
      },
    });

    return NextResponse.json({ message: "Comment added successfully", comment: newComment }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to add comment" }, { status: 500 });
  }
}
