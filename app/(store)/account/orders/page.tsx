import { createClient } from "@supabase/supabase-js";
import { formatPrice } from "@/lib/utils";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Package } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

// We need server-side auth check
import { createServerClient, type CookieOptions } from "@supabase/ssr";

export const revalidate = 0;

export default async function CustomerOrdersPage() {
  const cookieStore = await cookies();

  // Create Supabase SSR client for server component
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch orders matching this user's email
  // (In a complete implementation, you'd match by user_id. Since we checked out as guest with email in JSONB,
  // we use a jsonb filter or just use service role if user_id wasn't set.
  // We'll use service role here to find orders by email for simplicity in this demo,
  // or ideally we would have linked user_id during checkout if they were logged in).

  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // We filter orders where shipping_address->>email equals the user's email
  const { data: orders, error } = await supabaseAdmin
    .from("orders")
    .select("*, order_items(*)")
    .eq("shipping_address->>email", user.email)
    .order("created_at", { ascending: false });

  return (
    <div className="container-main section-padding min-h-[70vh]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold font-heading uppercase tracking-wide text-white mb-2">My Orders</h1>
        <p className="text-brand-gray-400 mb-8">View and track your Fukkad purchases.</p>

        {(!orders || orders.length === 0) ? (
          <div className="text-center py-16 bg-brand-gray-50 border border-brand-border-primary rounded-lg">
            <Package className="w-12 h-12 text-brand-gray-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2 font-heading uppercase tracking-widest">No Orders Yet</h2>
            <p className="text-brand-gray-400 mb-6">You haven't placed any orders with this account.</p>
            <Link 
              href="/products"
              className="inline-flex h-11 items-center justify-center rounded-sm bg-brand-primary px-8 text-sm font-heading font-bold uppercase tracking-wide text-[#09090b]"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-brand-gray-50 border border-brand-border-primary rounded-lg overflow-hidden">
                {/* Order Header */}
                <div className="bg-[#111] px-6 py-4 border-b border-brand-border-primary flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-brand-gray-500 font-medium mb-1">ORDER PLACED</p>
                    <p className="text-sm text-white">{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-brand-gray-500 font-medium mb-1">TOTAL</p>
                    <p className="text-sm font-semibold text-brand-primary">{formatPrice(order.total_amount)}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs text-brand-gray-500 font-medium mb-1">ORDER REFERENCE</p>
                    <p className="text-sm text-white font-mono">{order.id}</p>
                  </div>
                </div>

                {/* Order Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`inline-flex items-center rounded-sm px-3 py-1 text-xs font-bold uppercase font-heading tracking-widest ${
                      order.status === "DELIVERED" ? "bg-success/10 text-success" : 
                      order.status === "PROCESSING" ? "bg-warning/10 text-warning" : 
                      "bg-brand-gray-800 text-brand-gray-400"
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="space-y-4 divide-y divide-brand-border-primary">
                    {order.order_items.map((item: any) => (
                      <div key={item.id} className="pt-4 flex gap-4">
                        <div className="w-16 h-20 bg-[#111] rounded overflow-hidden flex-shrink-0 flex items-center justify-center">
                           <Package className="w-6 h-6 text-brand-gray-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white mb-1">Product ID: {item.product_id}</p>
                          <p className="text-xs text-brand-gray-400 mb-2">Qty: {item.quantity}</p>
                          <p className="text-sm font-semibold text-white">{formatPrice(item.unit_price)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
