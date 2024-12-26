import db from "@/lib/db";
import { NextResponse } from "next/server";

// GET /api/payments/:id
export async function GET(req, { params }) {
  const { id } = params;

  const payment = await db.payment.findUnique({ where: { id } });
  if (!payment) return NextResponse.json({ error: "Payment not found" }, { status: 404 });

  return NextResponse.json(payment);
}

// PUT /api/payments/:id
export async function PUT(req, { params }) {
  const { id } = params;
  const { paymentStatus } = await req.json();

  const updatedPayment = await db.payment.update({
    where: { id },
    data: { paymentStatus },
  });

  return NextResponse.json(updatedPayment);
}

// DELETE /api/payments/:id
export async function DELETE(req, { params }) {
  const { id } = params;

  await db.payment.delete({ where: { id } });

  return NextResponse.json({ message: "Payment deleted successfully" });
}
