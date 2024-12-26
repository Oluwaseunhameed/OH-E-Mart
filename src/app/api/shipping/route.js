import db from "@/lib/db"; // Assumes the db connection is setup
import { NextResponse } from "next/server";

export async function GET(request) {
  const { search, filters, page = 1, limit = 10 } = request.query;

  const skip = (page - 1) * limit;

  const query = {
    ...(search ? { addressLine1: { $regex: search, $options: "i" } } : {}),
    ...(filters?.country ? { country: filters.country } : {}),
    ...(filters?.city ? { city: filters.city } : {}),
  };

  try {
    const shippingAddresses = await db.shippingAddress.findMany({
      where: query,
      skip,
      take: parseInt(limit, 10),
    });

    const total = await db.shippingAddress.count({
      where: query,
    });

    return NextResponse.json({
      data: shippingAddresses,
      pagination: {
        total,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const { userId, addressLine1, addressLine2, city, state, postalCode, country } = await request.json();

  try {
    const newAddress = await db.shippingAddress.create({
      data: {
        userId,
        addressLine1,
        addressLine2,
        city,
        state,
        postalCode,
        country,
      },
    });

    return NextResponse.json(newAddress, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
