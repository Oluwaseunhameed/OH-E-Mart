import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(request) {
  try {
    const { title, slug, description, marketLogoUrl, isActive, categoryIds } = await request.json();

    // Validate required fields
    if (!title || !slug || isActive === undefined) {
      return NextResponse.json(
        { message: "Missing required fields: title, slug, or isActive." },
        { status: 400 }
      );
    }

    if (!Array.isArray(categoryIds) || categoryIds.length === 0) {
      return NextResponse.json(
        { message: "categoryIds must be a non-empty array." },
        { status: 400 }
      );
    }

    // Filter valid ObjectIds
    const validCategoryIds = categoryIds.filter((id) => /^[0-9a-fA-F]{24}$/.test(id));
    if (validCategoryIds.length !== categoryIds.length) {
      return NextResponse.json(
        { message: "One or more categoryIds are invalid MongoDB ObjectIds." },
        { status: 400 }
      );
    }

    // Check if slug already exists
    const existingMarket = await db.market.findUnique({
      where: { slug },
    });

    if (existingMarket) {
      return NextResponse.json(
        { message: `Market with slug "${slug}" already exists.` },
        { status: 409 } // Conflict
      );
    }

    // Validate categories exist
    const existingCategories = await db.category.findMany({
      where: { id: { in: validCategoryIds } },
      select: { id: true },
    });

    if (existingCategories.length !== validCategoryIds.length) {
      return NextResponse.json(
        { message: "Some categoryIds do not exist in the database." },
        { status: 404 }
      );
    }

    // Use transaction for atomicity
    const result = await db.$transaction(async () => {
      // Create the market
      const newMarket = await db.market.create({
        data: {
          title,
          slug,
          description,
          marketLogoUrl,
          isActive,
        },
      });

      // Link categories
      const existingLinks = await db.categoryMarketToMarket.findMany({
        where: {
          marketId: newMarket.id,
          categoryId: { in: validCategoryIds },
        },
        select: { categoryId: true },
      });

      const existingCategoryIds = existingLinks.map((link) => link.categoryId);
      const newCategoryIds = validCategoryIds.filter(
        (id) => !existingCategoryIds.includes(id)
      );

      if (newCategoryIds.length > 0) {
        await db.categoryMarketToMarket.createMany({
          data: newCategoryIds.map((categoryId) => ({
            categoryId,
            marketId: newMarket.id,
          })),
        });
      }

      return newMarket;
    });

    return NextResponse.json(
      { message: "Market created successfully", market: result },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating market", error.message || error);

    if (error.code === "P2002") {
      return NextResponse.json(
        { message: `A unique constraint was violated: ${error.meta.target}` },
        { status: 409 } // Conflict
      );
    }

    return NextResponse.json(
      { message: "Failed to create market", error: error.message || error },
      { status: 500 }
    );
  }
}

// GET /api/markets
export async function GET() {
  try {
    // Fetch all markets with related categories and products
    const markets = await db.market.findMany({
      where: {
        isActive: true, // Only fetch active markets
      },
      include: {
        categories: {
          include: {
            category: true, // Include details of each category
          },
        },
        ProductMarket: {
          include: {
            product: true, // Include details of each product in the market
          },
        },
      },
      orderBy: {
        createdAt: "desc", // Order by creation date (newest first)
      },
    });

    // Format data to make the response more user-friendly
    const formattedMarkets = markets.map((market) => ({
      id: market.id,
      title: market.title,
      slug: market.slug,
      description: market.description,
      marketLogoUrl: market.marketLogoUrl,
      isActive: market.isActive,
      createdAt: market.createdAt,
      updatedAt: market.updatedAt,
      categories: market.categories.map((cat) => ({
        id: cat.category.id,
        title: cat.category.title,
        slug: cat.category.slug,
        imageUrl: cat.category.imageUrl,
        description: cat.category.description,
        isPublished: cat.category.isPublished,
      })),
      products: market.ProductMarket.map((prod) => ({
        id: prod.product.id,
        title: prod.product.productTitle,
        slug: prod.product.slug,
        price: prod.product.productSalePriceDisc,
        imageUrls: prod.product.imageUrls,
        stockStatus: prod.product.stockStatus,
      })),
    }));

    return NextResponse.json({
      success: true,
      message: "Markets retrieved successfully",
      data: formattedMarkets,
    });
  } catch (error) {
    console.error("Error fetching markets:", error);
    return NextResponse.json({
      success: false,
      message: "Error fetching markets",
      error: error.message,
    }, { status: 500 });
  }
}
