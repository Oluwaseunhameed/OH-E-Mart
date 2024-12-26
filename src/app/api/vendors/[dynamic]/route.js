import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { dynamic } = await params;

    if (!dynamic) {
      return NextResponse.json(
        { message: "Please provide a vendor ID or slug." },
        { status: 400 }
      );
    }

    // Determine if `dynamic` is an ID or slug
    const isId = /^[a-fA-F0-9]{24}$/.test(dynamic); // Check if it's a valid ObjectId-like string
    const identifier = isId
      ? { id: dynamic } // Treat as ID if valid
      : { slug: dynamic }; // Otherwise, treat as slug

    // Fetch the vendor profile based on the provided vendorId
    const vendorProfile = await db.vendorProfile.findUnique({
      where: identifier,
      include: {
        // Optionally include related data (e.g., user data, products, reviews)
        user: true,
        products: {
          include: {
            product: {
              include: {
                categories: {
                  select: {
                    category: {
                      select: {
                        id: true,
                        title: true
                      },
                    },
                  },
                },
                reviews: true,
                orderItems: true,
              },
            },
          },
        },
        vendorReviews: true,
      },
    });

    // If no vendor profile is found, return a 404 error
    if (!vendorProfile) {
      return NextResponse.json(
        { message: `Vendor profile with ID ${vendorId} not found` },
        { status: 404 } // Not Found
      );
    }

    // Return the vendor profile data
    return NextResponse.json(vendorProfile, { status: 200 }); // OK
  } catch (error) {
    console.error("Error fetching vendor profile:", error.message);

    // Return an error response in case of any issues
    return NextResponse.json(
      {
        message: "Failed to fetch vendor profile",
        error: error.message || "An unexpected error occurred",
      },
      { status: 500 } // Internal Server Error
    );
  }
}

export async function PUT(request, { params }) {
  const { dynamic } = await params;

    if (!dynamic) {
      return NextResponse.json(
        { message: "Please provide a vendor ID or slug." },
        { status: 400 }
      );
    }

    // Determine if `dynamic` is an ID or slug
    const isId = /^[a-zA-Z0-9]+$/.test(dynamic); // Check if it's a valid ObjectId-like string
    const identifier = isId
      ? { id: dynamic } // Treat as ID if valid
      : { slug: dynamic }; // Otherwise, treat as slug

  try {
    // Parse the request body to get the updated data
    const {
      name,
      subtitle = null,
      businessDescription = null,
      slug,
      phone,
      email,
      physicalAddress,
      contactPerson,
      contactPersonPhone,
      facebookUrl,
      linkedinUrl,
      twitterUrl,
      pinterestUrl,
      profileCoverUrl,
      logoImageUrl,
      userId,
      isActive,
    } = await request.json();

    // Perform the update operation using Prisma ORM
    const updatedVendor = await db.vendorProfile.update({
      where: identifier, // Find the vendor by its ID
      data: {
        name,
        subtitle: subtitle || null,
        businessDescription: businessDescription || null,
        slug,
        phone,
        email,
        physicalAddress,
        contactPerson,
        contactPersonPhone,
        facebookUrl,
        linkedinUrl,
        twitterUrl,
        pinterestUrl,
        profileCoverUrl,
        logoImageUrl,
        userId,
        isActive,
      },
    });

    // Return a success response with the updated vendor data
    return NextResponse.json(updatedVendor);
  } catch (error) {
    console.error("Error updating vendor:", error.message);
    // Return an error response with a status of 500 if the update fails
    return NextResponse.json(
      { message: "Failed to update vendor", error },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const { dynamic } = await params;

  if (!dynamic) {
    return NextResponse.json(
      { message: "Please provide a vendor ID" },
      { status: 400 }
    );
  }

  // Determine if `dynamic` is an ID or slug
  const isId = /^[a-zA-Z0-9]+$/.test(dynamic); // Check if it's a valid ObjectId-like string
  const identifier = isId
    ? { id: dynamic } // Treat as ID if valid
    : { slug: dynamic }; // Otherwise, treat as slug

  try {
    // Now delete the VendorProfile
    await db.vendorProfile.delete({
      where: identifier
    });

    return NextResponse.json({ message: "Vendor deleted successfully" });
  } catch (error) {
    console.error("Error deleting vendor:", error.message);
    return NextResponse.json(
      { message: "Failed to delete vendor", error },
      { status: 500 }
    );
  }
}