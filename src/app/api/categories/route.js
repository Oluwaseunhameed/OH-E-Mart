// Create a new category
import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { title, slug, imageUrl, description, isPublished } = await request.json();

    if (!title) {
      return NextResponse.json(
        { message: "Title is required" },
        { status: 400 }
      );
    }

    const generatedSlug =
      slug || title.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

    const existingCategory = await db.category.findUnique({
      where: { slug: generatedSlug },
    });

    if (existingCategory) {
      return NextResponse.json(
        { message: `Category with slug '${generatedSlug}' already exists.` },
        { status: 409 }
      );
    }

    const newCategory = await db.category.create({
      data: {
        title,
        slug: generatedSlug,
        imageUrl: imageUrl || null,
        description: description || null,
        isPublished: isPublished ?? true,
      },
    });

    return NextResponse.json(
      { message: "Category created successfully", data: newCategory },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating category:", error.message || error);
    return NextResponse.json(
      { message: "Failed to create category", error: error.message || error },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Fetch all categories with related data
    const categories = await db.category.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        products: {
          include: {
            product: {
              include: {
                categories: {
                  select: {
                    category: {
                      select: {
                        id: true,
                        title: true
                      },
                    },
                  },
                },
                reviews: true,
                orderItems: true,
              },
            },
          },
        },
        markets: {
          include: {
            market: {
              select: {
                id: true,
                title: true,
                slug: true,
                marketLogoUrl: true,
                description: true,
              },
            },
          },
        },
        blogs: {
          select: {
            id: true,
            title: true,
            slug: true,
            description: true,
            imageUrl: true,
          },
        },
      },
    });

    // Transform categories for consistent response format
    const formattedCategories = categories.map((category) => ({
      id: category.id,
      title: category.title,
      slug: category.slug,
      description: category.description || null, // Explicit null for missing descriptions
      imageUrl: category.imageUrl || null, // Explicit null for missing image URLs
      isPublished: category.isPublished,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
      products: category.products.map(({ product }) => product || null),
      markets: category.markets.map(({ market }) => market || null),
      blogs: category.blogs || [],
    }));

    return NextResponse.json(
      {
        message: "Categories retrieved successfully",
        data: formattedCategories,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error retrieving categories:", error.message || error);
    return NextResponse.json(
      { message: "Failed to retrieve categories", error: error.message || error },
      { status: 500 }
    );
  }
}


