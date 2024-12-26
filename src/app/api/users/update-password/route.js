import db from "@/lib/db"
import { NextResponse } from "next/server"
import bcrypt from "bcrypt"

export async function PUT(request) {
  try {
    const { password, id } = await request.json()
    const user = await db.user.findUnique({
      where: { id, }
    })
    if (!user) {
      return NextResponse.json(
        { data: null, message: "No User Found" }, { status: 404 }
      )
    }

    const hashPassowrd = await bcrypt.hash(password, 10)
    const updatedUser = await db.user.update({
      where: { id },
      data: { password: hashPassowrd }
    })
    return NextResponse.json(updatedUser)
  } catch (error) { 
    console.log(error.message)
    return NextResponse.json({
      error,
      message: "Server Error: Something went wrong",
    }, { status: 500 })
  }
}