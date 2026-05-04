"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="container-main section-padding flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="bg-brand-gray-50 border border-brand-border-primary rounded-lg p-8 sm:p-12 max-w-lg w-full flex flex-col items-center">
        <div className="w-20 h-20 bg-brand-primary/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-brand-primary" />
        </div>
        
        <h1 className="font-heading uppercase text-3xl font-bold text-white tracking-widest mb-4">
          Order Confirmed!
        </h1>
        
        <p className="text-brand-gray-400 mb-6">
          Thank you for your purchase. We've received your order and will begin processing it right away.
        </p>

        {orderId && (
          <div className="bg-[#111] border border-brand-border-secondary rounded-md p-4 w-full mb-8">
            <p className="text-sm text-brand-gray-500 mb-1">Order Reference</p>
            <p className="font-mono text-white font-medium break-all">{orderId}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <Link 
            href="/products" 
            className="flex-1 inline-flex h-11 items-center justify-center rounded-sm bg-brand-primary text-[#09090b] font-heading uppercase font-bold tracking-wide"
          >
            Continue Shopping
          </Link>
          <Link 
            href="/account/orders" 
            className="flex-1 inline-flex h-11 items-center justify-center rounded-sm border-2 border-brand-border-secondary bg-transparent text-white font-heading uppercase font-bold tracking-wide"
          >
            Track Order
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <React.Suspense fallback={<div className="container-main section-padding flex items-center justify-center min-h-[60vh]">Loading...</div>}>
      <SuccessContent />
    </React.Suspense>
  );
}
