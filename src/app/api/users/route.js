
import db from "@/lib/db";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import base64url from "base64url";
import { Resend } from "resend";
import { EmailTemplate } from "@/components/frontend/email-template";

export async function POST(request) {
  try {
    // Extract data from the request body
    const { name, email, password, role } = await request.json();

    // Validate input data
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    // Check if the user already exists
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          data: null,
          message: `User with email '${email}' already exists.`,
        },
        { status: 409 }
      );
    }

    // Hash the password securely
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate a unique verification token
    const rawToken = uuidv4();
    const token = base64url.encode(rawToken);

    // Create the new user in the database
    const newUser = await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        verificationToken: token,
        role,
      },
    });

    // Log the new user creation
    console.log("New user created:", newUser);

    // If the role is 'VENDOR', send the verification email
    if (role === "VENDOR") {
      const userId = newUser.id;
      const linkText = "Verify Account";
      const redirectUrl = `onboarding/${userId}?token=${token}`;
      const description = "Thank you for creating an account with us! Please click the link below to complete your onboarding process. We appreciate your trust in us."
      const subject = "Account Verification from Auth System"

      try {
        const resend = new Resend(process.env.RESEND_API_KEY);

        const sendMail = await resend.emails.send({
          from: "OH E-Mart <no-reply@resend.dev>",
          to: email,
          subject: subject,
          react: EmailTemplate({ name, redirectUrl, linkText, description, subject }),
        });
        console.log("Email sent:", sendMail);
      } catch (emailError) {
        console.error("Error sending email:", emailError);
        return NextResponse.json(
          {
            message: "User created but failed to send verification email.",
            error: emailError.message || "Email sending failed",
          },
          { status: 500 }
        );
      }
    }

    // Return the success response
    return NextResponse.json(
      {
        data: newUser,
        message: "User created successfully.",
      },
      { status: 201 }
    );
  } catch (error) {
    // Handle any other errors
    console.error("Error creating user:", error.message || error);

    return NextResponse.json(
      {
        message: "Failed to create user.",
        error: error.message || "An unexpected error occurred.",
      },
      { status: 500 }
    );
  }
}


export async function GET(req) {
  try {
    const { search, page = 1, limit = 10, role } = Object.fromEntries(
      new URL(req.url).searchParams
    );

    const filters = {};
    if (role) filters.role = role;
    if (search) filters.name = { contains: search };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const users = await db.user.findMany({
      where: filters,
      skip,
      take: parseInt(limit),
      include: {
        vendorProfile: true, // Include the associated vendor profile
        products: true, // Fetch associated products
        orders: true, // Fetch orders associated with the user
        reviews: true, // Fetch reviews given by the user
      },
      orderBy: { createdAt: "desc" },
    });

    const totalCount = await db.user.count({ where: filters });

    return NextResponse.json({
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalCount,
      },
    });
  } catch (error) {
    console.error("Error fetching users:", error.message || error);

    return NextResponse.json(
      {
        message: "Failed to fetch users",
        error: error.message || "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}