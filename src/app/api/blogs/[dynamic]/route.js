import { NextResponse } from "next/server";
import db from "@/lib/db";
import { z } from "zod";

export async function GET(request, { params }) {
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

    // Fetch the blog using `id` or `slug`
    const blog = await db.blog.findFirst({
      where: identifier,
      include: {
        category: true,
        author: true,
        likes: true,
        comments: {
          select: {
            id: true,
            content: true,
            userId: true,
            createdAt: true,
          },
        },
      },
    });

    // Handle case where the blog is not found
    if (!blog) {
      return NextResponse.json(
        { message: `Blog not found with provided id or slug` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Blog fetched successfully",
      data: blog,
    });
  } catch (error) {
    console.error("Error fetching blog:", error.message);
    return NextResponse.json(
      { message: "Failed to fetch blog", error: error.message },
      { status: 500 }
    );
  }
}

const blogUpdateSchema = z.object({
  title: z.string().min(1, "Title is required"),
  categoryId: z.string().optional(),
  description: z.string().min(1, "Description is required"),
  imageUrl: z.string().url("Invalid image URL"),
  editorContent: z.string().min(1, "Content is required"),
  isPublished: z.boolean(),
});

export async function PUT(request, { params }) {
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

    // Parse and validate request body
    const requestBody = await request.json();
    const validatedData = blogUpdateSchema.parse(requestBody);

    // Fetch the existing blog using `id` or `slug`
    const existingBlog = await db.blog.findFirst({
      where: identifier,
    });

    if (!existingBlog) {
      return NextResponse.json(
        { message: `Blog not found with provided id or slug` },
        { status: 404 }
      );
    }

    // Update the blog data
    const updatedBlog = await db.blog.update({
      where: { id: existingBlog.id }, // Ensure we use the exact ID
      data: {
        ...validatedData,
        slug: requestBody.slug || existingBlog.slug,
      },
    });

    return NextResponse.json({
      message: "Blog updated successfully",
      data: updatedBlog,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Invalid input data", errors: error.errors },
        { status: 400 }
      );
    }
    console.error("Error updating blog:", error.message);
    return NextResponse.json(
      { message: "Failed to update blog", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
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

    // Fetch the blog using `id` or `slug`
    const existingBlog = await db.blog.findFirst({
      where: identifier,
      include: {
        comments: true,
        category: true,
        likes: true,
      },
    });

    if (!existingBlog) {
      return NextResponse.json(
        { message: `Blog not found with provided id or slug` },
        { status: 404 }
      );
    }

    // Delete related comments
    if (existingBlog.comments.length > 0) {
      await db.comment.deleteMany({
        where: { blogId: existingBlog.id },
      });
    }

    // Disconnect category (if needed)
    if (existingBlog.category) {
      await db.category.update({
        where: { id: existingBlog.category.id },
        data: {
          blogs: {
            disconnect: { id: existingBlog.id },
          },
        },
      });
    }

    // Delete the blog
    await db.blog.delete({
      where: { id: existingBlog.id },
    });

    return NextResponse.json({
      message: `Blog and its associated data deleted successfully`,
    });
  } catch (error) {
    console.error("Error deleting blog:", error.message);
    return NextResponse.json(
      { message: "Failed to delete blog", error: error.message },
      { status: 500 }
    );
  }
}
