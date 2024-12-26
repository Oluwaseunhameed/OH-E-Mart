import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(request) {
  try {
    const { userId, blogId, isLike } = await request.json();

    // Validate the request payload
    if (!userId || !blogId || typeof isLike !== "boolean") {
      return NextResponse.json(
        { message: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Find the existing like/dislike record, if any
    const existingLike = await db.like.findFirst({
      where: { userId, blogId },
    });

    if (existingLike) {
      // If the record exists, update it
      const updatedLike = await db.like.update({
        where: { id: existingLike.id },
        data: { isLike },
      });

      return NextResponse.json(
        { message: "Like/Dislike updated successfully.", like: updatedLike },
        { status: 200 }
      );
    } else {
      // If no record exists, create a new one
      const newLike = await db.like.create({
        data: { userId, blogId, isLike },
      });

      return NextResponse.json(
        { message: "Like/Dislike added successfully.", like: newLike },
        { status: 201 }
      );
    }
  } catch (error) {
    console.error("Error in Like/Dislike route:", error.message || error);

    return NextResponse.json(
      { message: "An error occurred while processing the request.", error },
      { status: 500 }
    );
  }
}


export async function GET() {
  try {
    // Fetch likes and dislikes from the database
    const likesAndDislikes = await db.like.findMany({
      include: {
        blog: {
          select: {
            title: true,
            slug: true,
          },
        },
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    // Check if any data is found
    if (!likesAndDislikes || likesAndDislikes.length === 0) {
      return NextResponse.json(
        { message: "No likes or dislikes found." },
        { status: 404 }
      );
    }

    // Return the data
    return NextResponse.json(likesAndDislikes, { status: 200 });
  } catch (error) {
    console.error("Error fetching likes and dislikes:", error.message);
    return NextResponse.json(
      { error: "Failed to fetch likes and dislikes. Please try again later." },
      { status: 500 }
    );
  }
}