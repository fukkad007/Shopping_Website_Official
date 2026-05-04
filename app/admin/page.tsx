import { createClient } from "@supabase/supabase-js";
import { formatPrice } from "@/lib/utils";
import { DollarSign, Package, ShoppingCart } from "lucide-react";

export const revalidate = 0; // Disable static caching for dashboard

export default async function AdminDashboardPage() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // Fetch metrics
  const { count: orderCount } = await supabaseAdmin
    .from("orders")
    .select("*", { count: "exact", head: true });

  const { data: orders } = await supabaseAdmin
    .from("orders")
    .select("total_amount")
    .eq("payment_status", "PAID");

  const totalRevenue = orders?.reduce((acc, order) => acc + order.total_amount, 0) || 0;

  const { count: productCount } = await supabaseAdmin
    .from("products")
    .select("*", { count: "exact", head: true });

  const stats = [
    { name: "Total Revenue", stat: formatPrice(totalRevenue), icon: DollarSign },
    { name: "Total Orders", stat: orderCount || 0, icon: ShoppingCart },
    { name: "Active Products", stat: productCount || 0, icon: Package },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold font-heading uppercase tracking-wide text-white mb-8">Dashboard Overview</h1>

      <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative overflow-hidden rounded-lg bg-brand-gray-50 border border-brand-border-primary px-4 pt-5 pb-12 shadow sm:px-6 sm:pt-6"
          >
            <dt>
              <div className="absolute rounded-md bg-brand-primary p-3">
                <item.icon className="h-6 w-6 text-[#09090b]" aria-hidden="true" />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-brand-gray-400">{item.name}</p>
            </dt>
            <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
              <p className="text-2xl font-semibold text-white font-heading tracking-wide">{item.stat}</p>
            </dd>
          </div>
        ))}
      </dl>
      
      <div className="mt-12">
        <h2 className="text-xl font-bold font-heading uppercase tracking-wide text-white mb-4">Quick Setup Guide</h2>
        <div className="bg-[#111] p-6 rounded-lg border border-brand-border-primary">
          <p className="text-brand-gray-400 mb-4">
            Welcome to the Fukkad Admin Portal! To get your store fully functional:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-sm text-brand-gray-400">
            <li>Go to <strong>Products</strong> in the sidebar.</li>
            <li>Click <strong>Add Product</strong> to upload your real garments.</li>
            <li>Wait for customers to place orders. They will appear in the <strong>Orders</strong> tab.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
