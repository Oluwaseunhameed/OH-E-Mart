import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const vendorProfiles = await db.vendorProfile.findMany({
      where: {
        isActive: true,
      },
      include: {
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
        vendorAnalytics: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    if (!vendorProfiles.length) {
      return NextResponse.json({ message: "No vendor profiles found" }, { status: 404 });
    }

    return NextResponse.json(vendorProfiles, { status: 200 });
  } catch (error) {
    console.error("Error fetching vendor profiles:", error.message);
    return NextResponse.json({
      message: "Failed to fetch vendor profiles",
      error: error.message || "An unexpected error occurred",
    }, { status: 500 });
  }
}




export async function POST(request) {
  try {
    // Parse the incoming JSON body
    const body = await request.json();
    console.log("Received Request Body: ", body);

    const {
      name,
      phone,
      email,
      slug,
      subtitle = "",
      businessDescription = "",
      physicalAddress,
      profileCoverUrl,
      logoImageUrl,
      contactPerson,
      contactPersonPhone,
      facebookUrl,
      linkedinUrl,
      twitterUrl,
      pinterestUrl,
      userId,
      isActive,
      verificationToken,
    } = body;

    // Validate required fields
    const missingFields = [];
    if (!name) missingFields.push("name");
    if (!phone) missingFields.push("phone");
    if (!email) missingFields.push("email");
    if (!slug) missingFields.push("slug");
    if (!contactPerson) missingFields.push("contactPerson");
    if (!contactPersonPhone) missingFields.push("contactPersonPhone");

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          message: `Missing required fields: ${missingFields.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // Verify `userId`
    const user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid userId: User does not exist" },
        { status: 404 }
      );
    }

    // Update user verification status if applicable
    if (verificationToken) {
      await db.user.update({
        where: { id: userId },
        data: {
          emailVerified: true,
          verificationToken,
        },
      });
    }

    // Check for existing vendor profile
    const existingVendor = await db.vendorProfile.findFirst({
      where: {
        OR: [{ email }, { userId }],
      },
    });

    if (existingVendor) {
      return NextResponse.json(
        { message: "A vendor profile with this email or userId already exists" },
        { status: 409 }
      );
    }

    // Create the vendor profile
    const newVendorProfile = await db.vendorProfile.create({
      data: {
        name,
        phone,
        email,
        slug,
        subtitle: subtitle || null,
        businessDescription: businessDescription || null,
        physicalAddress: physicalAddress || null,
        profileCoverUrl: profileCoverUrl || null,
        logoImageUrl: logoImageUrl || null,
        contactPerson,
        contactPersonPhone,
        facebookUrl: facebookUrl || null,
        linkedinUrl: linkedinUrl || null,
        twitterUrl: twitterUrl || null,
        pinterestUrl: pinterestUrl || null,
        userId,
        isActive: isActive ?? true, // Default to true if not provided
      },
    });

    console.log("Vendor Profile Created Successfully: ", newVendorProfile);

    return NextResponse.json(newVendorProfile, { status: 201 });
  } catch (error) {
    console.error("Error creating Vendor Profile: ", error.message || error);

    return NextResponse.json(
      {
        message: "An error occurred while creating the vendor profile.",
        error: error.message || "Unexpected error",
      },
      { status: 500 }
    );
  }
}
