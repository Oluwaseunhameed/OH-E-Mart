import db from "@/lib/db";
import { NextResponse } from "next/server";

// Helper function to check if the parameter is an ID or slug
function getIdentifier(dynamic) {
  const isId = /^[a-fA-F0-9]{24}$/.test(dynamic); // Check if it's a valid ObjectId-like string
  return isId ? { id: dynamic } : { slug: dynamic }; // Return the identifier object
}

// GET Route: Fetch single category by id or slug
export async function GET(request, { params }) {
  const { dynamic } = await params;

  if (!dynamic) {
    return NextResponse.json(
      { message: "Please provide a category ID or slug." },
      { status: 400 }
    );
  }

  try {
    const identifier = getIdentifier(dynamic);
    const category = await db.category.findUnique({
      where: identifier, // Use the dynamic identifier (id or slug)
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

    if (!category) {
      return NextResponse.json(
        { message: "Category not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(category);
  } catch (error) {
    console.error("Error fetching category:", error.message || error);
    return NextResponse.json(
      {
        message: "Failed to fetch category",
        error: error.message || "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}


export async function PUT(request, { params }) {
  const { dynamic } = await params;

  if (!dynamic) {
    return NextResponse.json(
      { message: "Category ID or slug is required." },
      { status: 400 }
    );
  }

  try {
    const identifier = getIdentifier(dynamic);
    const { title, slug, imageUrl, description, isPublished } = await request.json();

    if (!title || !slug) {
      return NextResponse.json(
        { message: "Title and Slug are required fields." },
        { status: 400 }
      );
    }

    // Ensure slug uniqueness (case insensitive)
    const existingCategory = await db.category.findFirst({
      where: {
        slug: { equals: slug, mode: "insensitive" },
        NOT: identifier, // Exclude the current category being updated
      },
    });

    if (existingCategory) {
      return NextResponse.json(
        { message: "Slug must be unique. The provided slug already exists." },
        { status: 400 }
      );
    }

    // Perform the update
    const updatedCategory = await db.category.update({
      where: identifier, // Use dynamic identifier (id or slug)
      data: {
        title,
        slug,
        imageUrl: imageUrl || null, // Ensure nullable fields are properly handled
        description: description || null,
        isPublished: isPublished !== undefined ? isPublished : true, // Default to `true` if not provided
      },
    });

    return NextResponse.json(updatedCategory, { status: 200 });
  } catch (error) {
    console.error("Error updating category:", error);
    if (error.code === "P2025") {
      return NextResponse.json(
        { message: "Category not found. Unable to update." },
        { status: 404 }
      );
    }
    return NextResponse.json(
      {
        message: "An error occurred while updating the category.",
        error: error.message || "Unexpected server error",
      },
      { status: 500 }
    );
  }
}

// DELETE Route: Delete category by id or slug
export async function DELETE(request, { params }) {
  const { dynamic } = await params;

  if (!dynamic) {
    return NextResponse.json(
      { message: "Category ID or slug is required." },
      { status: 400 }
    );
  }

  try {
    const identifier = getIdentifier(dynamic);

    // Check if the category exists
    const category = await db.category.findUnique({
      where: identifier,
      include: {
        products: true,
        markets: true,
        blogs: true,
      },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 }
      );
    }

    // Delete the related products, markets, and blogs
    await db.product.deleteMany({
      where: {
        categories: {
          some: {
            id: category.id, // Use category id for deletion
          },
        },
      },
    });

    await db.market.deleteMany({
      where: {
        categories: {
          some: {
            id: category.id, // Use category id for deletion
          },
        },
      },
    });

    await db.blog.deleteMany({
      where: {
        categoryId: category.id, // Use category id for deletion
      },
    });

    // Proceed to delete the category
    await db.category.delete({
      where: identifier, // Use dynamic identifier (id or slug)
    });

    return NextResponse.json(
      { message: `Category deleted successfully.` },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting category:", error.message || error);
    return NextResponse.json(
      { error: "An error occurred while deleting the category." },
      { status: 500 }
    );
  }
}


