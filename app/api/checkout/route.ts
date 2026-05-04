import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getDummyProducts } from "@/lib/data/dummy-products";

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, shippingAddress } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Server-side price validation
    // In a real app, query your database here
    const products = await getDummyProducts();
    let calculatedSubtotal = 0;

    for (const item of items) {
      const product = products.find(p => p.id === item.productId);
      if (!product) {
        return NextResponse.json({ error: `Product not found: ${item.name}` }, { status: 400 });
      }
      
      const price = product.salePrice || product.basePrice;
      calculatedSubtotal += price * item.quantity;
    }

    const shippingFee = 50; // Fixed
    const finalTotal = calculatedSubtotal + shippingFee;

    // Razorpay requires amount in subunits (paise for INR)
    const amountInPaise = finalTotal * 100;

    // Create Razorpay Order
    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`,
      payment_capture: 1, // Auto-capture
      notes: {
        customer_name: shippingAddress.fullName,
        customer_email: shippingAddress.email,
        customer_phone: shippingAddress.phone,
      }
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      id: order.id,
      currency: order.currency,
      amount: order.amount,
    });

  } catch (error: any) {
    console.error("Razorpay Order Error:", error);
    return NextResponse.json(
      { error: "Failed to create payment order." },
      { status: 500 }
    );
  }
}
