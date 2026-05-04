"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatPrice } from "@/lib/utils";

// Define the shipping address schema using Zod
const checkoutSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().regex(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"),
  street: z.string().min(5, "Please enter your full street address"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().regex(/^[0-9]{6}$/, "Please enter a valid 6-digit PIN code"),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getCartTotal, clearCart } = useCartStore();
  const [mounted, setMounted] = React.useState(false);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [paymentError, setPaymentError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
  });

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const total = getCartTotal();
  const shippingFee = 50; // Fixed flat shipping
  const finalAmount = total + shippingFee;

  const onSubmit = async (data: CheckoutValues) => {
    if (items.length === 0) return;
    setIsProcessing(true);
    setPaymentError(null);

    try {
      // 1. Create order on our backend
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, shippingAddress: data }),
      });

      const orderData = await response.json();

      if (!response.ok) {
        throw new Error(orderData.error || "Failed to create order");
      }

      // 2. Initialize Razorpay options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // Enter the Key ID generated from the Dashboard
        amount: orderData.amount, // Amount is in currency subunits. Default currency is INR.
        currency: "INR",
        name: "Fukkad",
        description: "Checkout Payment",
        order_id: orderData.id, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
        handler: async function (response: any) {
          // 3. Verify payment signature on our backend
          const verifyResponse = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              items: items,
              shippingAddress: data,
              totalAmount: finalAmount,
            }),
          });

          const verifyData = await verifyResponse.json();

          if (verifyResponse.ok) {
            // Payment successful and verified
            clearCart();
            router.push(`/checkout/success?orderId=${verifyData.orderId}`);
          } else {
            setPaymentError("Payment verification failed. Please contact support.");
            setIsProcessing(false);
          }
        },
        prefill: {
          name: data.fullName,
          email: data.email,
          contact: data.phone,
        },
        theme: {
          color: "#D4FF00", // Neon Volt Brand Color
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
          }
        }
      };

      // 4. Open Razorpay Checkout
      const rzp1 = new (window as any).Razorpay(options);
      
      rzp1.on('payment.failed', function (response: any) {
        setPaymentError(`Payment Failed: ${response.error.description}`);
        setIsProcessing(false);
      });

      rzp1.open();

    } catch (err: any) {
      console.error("Checkout Error:", err);
      setPaymentError(err.message || "An unexpected error occurred during checkout.");
      setIsProcessing(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="container-main section-padding">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      
      <div className="mb-10 text-center sm:text-left">
        <h1 className="font-heading uppercase text-4xl font-bold tracking-tight text-white mb-2">
          Checkout
        </h1>
        <p className="text-brand-gray-400">Complete your order securely.</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-brand-gray-50 border border-brand-border-primary rounded-lg">
          <h2 className="text-2xl font-bold text-white mb-4 font-heading uppercase tracking-widest">Your Cart is Empty</h2>
          <Button onClick={() => router.push("/products")}>
            Return to Shop
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column - Form */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="bg-brand-gray-50 p-6 sm:p-8 rounded-lg border border-brand-border-primary">
              <h2 className="text-xl font-bold text-white mb-6 font-heading uppercase tracking-wide">Shipping Address</h2>
              
              <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input 
                    label="Full Name" 
                    placeholder="John Doe" 
                    {...register("fullName")}
                    error={errors.fullName?.message}
                  />
                  <Input 
                    label="Phone Number" 
                    type="tel"
                    placeholder="9876543210" 
                    {...register("phone")}
                    error={errors.phone?.message}
                  />
                </div>

                <Input 
                  label="Email Address" 
                  type="email"
                  placeholder="john@example.com" 
                  {...register("email")}
                  error={errors.email?.message}
                />

                <Input 
                  label="Street Address" 
                  placeholder="123 Hype Street, Apt 4B" 
                  {...register("street")}
                  error={errors.street?.message}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <Input 
                    label="City" 
                    placeholder="Mumbai" 
                    {...register("city")}
                    error={errors.city?.message}
                  />
                  <Input 
                    label="State" 
                    placeholder="Maharashtra" 
                    {...register("state")}
                    error={errors.state?.message}
                  />
                  <Input 
                    label="PIN Code" 
                    placeholder="400001" 
                    {...register("pincode")}
                    error={errors.pincode?.message}
                  />
                </div>

              </form>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="bg-brand-gray-50 p-6 sm:p-8 rounded-lg border border-brand-border-primary sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6 font-heading uppercase tracking-wide">Order Summary</h2>
              
              <div className="flex flex-col gap-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 scrollbar-hide">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="relative h-16 w-12 shrink-0 rounded overflow-hidden bg-[#111]">
                      <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-brand-gray-400">
                        Qty: {item.quantity} {item.size && `| Size: ${item.size}`}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-white">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-brand-border-primary py-4 flex flex-col gap-3">
                <div className="flex justify-between text-sm text-brand-gray-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm text-brand-gray-400">
                  <span>Shipping</span>
                  <span>{formatPrice(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-white pt-2 border-t border-brand-border-primary mt-2">
                  <span>Total</span>
                  <span className="text-brand-primary">{formatPrice(finalAmount)}</span>
                </div>
              </div>

              {paymentError && (
                <div className="mt-4 p-3 rounded-sm bg-error/10 border border-error/50 text-error text-sm">
                  {paymentError}
                </div>
              )}

              <Button 
                type="submit" 
                form="checkout-form" 
                size="lg" 
                className="w-full mt-6 text-[#09090b]"
                isLoading={isProcessing}
              >
                Proceed to Pay
              </Button>
              
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-brand-gray-500">
                <span className="flex items-center gap-1">
                  🔒 Secure payment by Razorpay
                </span>
              </div>
            </div>
          </div>
          
        </div>
      )}
    </div>
  );
}
