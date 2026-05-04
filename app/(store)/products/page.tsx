import * as React from "react";
import { getDummyProducts } from "@/lib/data/dummy-products";
import { ProductFilters, ProductGrid } from "@/components/store";

export const metadata = {
  title: "Shop All Products",
  description: "Browse our entire collection of premium dailywear.",
};

// Next.js 15+ async searchParams
type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  
  // Extract simple string params
  const filterParams = {
    gender: typeof params.gender === "string" ? params.gender : undefined,
    category: typeof params.category === "string" ? params.category : undefined,
    sort: typeof params.sort === "string" ? params.sort : undefined,
  };

  const products = await getDummyProducts(filterParams);

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8 border-b border-brand-border-primary pb-8">
        <h1 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
          Shop {filterParams.gender && filterParams.gender !== "all" ? <span className="capitalize">{filterParams.gender}</span> : "All"}
        </h1>
        <p className="mt-2 text-base text-brand-gray-500">
          Dailywear that hits different. Explore our latest drops.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:gap-x-8 xl:gap-x-12">
        {/* Sidebar Filters (Desktop) / Drawer (Mobile - TODO later) */}
        <aside className="mb-8 w-full shrink-0 lg:mb-0 lg:w-64">
          <div className="sticky top-24">
            <ProductFilters />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}
