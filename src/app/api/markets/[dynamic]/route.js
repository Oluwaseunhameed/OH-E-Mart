import db from "@/lib/db";
import { NextResponse } from "next/server";

// Helper function to check if the parameter is an ID or slug
function getIdentifier(dynamic) {
  const isId = /^[a-fA-F0-9]{24}$/.test(dynamic); // Check if it's a valid ObjectId-like string
  return isId ? { id: dynamic } : { slug: dynamic }; // Return the identifier object
}
// GET /api/markets/:id
export async function GET(req, { params }) {
  const { dynamic } = await params;

  if (!dynamic) {
    return NextResponse.json(
      { message: "Please provide a category ID or slug." },
      { status: 400 }
    );
  }

  try {
    const identifier = getIdentifier(dynamic);
    const market = await db.market.findUnique({
      where: identifier,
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
        }, // Include related categories if needed
        ProductMarket: {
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
      },
    });

    if (!market) {
      return NextResponse.json({ message: "Market not found" }, { status: 404 });
    }

    return NextResponse.json({ data: market });
  } catch (error) {
    console.error("Error fetching market:", error.message || error);
    return NextResponse.json({ message: "Failed to fetch market", error: error.message }, { status: 500 });
  }
}

// PUT Route: Update market by ID or slug
export async function PUT(req, { params }) {
  const { dynamic } = await params;

  if (!dynamic) {
    return NextResponse.json(
      { message: "Please provide a market ID or slug." },
      { status: 400 }
    );
  }

  const identifier = getIdentifier(dynamic);

  const data = await req.json();

  if (!data) {
    return NextResponse.json(
      { message: "Required field(s) are missing" },
      { status: 400 }
    );
  }

  try {
    // Check if the market exists before updating
    const existingMarket = await db.market.findUnique({
      where: identifier,
      include: { ProductMarket: true },
    });

    if (!existingMarket) {
      return NextResponse.json(
        { message: "Market not found." },
        { status: 404 }
      );
    }

    delete data.categoryIds;

    const market = await db.market.update({
      where: identifier,
      data: {
        ...data,
        ProductMarket: data.productMarket
          ? {
              upsert: data.productMarket.map((productMarket) => ({
                where: {
                  productId_marketId: {
                    productId: productMarket.productId,
                    marketId: existingMarket.id,
                  },
                },
                create: {
                  productId: productMarket.productId,
                  marketId: existingMarket.id,
                },
                update: {
                  productId: productMarket.productId,
                  marketId: existingMarket.id,
                },
              })),
            }
          : {},
      },
      include: {
        ProductMarket: true,
        categories: true,
      },
    });

    console.log("Updated Market Data:", market); // Log updated market data
    return NextResponse.json({ data: market });
  } catch (error) {
    console.error("Error updating market:", error.message);
    return NextResponse.json(
      {
        message: "Failed to update market",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// DELETE Route: Delete market by ID or slug
export async function DELETE(req, { params }) {
  const { dynamic } = await params;

  if (!dynamic) {
    return NextResponse.json(
      { message: "Please provide a market ID or slug." },
      { status: 400 }
    );
  }

  const identifier = getIdentifier(dynamic);

  try {
    // Check if the market exists before deleting
    const existingMarket = await db.market.findUnique({
      where: identifier,
      include: {
        categories: true,
        ProductMarket: true,
      },
    });

    if (!existingMarket) {
      return NextResponse.json(
        { message: "Market not found." },
        { status: 404 }
      );
    }

    // Delete related CategoryMarketToMarket records
    await db.categoryMarketToMarket.deleteMany({
      where: {
        marketId: existingMarket.id,
      },
    });

    // Delete the market
    const deletedMarket = await db.market.delete({
      where: identifier,
      include: {
        categories: true,
        ProductMarket: true,
      },
    });

    return NextResponse.json(
      {
        message: "Market and associated data deleted successfully.",
        deletedMarket,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting market:", error.message || error);
    return NextResponse.json(
      { message: "Failed to delete market", error: error.message },
      { status: 500 }
    );
  }
}