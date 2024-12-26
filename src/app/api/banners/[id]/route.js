import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const { id } = await params;

  const banner = await db.banner.findUnique({
    where: { id },
  });

  if (!banner) {
    return NextResponse.json({ error: "Banner not found" }, { status: 404 });
  }

  return NextResponse.json(banner);
}


export async function PUT(req, { params }) {
  const { id } = await params;
  const { urlName, url, imageDescription, imageUrl, isPublished } = await req.json();
  const updatedBanner = await db.banner.update({
    where: { id },
    data: { urlName, url, imageDescription, imageUrl, isPublished },
  });

  return NextResponse.json(updatedBanner);
}


export async function DELETE(req, { params }) {
  const { id } = await params;

  await db.banner.delete({ where: { id } });

  return NextResponse.json({ message: "Banner deleted successfully" });
}
