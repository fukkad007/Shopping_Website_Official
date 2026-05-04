// ============================================================
// FUKKAD — Product Types
// ============================================================

import type { Size, ColorSlug } from "@/config/categories";

export type ProductStatus = "draft" | "active" | "archived";

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  position: number;
  isPrimary: boolean;
}

export interface ProductVariant {
  id: string;
  productId: string;
  size: Size;
  color: ColorSlug;
  sku: string;
  stock: number;
  priceOverride: number | null; // null = use base price
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;

  // Pricing
  basePrice: number;
  salePrice: number | null; // null = no sale
  compareAtPrice: number | null; // for "was ₹X" display

  // Classification
  categoryId: string;
  gender: string;
  fitType: string;
  collarType: string;
  style: string;

  // Status
  status: ProductStatus;
  featured: boolean;

  // Media
  images: ProductImage[];
  variants: ProductVariant[];

  // SEO
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];

  // Metadata
  tags: string[];
  totalStock: number;
  avgRating: number | null;
  reviewCount: number;

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

// Lightweight version for listing cards
export interface ProductCard {
  id: string;
  name: string;
  slug: string;
  basePrice: number;
  salePrice: number | null;
  gender: string;
  primaryImage: string;
  primaryImageAlt: string;
  category: string;
  featured: boolean;
  totalStock: number;
  avgRating: number | null;
  reviewCount: number;
}

// Product filters
export interface ProductFilters {
  gender?: string;
  category?: string;
  fitType?: string;
  collarType?: string;
  style?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: Size[];
  colors?: ColorSlug[];
  sort?: string;
  search?: string;
  page?: number;
  limit?: number;
}
