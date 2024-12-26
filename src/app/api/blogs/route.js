import { NextResponse } from "next/server";
import db from "@/lib/db";

// Schema validation for incoming request data
export async function POST(request) {
  try {
    // Parse request body
    const {
      title,
      slug,
      description,
      editorContent,
      imageUrl,
      categoryId,
      authorId,
    } = await request.json();

    // Check if required fields are present
    if (!title || !slug || !authorId) {
      return NextResponse.json(
        { message: 'Title, slug, and author are required' },
        { status: 400 }
      );
    }

    // Create a new blog post
    const newBlog = await db.blog.create({
      data: {
        title,
        slug,
        description,
        editorContent,
        imageUrl,
        category: categoryId
          ? { connect: { id: categoryId } }
          : undefined, // Connect category if provided
        author: { connect: { id: authorId } },
      },
    });

    // Return the newly created blog post
    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    console.error('Error creating blog post:', error);
    return NextResponse.json(
      { message: 'An error occurred while creating the blog post.' },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");
    const recent = searchParams.get("recent") === "true"; // Explicitly cast to boolean

    // Construct dynamic filter for search or fetch all published blogs
    const filter = {
      isPublished: true,
      ...(search
        ? {
            OR: [
              { title: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
              { editorContent: { contains: search, mode: "insensitive" } },
              { category: { title: { contains: search, mode: "insensitive" } } },
              { author: { name: { contains: search, mode: "insensitive" } } },
            ],
          }
        : {}),
    };

    // Define sort order
    const orderBy = recent
      ? { createdAt: "desc" }
      : { updatedAt: "desc" };

    // Fetch blogs
    const blogs = await db.blog.findMany({
      where: filter,
      include: {
        category: {
          select: {
            title: true,
            slug: true,
          },
        },
        author: {
          select: {
            name: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy,
      take: recent ? 5 : undefined, // Adjust the number of recent posts fetched
    });

    return NextResponse.json({
      success: true,
      data: blogs,
    });
  } catch (error) {
    console.error("Error fetching blogs:", error.message);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch blogs.",
      },
      { status: 500 }
    );
  }
}
