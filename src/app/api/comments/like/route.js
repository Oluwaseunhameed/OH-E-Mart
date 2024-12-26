import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(request) {
  try {
    const { userId, commentId, isLike } = await request.json();

    // Validate required fields
    if (!userId || !commentId || typeof isLike !== "boolean") {
      return NextResponse.json({ error: "Missing or invalid required fields" }, { status: 400 });
    }

    // Check if the user has already liked/disliked this comment
    const existingLike = await db.like.findFirst({
      where: { userId, commentId },
    });

    if (existingLike) {
      // Update existing like/dislike
      const updatedLike = await db.like.update({
        where: { id: existingLike.id },
        data: { isLike },
      });
      return NextResponse.json({ message: "Like updated", like: updatedLike }, { status: 200 });
    } else {
      // Create a new like/dislike
      const newLike = await db.like.create({
        data: { userId, commentId, isLike },
      });
      return NextResponse.json({ message: "Like added", like: newLike }, { status: 201 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to like/dislike comment" }, { status: 500 });
  }
}
