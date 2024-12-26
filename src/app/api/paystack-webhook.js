import crypto from "crypto";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    // Get the Paystack signature from headers
    const paystackSignature = req.headers.get("x-paystack-signature");

    // Retrieve the raw request body
    const body = await req.text();

    // Verify the signature using your Paystack Secret Key
    const secretKey = process.env.PAYSTACK_SECRET_KEY; // Replace with your Paystack Secret Key
    const hash = crypto.createHmac("sha512", secretKey).update(body).digest("hex");

    // Validate signature to ensure the request is from Paystack
    if (hash !== paystackSignature) {
      console.error("Invalid Paystack signature");
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Parse event data
    const event = JSON.parse(body);

    // Handle different event types
    switch (event.event) {
      case "charge.success":
        console.log("Payment successful:", event.data);
        // Example: Update order status, send email, etc.
        break;
      case "charge.failed":
        console.log("Payment failed:", event.data);
        // Handle payment failure logic
        break;
      // Add more event cases as needed
      default:
        console.log("Unhandled event type:", event.event);
    }

    // Respond to Paystack to confirm receipt
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error handling webhook:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json(
    { success: false, message: "Method not allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}
