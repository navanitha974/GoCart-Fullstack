import Razorpay from "razorpay";
import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import crypto from "crypto";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(request) {
  try {
    const { userId } = getAuth(request);
    if (!userId) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 });
    }

    const { razorpayPaymentId, razorpayOrderId, razorpaySignature, orderIds } = await request.json();
    if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature || !orderIds) {
      return NextResponse.json({ error: "Missing payment verification data." }, { status: 400 });
    }

    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (generatedSignature !== razorpaySignature) {
      return NextResponse.json({ error: "Invalid Razorpay signature." }, { status: 400 });
    }

    const payment = await razorpay.payments.fetch(razorpayPaymentId);
    if (payment.status !== "captured") {
      return NextResponse.json({ error: "Payment is not captured." }, { status: 400 });
    }

    const orderIdsArray = Array.isArray(orderIds)
      ? orderIds
      : orderIds.toString().split(",").map((id) => id.trim()).filter(Boolean);

    await prisma.order.updateMany({
      where: { id: { in: orderIdsArray }, userId },
      data: { isPaid: true },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { cart: {} },
    });

    return NextResponse.json({ message: "Payment verified and order updated" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
