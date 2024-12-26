import { NextResponse } from "next/server";
import db from "@/lib/db";
import { z } from "zod";

const BlogIdSchema = z.object({
  blogId: z.string(),
});

export async function GET(req, { params }) {
  try {
    const { blogId } = BlogIdSchema.parse(await params);
    console.log("Received params:", blogId);

    if (!blogId) throw new Error("Invalid blogId");

    const reactions = await db.like.findMany({
      where: { blogId },
      select: {
        id: true,
        isLike: true,
        createdAt: true,
        user: { select: { id: true, name: true, email: true } },
      },
    });

    const likes = reactions.filter((reaction) => reaction.isLike).length;
    const dislikes = reactions.filter((reaction) => !reaction.isLike).length;

    return NextResponse.json(
      {
        likes,
        dislikes,
        reactions: reactions || [],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching reactions:", error.message || error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
