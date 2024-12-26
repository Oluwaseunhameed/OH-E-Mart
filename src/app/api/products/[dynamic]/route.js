import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(request, { params }) {
  try {
    const { dynamic } = await params;

    if (!dynamic) {
      return NextResponse.json(
        { message: "Please provide a product ID or slug." },
        { status: 400 }
      );
    }

    // Determine if `dynamic` is an ID or slug
    const isId = /^[a-fA-F0-9]{24}$/.test(dynamic);  // Check if it's a valid ObjectId-like string
    const identifier = isId
      ? { id: dynamic } // Treat as ID if valid
      : { slug: dynamic }; // Otherwise, treat as slug

    // Fetch the product from the database
    const product = await db.product.findUnique({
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
        },
        vendors: {
          include: {
            vendor: true, // Assuming 'vendor' is the correct relation
          },
        },
        markets: {
          include: {
            market: true,
          },
        },
        reviews: {
          include: {
            user: true,
          }
        },
        Wishlist: true,
        comments: true, // Include product comments
        likes: true, // Include product likes
      },
    });

    if (!product) {
      return NextResponse.json(
        { message: `Product with ${isId ? "ID" : "slug"} not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error fetching product:", error.message);
    return NextResponse.json(
      { message: "Failed to fetch product", error: error.message },
      { status: 500 }
    );
  }
}

// PUT - Update a product by slug or id
export async function PUT(request, { params }) {
  try {
    const { dynamic } = await params;
    const body = await request.json();

    if (!dynamic) {
      return NextResponse.json(
        { message: "Please provide a product ID or slug." },
        { status: 400 }
      );
    }

    // Determine if `dynamic` is an ID or slug
    const isId = /^[a-fA-F0-9]{24}$/.test(dynamic);  // Check if it's a valid ObjectId-like string
    const identifier = isId
      ? { id: dynamic } // Treat as ID if valid
      : { slug: dynamic }; // Otherwise, treat as slug

    const existingProduct = await db.product.findUnique({
      where: identifier,
    });

    if (!existingProduct) {
      return NextResponse.json(
        { message: `Product with ${isId ? "ID" : "slug"} not found.` },
        { status: 404 }
      );
    }

    const {
      productCategoryIds = [],
      productVendorIds = [],
      productMarketIds = [],
      productPriceBfDisc,
      productSalePriceDisc,
      stockQuantity,
      imageUrls = [],
      ...updates
    } = body;

    // Clean and validate IDs
    const cleanCategoryIds = productCategoryIds.filter(Boolean);
    const cleanVendorIds = productVendorIds.filter(Boolean);
    const cleanMarketIds = productMarketIds.filter(Boolean);

    // Fetch valid relational IDs
    const existingCategories = await db.category.findMany({
      where: { id: { in: cleanCategoryIds } },
      select: { id: true },
    });
    const existingVendors = await db.vendorProfile.findMany({
      where: { id: { in: cleanVendorIds } },
      select: { id: true },
    });
    const existingMarkets = await db.market.findMany({
      where: { id: { in: cleanMarketIds } },
      select: { id: true },
    });

    // Map valid IDs
    const validCategoryIds = existingCategories.map((category) => category.id);
    const validVendorIds = existingVendors.map((vendor) => vendor.id);
    const validMarketIds = existingMarkets.map((market) => market.id);

    if (
      validCategoryIds.length !== cleanCategoryIds.length ||
      validVendorIds.length !== cleanVendorIds.length ||
      validMarketIds.length !== cleanMarketIds.length
    ) {
      return NextResponse.json(
        { message: "Some of the provided relational IDs are invalid." },
        { status: 400 }
      );
    }

    // Convert imageUrls to array if string
    const imageUrlsArray =
      typeof imageUrls === "string" ? [imageUrls] : imageUrls;

    // Update product
    const updatedProduct = await db.product.update({
      where: identifier,
      data: {
        ...updates,
        productPriceBfDisc: parseFloat(productPriceBfDisc),
        productSalePriceDisc: parseFloat(productSalePriceDisc),
        stockQuantity: parseInt(stockQuantity, 10),
        imageUrls: imageUrlsArray,
        categories: {
          deleteMany: {}, // Clear existing relations
          create: validCategoryIds.map((categoryId) => ({
            category: { connect: { id: categoryId } },
          })),
        },
        vendors: {
          deleteMany: {}, // Clear existing relations
          create: validVendorIds.map((vendorId) => ({
            vendor: { connect: { id: vendorId } },
          })),
        },
        markets: {
          deleteMany: {}, // Clear existing relations
          create: validMarketIds.map((marketId) => ({
            market: { connect: { id: marketId } },
          })),
        },
      },
      include: {
        categories: true,
        vendors: true,
        markets: true,
      },
    });

    return NextResponse.json(
      { message: "Product updated successfully.", product: updatedProduct },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json(
      { message: "Failed to update product", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params } ) {
  try {
    const { dynamic } = await params;

    if (!dynamic) {
      return NextResponse.json(
        { message: "Please provide a product ID or slug." },
        { status: 400 }
      );
    }

    // Determine if `dynamic` is an ID or slug
    const isId = /^[a-fA-F0-9]{24}$/.test(dynamic);  // Check if it's a valid ObjectId-like string
    const identifier = isId
      ? { id: dynamic } // Treat as ID if valid
      : { slug: dynamic }; // Otherwise, treat as slug
    // Fetch the product from the database
    const existingProduct = await db.product.findUnique({
      where: identifier,
      include: {
        categories: true,
        vendors: true,
        markets: true,
        reviews: true,
        comments: true,
        orderItems: true,
        likes: true,
        Wishlist: true,
        RecentlyViewedProduct: true,
      },
    });

    // If product does not exist
    if (!existingProduct) {
      return NextResponse.json(
        { message: "Product not found." },
        { status: 404 }
      );
    }

    // Delete related entities
    await db.$transaction([
      db.categoryProduct.deleteMany({ where: { productId: identifier.id } }),
      db.vendorProduct.deleteMany({ where: { productId: identifier.id } }),
      db.productMarket.deleteMany({ where: { productId: identifier.id } }),
      db.review.deleteMany({ where: { productId: identifier.id } }),
      db.comment.deleteMany({ where: { productId: identifier.id } }),
      db.orderItem.deleteMany({ where: { productId: identifier.id } }),
      db.like.deleteMany({ where: { productId: identifier.id } }),
      db.recentlyViewedProduct.deleteMany({ where: { productId: identifier.id } }),
      db.wishlist.deleteMany({ where: { productId: identifier.id } }),
    ]);

    // Delete the product
    await db.product.delete({
      where: identifier,
    });

    return NextResponse.json(
      { message: "Product and all related data deleted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting product:", error.message);
    return NextResponse.json(
      { message: "Failed to delete product.", error: error.message },
      { status: 500 }
    );
  }
}