import { NextResponse } from "next/server";
import db from "@/lib/db";
import { cleanArray } from "@/lib/utils";

export async function POST(request) {
  try {

    let payload = await request.json();

    if (!payload) {
      throw new Error("Payload is null or undefined.");
    }

    payload.productMarketIds = cleanArray(payload?.productMarketIds)
    const {
      productTitle,
      slug,
      productSku,
      productBarcode,
      productShortDesc,
      productPriceBfDisc,
      productSalePriceDisc,
      productDescription,
      colorSize,
      productTags,
      imageUrls,
      stockQuantity,
      stockStatus,
      isPublished = true,
      productCategoryIds,
      productVendorIds,
      productMarketIds
    } = payload;

    // Validate required fields
    if (
      !productTitle ||
      typeof productTitle !== "string" ||
      !slug ||
      typeof slug !== "string" ||
      !productPriceBfDisc ||
      !productSalePriceDisc ||
      !Array.isArray(productCategoryIds) || // Validate market IDs
      productCategoryIds.length === 0
    ) {
      return NextResponse.json(
        { message: "Missing or invalid required fields. Check your input." },
        { status: 400 }
      );
    }

    // Check slug uniqueness
    const existingProduct = await db.product.findUnique({
      where: { slug },
    });

    if (existingProduct) {
      return NextResponse.json(
        { message: `Product with slug '${slug}' already exists.` },
        { status: 409 }
      );
    }

    // Parse and validate prices
    const priceBeforeDiscount = parseFloat(productPriceBfDisc);
    const salePriceAfterDiscount = parseFloat(productSalePriceDisc);
    const quantity = parseInt(stockQuantity);

    if (
      isNaN(priceBeforeDiscount) ||
      isNaN(salePriceAfterDiscount) ||
      priceBeforeDiscount <= 0 ||
      salePriceAfterDiscount <= 0
    ) {
      return NextResponse.json(
        { message: "Price fields must be positive numbers." },
        { status: 400 }
      );
    }

    // Validate and normalize colorSize
    let parsedColorSize = null;
    if (colorSize) {
      if (typeof colorSize !== "object") {
        return NextResponse.json(
          { message: "Invalid colorSize format. Expected an object." },
          { status: 400 }
        );
      }
      // Optional: Enforce a specific structure for colors and sizes
      const { colors = [], sizes = {} } = colorSize;
      if (!Array.isArray(colors) || typeof sizes !== "object") {
        return NextResponse.json(
          { message: "Invalid colorSize structure. Ensure correct format for colors and sizes." },
          { status: 400 }
        );
      }
      parsedColorSize = { colors, sizes };
    }

    // Validate category IDs
    const validCategoryIds = productCategoryIds.filter((id) =>
      /^[0-9a-fA-F]{24}$/.test(id)
    );
    if (validCategoryIds.length !== productCategoryIds.length) {
      return NextResponse.json(
        { message: "Invalid category IDs provided." },
        { status: 400 }
      );
    }

    const existingCategories = await db.category.findMany({
      where: { id: { in: validCategoryIds } },
    });

    const invalidCategoryIds = validCategoryIds.filter(
      (id) => !existingCategories.some((cat) => cat.id === id)
    );

    if (invalidCategoryIds.length > 0) {
      return NextResponse.json(
        { message: `Invalid category IDs: ${invalidCategoryIds.join(", ")}` },
        { status: 404 }
      );
    }

    // Validate vendor IDs (only if vendor IDs are provided)
    let validVendorIds = [];
    if (Array.isArray(productVendorIds) && productVendorIds.length > 0) {
      validVendorIds = productVendorIds.filter((id) =>
        /^[0-9a-fA-F]{24}$/.test(id)
      );
      if (validVendorIds.length !== productVendorIds.length) {
        return NextResponse.json(
          { message: "Invalid vendor IDs provided." },
          { status: 400 }
        );
      }

      const existingVendors = await db.vendorProfile.findMany({
        where: { id: { in: validVendorIds } },
      });

      const invalidVendorIds = validVendorIds.filter(
        (id) => !existingVendors.some((vendor) => vendor.id === id)
      );

      if (invalidVendorIds.length > 0) {
        return NextResponse.json(
          { message: `Invalid vendor IDs: ${invalidVendorIds.join(", ")}` },
          { status: 404 }
        );
      }
    }

    // Validate market IDs (only if market IDs are provided)
    let validProductMarketIds = [];
    if (Array.isArray(productMarketIds) && productMarketIds.length > 0) {
      validProductMarketIds = productMarketIds.filter((id) =>
        /^[0-9a-fA-F]{24}$/.test(id)
      );
      if (validProductMarketIds.length !== productMarketIds.length) {
        return NextResponse.json(
          { message: "Invalid market IDs provided." },
          { status: 400 }
        );
      }

      const existingMarkets = await db.market.findMany({
        where: { id: { in: validProductMarketIds } },
      });

      const invalidProductMarketIds = validProductMarketIds.filter(
        (id) => !existingMarkets.some((market) => market.id === id)
      );

      if (invalidProductMarketIds.length > 0) {
        return NextResponse.json(
          { message: `Invalid market IDs: ${invalidProductMarketIds.join(", ")}` },
          { status: 404 }
        );
      }
    }

    // Prepare image URLs
    const imageUrlsArray = typeof imageUrls === "string" ? [imageUrls] : imageUrls;

    // Prepare new product data
    const newProduct = await db.product.create({
      data: {
        productTitle,
        slug,
        productSku,
        productBarcode,
        productShortDesc,
        productPriceBfDisc: priceBeforeDiscount,
        productSalePriceDisc: salePriceAfterDiscount,
        productDescription,
        colorSize,
        productTags: productTags || [],
        imageUrls: imageUrlsArray,
        stockQuantity: quantity,
        stockStatus,
        isPublished,
        categories: {
          create: validCategoryIds.map((categoryId) => ({
            category: { connect: { id: categoryId } },
          })),
        },
        vendors: {
          create: validVendorIds.length > 0
            ? validVendorIds.map((vendorId) => ({
                vendor: { connect: { id: vendorId } },
              }))
            : [],
        },
        markets: {
          create: validProductMarketIds.length > 0
            ? validProductMarketIds.map((marketId) => ({
                market: { connect: { id: marketId } },
              }))
            : [],
        },
      },
    });

    // Return success response
    return NextResponse.json(
      { message: "Product created successfully.", product: newProduct },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error details:", error.message || error);
    return NextResponse.json(
      { message: "An error occurred while creating the product.", error: error.message },
      { status: 500 }
    );
  }
}

// GET - Fetch all products
export async function GET() {
  try {
    // Fetch all products with necessary relations (if needed)
    const products = await db.product.findMany({
      where: {
        isPublished: true, // You can adjust the filter based on your needs (e.g., fetching only published products)
      },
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
        },  // Optional: Include related categories
        vendors: true,     // Optional: Include related vendors
        Wishlist: true,
        reviews: {
          include: {
            user: true,
          }
        },
      },
      orderBy: {
        createdAt: 'desc', // Optional: You can order the results (e.g., by most recent)
      },
    });

    // Return a successful response with the products data
    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    // Catch any error and return a failure response
    console.error(error);
    return NextResponse.json(
      { message: "Failed to fetch products" },
      { status: 500 }
    );
  }
}