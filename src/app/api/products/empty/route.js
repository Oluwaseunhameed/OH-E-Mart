import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  try {
    const emptyProducts = await db.product.deleteMany({
  where: {
    OR: [
      { slug: null },
      { productTitle: null },
      { categories: { none: {} } },
    ],
  },
});
    console.log('Empty Products:', emptyProducts);
    return NextResponse.json(emptyProducts, { status: 200 })
  } catch (error) {
    console.error("Error retrieving products:", error.message || error);
    return NextResponse.json(
      { message: "Failed to retrieve products", error: error.message || error },
      { status: 500 }
    );
  }
}