import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase Admin Client to bypass RLS for inserting orders securely
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      razorpay_payment_id, 
      razorpay_order_id, 
      razorpay_signature,
      items,
      shippingAddress,
      totalAmount
    } = body;

    // 1. Verify Razorpay Signature
    const secret = process.env.RAZORPAY_KEY_SECRET!;
    const shasum = crypto.createHmac("sha256", secret);
    shasum.update(`${razorpay_order_id}|${razorpay_payment_id}`);
    const expectedSignature = shasum.digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // 2. Insert Order into Supabase
    // Using service role, we can insert without a logged-in user session
    // We store the customer info in a JSONB column or separate fields if schema permits
    // We defined `orders` table in Phase 2
    
    // Check if user exists based on email, or just proceed as guest
    // For now, save as guest if no user ID provided
    
    // Create the order record
    const { data: orderData, error: orderError } = await supabaseAdmin
      .from("orders")
      .insert({
        user_id: null, // Guest checkout for now
        status: "PROCESSING",
        total_amount: totalAmount,
        payment_id: razorpay_payment_id,
        payment_status: "PAID",
        payment_method: "RAZORPAY",
        shipping_address: shippingAddress,
      })
      .select()
      .single();

    if (orderError) {
      console.error("Supabase Order Insert Error:", orderError);
      throw new Error("Failed to save order to database");
    }

    // 3. Insert Order Items
    const orderItemsToInsert = items.map((item: any) => ({
      order_id: orderData.id,
      product_id: item.productId,
      variant_id: item.variantId || null,
      quantity: item.quantity,
      unit_price: item.price,
      subtotal: item.price * item.quantity,
    }));

    const { error: itemsError } = await supabaseAdmin
      .from("order_items")
      .insert(orderItemsToInsert);

    if (itemsError) {
      console.error("Supabase Order Items Insert Error:", itemsError);
      // Depending on business logic, we might want to alert admin here, 
      // but payment is already verified.
    }

    return NextResponse.json({ 
      success: true, 
      orderId: orderData.id 
    });

  } catch (error: any) {
    console.error("Payment Verification Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to verify payment." },
      { status: 500 }
    );
  }
}
