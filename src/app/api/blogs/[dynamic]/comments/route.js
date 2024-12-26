import db from "@/lib/db";
import { NextResponse } from "next/server";

// Fetch comments for a specific blog by slug
export async function GET(request, { params }) {
  // const { slug } = params;

  try {
    const { dynamic } = await params;
    if (!dynamic) {
      return NextResponse.json(
        { message: "Please provide a blog ID or slug." },
        { status: 400 }
      );
    }

    // Determine if `dynamic` is an ID or slug
    const isId = /^[a-zA-Z0-9]+$/.test(dynamic); // Check if it's a valid ObjectId-like string
    const identifier = isId
      ? { id: dynamic } // Treat as ID if valid
      : { slug: dynamic }; // Otherwise, treat as slug

    // Ensure the slug parameter is provided
    // if (!slug) {
    //   return NextResponse.json(
    //     { error: "Blog slug is required." },
    //     { status: 400 }
    //   );
    // }

    // Fetch the blog by its slug
    const blog = await db.blog.findUnique({
      where: identifier,
      select: { id: true, title: true },
    });

    // If the blog does not exist, return a 404 error
    if (!blog) {
      return NextResponse.json(
        { error: "Blog not found." },
        { status: 404 }
      );
    }

    // Fetch comments related to the blog
    const comments = await db.comment.findMany({
      where: {
        blogId: blog.id,
        isApproved: true, // Fetch only approved comments
      },
      select: {
        id: true,
        content: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        replies: {
          select: {
            id: true,
            content: true,
            createdAt: true,
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc", // Order by most recent comments
      },
    });

    // Return the comments along with blog details
    return NextResponse.json(
      {
        blog: {
          id: blog.id,
          title: blog.title,
        },
        comments,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching comments:", error.message);
    return NextResponse.json(
      { error: "Failed to fetch comments. Please try again later." },
      { status: 500 }
    );
  }
}
