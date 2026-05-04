import { createClient } from "@supabase/supabase-js";
import { formatPrice } from "@/lib/utils";

export const revalidate = 0; // Dynamic route

export default async function AdminOrdersPage() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: orders, error } = await supabaseAdmin
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching orders:", error);
    return <div className="text-error">Failed to load orders.</div>;
  }

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold font-heading uppercase tracking-wide text-white">Orders</h1>
          <p className="mt-2 text-sm text-brand-gray-400">
            A list of all orders placed in your store.
          </p>
        </div>
      </div>
      
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-brand-border-primary rounded-lg">
              <table className="min-w-full divide-y divide-brand-border-primary">
                <thead className="bg-[#111]">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white sm:pl-6 uppercase tracking-wider font-heading">
                      Order ID
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-white uppercase tracking-wider font-heading">
                      Customer
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-white uppercase tracking-wider font-heading">
                      Status
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-white uppercase tracking-wider font-heading">
                      Payment
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-white uppercase tracking-wider font-heading">
                      Amount
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-white uppercase tracking-wider font-heading">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border-primary bg-brand-gray-50">
                  {orders?.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-brand-gray-500">
                        No orders found.
                      </td>
                    </tr>
                  ) : (
                    orders?.map((order) => (
                      <tr key={order.id} className="">
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6 font-mono">
                          {order.id.split("-")[0]}...
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-brand-gray-400">
                          <div className="font-medium text-white">{(order.shipping_address as any)?.fullName}</div>
                          <div className="text-xs">{(order.shipping_address as any)?.email}</div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          <span className={`inline-flex items-center rounded-sm px-2 py-1 text-xs font-medium uppercase font-heading tracking-widest ${
                            order.status === "DELIVERED" ? "bg-success/10 text-success" : 
                            order.status === "PROCESSING" ? "bg-warning/10 text-warning" : 
                            "bg-brand-gray-800 text-brand-gray-400"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          <span className={`inline-flex items-center rounded-sm px-2 py-1 text-xs font-medium uppercase font-heading tracking-widest ${
                            order.payment_status === "PAID" ? "bg-brand-primary/20 text-brand-primary" : 
                            "bg-error/10 text-error"
                          }`}>
                            {order.payment_status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-white font-medium">
                          {formatPrice(order.total_amount)}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-brand-gray-500">
                          {new Date(order.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
