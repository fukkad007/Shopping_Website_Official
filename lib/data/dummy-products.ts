import { Product } from "@/types/product";

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: "prod_1",
    name: "Classic Over-sized Core T-Shirt",
    slug: "classic-oversized-core-tshirt",
    description: "The ultimate daily wear. Premium 240 GSM cotton, perfectly tailored for an oversized fit that drops right at the shoulders.",
    shortDescription: "Premium 240 GSM oversized fit.",
    basePrice: 1299,
    salePrice: 899,
    compareAtPrice: 1499,
    categoryId: "cat_unisex",
    gender: "unisex",
    fitType: "oversize",
    collarType: "round-neck",
    style: "solid",
    status: "active",
    featured: true,
    totalStock: 150,
    avgRating: 4.8,
    reviewCount: 124,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: [],
    images: [
      {
        id: "img_1_1",
        url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
        alt: "Classic Oversized Core T-Shirt White Front",
        position: 0,
        isPrimary: true,
      },
      {
        id: "img_1_2",
        url: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
        alt: "Classic Oversized Core T-Shirt Black Front",
        position: 1,
        isPrimary: false,
      }
    ],
    variants: [
      {
        id: "var_1_1",
        productId: "prod_1",
        size: "M",
        color: "black",
        sku: "FUK-OS-BLK-M",
        stock: 50,
        priceOverride: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "var_1_2",
        productId: "prod_1",
        size: "L",
        color: "black",
        sku: "FUK-OS-BLK-L",
        stock: 30,
        priceOverride: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "var_1_3",
        productId: "prod_1",
        size: "M",
        color: "white",
        sku: "FUK-OS-WHT-M",
        stock: 40,
        priceOverride: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ]
  },
  {
    id: "prod_2",
    name: "Urban Graphic Print Tee",
    slug: "urban-graphic-print-tee",
    description: "Bold back print that hits different. Crafted with care for the modern streetwear enthusiast.",
    shortDescription: "Bold back print streetwear tee.",
    basePrice: 1499,
    salePrice: 1099,
    compareAtPrice: 1899,
    categoryId: "cat_men",
    gender: "men",
    fitType: "oversize",
    collarType: "round-neck",
    style: "graphic-printed",
    status: "active",
    featured: true,
    totalStock: 80,
    avgRating: 4.6,
    reviewCount: 89,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: [],
    images: [
      {
        id: "img_2_1",
        url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
        alt: "Urban Graphic Print Tee Front",
        position: 0,
        isPrimary: true,
      }
    ],
    variants: [
      {
        id: "var_2_1",
        productId: "prod_2",
        size: "L",
        color: "charcoal",
        sku: "FUK-GR-CHAR-L",
        stock: 20,
        priceOverride: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ]
  },
  {
    id: "prod_3",
    name: "Slim Fit Minimal Polo",
    slug: "slim-fit-minimal-polo",
    description: "Keep it classy and clean. This slim fit polo is perfect for smart-casual evenings out.",
    shortDescription: "Smart-casual minimal polo.",
    basePrice: 1599,
    salePrice: null,
    compareAtPrice: 1999,
    categoryId: "cat_men",
    gender: "men",
    fitType: "slim",
    collarType: "polo",
    style: "solid",
    status: "active",
    featured: false,
    totalStock: 45,
    avgRating: 4.2,
    reviewCount: 34,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: [],
    images: [
      {
        id: "img_3_1",
        url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
        alt: "Slim Fit Minimal Polo Front",
        position: 0,
        isPrimary: true,
      }
    ],
    variants: [
      {
        id: "var_3_1",
        productId: "prod_3",
        size: "M",
        color: "navy",
        sku: "FUK-POLO-NVY-M",
        stock: 15,
        priceOverride: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ]
  },
  {
    id: "prod_4",
    name: "Essential Crop Drop Tee",
    slug: "essential-crop-drop-tee",
    description: "The perfect crop tee for her. Light, breathable, and styled for everyday impact.",
    shortDescription: "Breathable everyday crop tee.",
    basePrice: 999,
    salePrice: 799,
    compareAtPrice: 1299,
    categoryId: "cat_women",
    gender: "women",
    fitType: "regular",
    collarType: "round-neck",
    style: "solid",
    status: "active",
    featured: false,
    totalStock: 120,
    avgRating: 4.9,
    reviewCount: 210,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: [],
    images: [
      {
        id: "img_4_1",
        url: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&w=800&q=80",
        alt: "Essential Crop Drop Tee Front",
        position: 0,
        isPrimary: true,
      }
    ],
    variants: [
      {
        id: "var_4_1",
        productId: "prod_4",
        size: "S",
        color: "olive",
        sku: "FUK-CROP-OLV-S",
        stock: 50,
        priceOverride: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ]
  }
];

// Helper to fetch dummy data for frontend tests
export async function getDummyProducts(searchParams?: {
  gender?: string;
  category?: string;
  sort?: string;
}) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  let filtered = [...DUMMY_PRODUCTS];

  if (searchParams?.gender && searchParams.gender !== "all") {
    filtered = filtered.filter((p) => p.gender === searchParams.gender);
  }

  // Simple sorting logic
  if (searchParams?.sort) {
    switch (searchParams.sort) {
      case "price-asc":
        filtered.sort((a, b) => (a.salePrice || a.basePrice) - (b.salePrice || b.basePrice));
        break;
      case "price-desc":
        filtered.sort((a, b) => (b.salePrice || b.basePrice) - (a.salePrice || a.basePrice));
        break;
      case "newest":
      default:
        // Already naturally sorted by array index / insertion for dummy data
        break;
    }
  }

  return filtered;
}

export async function getDummyProductBySlug(slug: string) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return DUMMY_PRODUCTS.find((p) => p.slug === slug) || null;
}
