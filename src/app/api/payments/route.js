// app/api/payments/route.ts
import db from "@/lib/db";
import { NextResponse } from "next/server";

// GET /api/payments
export async function GET(req) {
  const { search, page = 1, limit = 10, filter } = Object.fromEntries(new URL(req.url).searchParams);
  const skip = (Number(page) - 1) * Number(limit);

  const query = {};
  if (search) {
    query.$or = [
      { paymentMethod: { $regex: search, $options: "i" } },
      { transactionId: { $regex: search, $options: "i" } },
    ];
  }
  if (filter) {
    query.paymentStatus = filter;
  }

  const payments = await db.payment.findMany({
    where: query,
    skip,
    take: Number(limit),
  });

  const total = await db.payment.count({ where: query });

  return NextResponse.json({ payments, total, page: Number(page), limit: Number(limit) });
}


// POST /api/payments
export async function POST(req) {
  const { orderId, paymentMethod, totalAmount, paymentStatus } = await req.json();

  const payment = await db.payment.create({
    data: { orderId, paymentMethod, totalAmount, paymentStatus },
  });

  return NextResponse.json(payment, { status: 201 });
}
