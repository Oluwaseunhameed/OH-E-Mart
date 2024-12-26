import { NextResponse } from "next/server"

export async function POST(request) {
  try {
    const { name, email, password, phone, date, role } = await request.json();

    const newStaff = {
      name, email, password, phone, date, role
    };

    console.log(newStaff);

    return NextResponse.json(newStaff);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        message: "Failed to create Staff",
        error: error.message || "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}
