import db from "@/lib/db";
import { NextResponse } from "next/server"

export async function GET(request, { params }) {
  const { id } = await params;

  try {
    const user = await db.user.findUnique({ where: { id } });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("Error fetching user:", error.message || error);
    return NextResponse.json(
      { message: "Failed to fetch user", error: error.message || error },
      { status: 500 }
    );
  }
}

export async function PUT(req, { params }) {
  const { id } = params;
  const { name, email, password } = await req.json();

  try {
    const updatedUser = await db.user.update({
      where: { id },
      data: { name, email, password },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    await db.user.delete({ where: { id } });
    return NextResponse.json({ message: "User deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
