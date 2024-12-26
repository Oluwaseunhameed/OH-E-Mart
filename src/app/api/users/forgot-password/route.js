import { NextResponse } from "next/server"
import db from "@/lib/db"
import base64url from "base64url"
import { v4 as uuidv4 } from "uuid"
import { Resend } from "resend"
import { EmailTemplate } from "@/components/frontend/email-template"

export async function PUT(request) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  try {
    const { email } = await request.json()
    const existingUser = await db.user.findUnique({
      where: {
        email,
      }
    })
    if (!existingUser) {
      return NextResponse.json({
        data: null,
        message: 'User not Found',
      }, {status: 404})
    }

    // Generate Token 
    const rawToken = uuidv4()
    console.log(rawToken)
    const token = base64url.encode(rawToken)
    const linkText = "Reset Password"
    const userId = existingUser.id
    const name = existingUser.name
    const redirectUrl = `reset-password?token=${token}&id=${userId}`
    const description = "Click on the following link in order to reset your password. Thank you"
    const subject = "Password Reset - OH E-Mart"
    console.log(userId, name, redirectUrl)

    const sendMail = await resend.emails.send({
      from: "OH E-Mart <no-reply@resend.dev>",
      to: email,
      subject,
      react: EmailTemplate({ name, redirectUrl, linkText, description, subject }),
    })
    console.log(sendMail);

    console.log(token)
    return NextResponse.json({
      data: null,
      message: "User Updated Successfully",
    }, { status: 201 }) 
  } catch (error) {
    console.log(error)
    return NextResponse.json({
      error,
      message: "Server Error: Something went wrong",
    }, { status: 500 })
  }
}