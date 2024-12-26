// /app/api/customers/route.ts

import { NextResponse } from 'next/server';
import db from '@/lib/db'; // Prisma client for MongoDB
import bcrypt from "bcrypt";

// POST request handler to create or update a customer
export async function POST(request) {
  try {
    // Parse the incoming request body
    const body = await request.json();

    // Destructure the data from the body
    const {
      name,
      email,
      password,
      shippingAddress,
      dateOfBirth,
      avatar,
      gender,
    } = body;

    // Validate required fields
    if (!name || !email || !password || !shippingAddress) {
      return NextResponse.json(
        { error: "Name, email, password, and shipping address are required" },
        { status: 400 }
      );
    }

    // Check if the email is already in use
    const existingUser = await db.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email already in use" },
        { status: 400 }
      );
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Determine if the shipping address should be marked as default
    const existingShippingAddresses = await db.shippingAddress.findMany();

    const isDefault = existingShippingAddresses.length === 0;

    // Create a new user with a nested shippingAddress relation
    const newUser = await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        gender,
        avatar,
        emailVerified: true,
        profileCoverUrl: {
          create: {
            dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
            address: shippingAddress.addressLine1,
            isActive: true,
          },
        },
        shippingAddress: {
          create: {
            name: shippingAddress.name,
            email: shippingAddress.email,
            addressLine1: shippingAddress.addressLine1,
            addressLine2: shippingAddress.addressLine2 || "",
            city: shippingAddress.city,
            state: shippingAddress.state,
            country: shippingAddress.country,
            phone: shippingAddress.phone,
            additionalPhone: shippingAddress.additionalPhone || "",
            additionalInfo: shippingAddress.additionalInfo || "",
            postalCode: shippingAddress.postalCode,
            isDefault, // Set the default field based on the check
          },
        },
      },
    });

    // Exclude sensitive fields from the response
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json(userWithoutPassword, { status: 201 });
  } catch (error) {
    console.error("Error creating customer:", error.message || error);
    return NextResponse.json(
      { error: "An error occurred while creating the customer" },
      { status: 500 }
    );
  }
}




export async function GET() {
  try {
    // Fetch all customers with relevant relations
    const customers = await db.user.findMany({
      where: {
        role: "USER", // Assuming role differentiates customers from other users
      },
      select: {
        id: true,
        name: true,
        email: true,
        emailVerified: true,
        createdAt: true,
        updatedAt: true,
        shippingAddresses: true, // Include associated shipping addresses
        vendorProfile: true, // Include vendor profile if applicable
        products: {
          select: {
            id: true,
            product: {
              select: {
                productTitle: true,
                productSalePriceDisc: true,
                productShortDesc: true,
              },
            },
            purchaseDate: true,
            quantity: true,
          },
        }, // Include purchased products
        reviews: {
          select: {
            id: true,
            product: {
              select: {
                productTitle: true,
              },
            },
            rating: true,
            comment: true,
            createdAt: true,
          },
        }, // Include reviews
        orders: {
          select: {
            id: true,
            orderNo: true,
            grandTotal: true,
            orderStatus: true,
            createdAt: true,
          },
        }, // Include orders
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Customers fetched successfully.",
        data: customers,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching customers:", error);

    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while fetching customers.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}