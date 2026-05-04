import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export const revalidate = 0;

export default async function AdminProductsPage() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: products, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching products:", error);
    return <div className="text-error">Failed to load products.</div>;
  }

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold font-heading uppercase tracking-wide text-white">Products</h1>
          <p className="mt-2 text-sm text-brand-gray-400">
            Manage your store's inventory and catalog.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <Link 
            href="/admin/products/new"
            className="inline-flex items-center justify-center rounded-sm bg-brand-primary px-4 py-2 text-sm font-heading font-bold uppercase tracking-wide text-[#09090b]"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Link>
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
                      Product Name
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-white uppercase tracking-wider font-heading">
                      Category
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-white uppercase tracking-wider font-heading">
                      Price
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-white uppercase tracking-wider font-heading">
                      Status
                    </th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Edit</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border-primary bg-brand-gray-50">
                  {products?.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-brand-gray-500">
                        No products found. Click "Add Product" to create one.
                      </td>
                    </tr>
                  ) : (
                    products?.map((product) => (
                      <tr key={product.id} className="">
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">
                          <div className="flex items-center">
                            {product.images && product.images.length > 0 && (
                              <div className="h-10 w-10 shrink-0 mr-4 bg-[#111] rounded overflow-hidden">
                                <img src={product.images[0]} alt="" className="h-10 w-10 object-cover" />
                              </div>
                            )}
                            <div>
                              <div className="font-medium text-white">{product.name}</div>
                              <div className="text-brand-gray-500 text-xs">{product.slug}</div>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-brand-gray-400">
                          {product.category_slug}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-white font-medium">
                          {product.sale_price ? (
                            <div className="flex items-center gap-2">
                              <span>{formatPrice(product.sale_price)}</span>
                              <span className="text-xs text-brand-gray-500 line-through">{formatPrice(product.base_price)}</span>
                            </div>
                          ) : (
                            formatPrice(product.base_price)
                          )}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                          <span className={`inline-flex items-center rounded-sm px-2 py-1 text-xs font-medium uppercase font-heading tracking-widest ${
                            product.is_active ? "bg-success/10 text-success" : "bg-brand-gray-800 text-brand-gray-400"
                          }`}>
                            {product.is_active ? "Active" : "Draft"}
                          </span>
                        </td>
                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <Link href={`/admin/products/${product.id}`} className="text-brand-primary">
                            Edit<span className="sr-only">, {product.name}</span>
                          </Link>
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
