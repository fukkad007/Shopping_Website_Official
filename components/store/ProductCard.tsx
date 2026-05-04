import * as React from "react";
import Link from "next/link";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const secondaryImage = product.images?.find((img) => !img.isPrimary) || primaryImage;
  
  const currentPrice = product.salePrice || product.basePrice;
  const isSale = !!product.salePrice && product.salePrice < product.basePrice;
  
  // Calculate discount percentage
  const discountPercent = isSale 
    ? Math.round(((product.basePrice - product.salePrice!) / product.basePrice) * 100)
    : 0;

  return (
    <Link href={`/products/${product.slug}`} className="group flex flex-col gap-3">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-brand-gray-100">
        {/* Badges */}
        <div className="absolute left-2 top-2 z-10 flex flex-col gap-1.5">
          {isSale && (
            <span className="inline-flex rounded-sm bg-brand-primary px-2 py-1 text-[11px] font-heading uppercase font-bold tracking-widest text-[#09090b] shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
          {product.totalStock < 10 && product.totalStock > 0 && (
            <span className="inline-flex rounded-sm bg-brand-black px-2 py-1 text-[11px] font-heading uppercase font-bold tracking-widest text-brand-white shadow-sm">
              Few Left
            </span>
          )}
          {product.totalStock === 0 && (
            <span className="inline-flex rounded-sm bg-brand-gray-300 px-2 py-1 text-[11px] font-heading uppercase font-bold tracking-widest text-brand-black shadow-sm">
              Sold Out
            </span>
          )}
        </div>

        {/* Image */}
        {primaryImage && (
          <img
            src={primaryImage.url}
            alt={primaryImage.alt || product.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-heading uppercase font-bold tracking-wide text-brand-black line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-brand-black">
            {formatPrice(currentPrice)}
          </span>
          {isSale && (
            <span className="text-xs text-brand-gray-500 line-through">
              {formatPrice(product.basePrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
