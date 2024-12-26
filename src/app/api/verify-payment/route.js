import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req) {
  try {
    const body = await req.json();
    const { reference } = body;

    // console.log("SHOW DATA FROM PAYMENT BUTTON +++++++++++ ", data)

    if (!reference) {
      return NextResponse.json(
        { success: false, error: "No reference provided" },
        { status: 400 }
      );
    }

    const secretKey = process.env.PAYSTACK_SECRET_KEY; // Replace with your Paystack Secret Key

    const response = await axios.get(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
    });

    const { data } = response;
    if (data.status) {
      return NextResponse.json({ success: true, data: data.data }, { status: 200 });
    } else {
      return NextResponse.json(
        { success: false, error: "Payment verification failed" },
        { status: 400 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json(
    { success: false, error: "Method not allowed" },
    { status: 405 }
  );
}
