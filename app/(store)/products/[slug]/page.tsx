import * as React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Heart, Share2, Ruler } from "lucide-react";
import { getDummyProductBySlug } from "@/lib/data/dummy-products";
import { formatPrice, cn } from "@/lib/utils";
import { AddToCartForm } from "@/components/store/AddToCartForm";

// Next.js 15+ async params
type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const product = await getDummyProductBySlug(resolvedParams.slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const product = await getDummyProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const primaryImage = product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const otherImages = product.images?.filter((img) => img.id !== primaryImage?.id) || [];
  
  const currentPrice = product.salePrice || product.basePrice;
  const isSale = !!product.salePrice && product.salePrice < product.basePrice;

  // Extract unique colors and sizes from variants
  const availableColors = Array.from(new Set(product.variants?.map(v => v.color) || []));
  const availableSizes = Array.from(new Set(product.variants?.map(v => v.size) || []));

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-brand-gray-500">
        <Link href="/" className="text-brand-black">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/products" className="text-brand-black">Shop</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-brand-black font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row sm:gap-6 lg:flex-col xl:flex-row">
          {/* Thumbnails */}
          <div className="flex w-full overflow-x-auto sm:w-24 sm:flex-col sm:overflow-visible gap-4 shrink-0">
            {primaryImage && (
              <button className="relative aspect-[3/4] w-20 sm:w-full overflow-hidden rounded-md border-2 border-brand-black">
                <img src={primaryImage.url} alt="Thumbnail" className="absolute inset-0 h-full w-full object-cover" />
              </button>
            )}
            {otherImages.map((img) => (
              <button key={img.id} className="relative aspect-[3/4] w-20 sm:w-full overflow-hidden rounded-md border border-brand-border-secondary">
                <img src={img.url} alt="Thumbnail" className="absolute inset-0 h-full w-full object-cover" />
              </button>
            ))}
          </div>
          
          {/* Main Image */}
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-brand-gray-100 flex-1">
            {primaryImage ? (
              <img src={primaryImage.url} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-brand-gray-200 text-brand-gray-400">No Image</div>
            )}
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {isSale && (
                <span className="inline-flex rounded-full bg-error px-3 py-1 text-xs font-bold tracking-wider text-white uppercase shadow-sm">
                  Sale
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-6 border-b border-brand-border-primary pb-6">
            <h1 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-4 flex items-center gap-4">
              <span className="text-2xl font-semibold text-brand-black">
                {formatPrice(currentPrice)}
              </span>
              {isSale && (
                <span className="text-lg text-brand-gray-500 line-through">
                  {formatPrice(product.basePrice)}
                </span>
              )}
            </div>
          </div>

          <div className="mb-8 prose prose-sm text-brand-gray-600">
            <p>{product.description}</p>
          </div>

          <AddToCartForm 
            product={product} 
            availableColors={availableColors} 
            availableSizes={availableSizes} 
          />

          {/* Details / USP */}
          <div className="mt-10 border-t border-brand-border-primary pt-8">
            <ul className="flex flex-col gap-3 text-sm text-brand-gray-600">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-black" /> Premium 240 GSM Cotton
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-black" /> High-density Puff Print
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-black" /> Ships within 48 hours
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-black" /> Free COD available
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
