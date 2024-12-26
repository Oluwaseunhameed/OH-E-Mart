import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { id } = params;

  const comment = await db.comment.findUnique({
    where: { id },
    include: { user: true, blog: true, product: true },
  });

  if (!comment) {
    return NextResponse.json({ error: "Comment not found" }, { status: 404 });
  }

  return NextResponse.json(comment);
}

export async function PUT(request, { params }) {
  const { id } = params;
  const { content, isApproved } = await request.json();

  const updatedComment = await db.comment.update({
    where: { id },
    data: { content, isApproved },
  });

  return NextResponse.json(updatedComment);
}

export async function DELETE(request, { params }) {
  const { id } = params;

  await db.comment.delete({ where: { id } });

  return NextResponse.json({ message: "Comment deleted successfully" });
}