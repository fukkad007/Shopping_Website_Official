// ============================================================
// FUKKAD — Product Categories Configuration
// Add or remove categories by editing this file
// ============================================================

export interface CategoryConfig {
  slug: string;
  label: string;
  description?: string;
  image?: string;
}

export interface GenderConfig {
  slug: string;
  label: string;
}

export interface FitTypeConfig {
  slug: string;
  label: string;
}

export interface CollarTypeConfig {
  slug: string;
  label: string;
}

export interface StyleConfig {
  slug: string;
  label: string;
}

// ——— Gender Categories ———
export const genderCategories: GenderConfig[] = [
  { slug: "men", label: "Men" },
  { slug: "women", label: "Women" },
  { slug: "unisex", label: "Unisex" },
];

// ——— Fit Types ———
export const fitTypes: FitTypeConfig[] = [
  { slug: "oversize", label: "Oversize" },
  { slug: "slim", label: "Slim Fit" },
  { slug: "regular", label: "Regular Fit" },
];

// ——— Collar Types ———
export const collarTypes: CollarTypeConfig[] = [
  { slug: "round-neck", label: "Round Neck" },
  { slug: "polo", label: "Polo" },
  { slug: "v-neck", label: "V-Neck" },
];

// ——— Styles ———
export const styles: StyleConfig[] = [
  { slug: "graphic-printed", label: "Graphic Printed" },
  { slug: "solid", label: "Solid" },
  { slug: "striped", label: "Striped" },
];

// ——— Product Categories (for navigation tabs) ———
export const productCategories: CategoryConfig[] = [
  {
    slug: "all",
    label: "All",
    description: "Browse all products",
  },
  {
    slug: "men",
    label: "Men",
    description: "Dailywear for men",
  },
  {
    slug: "women",
    label: "Women",
    description: "Dailywear for women",
  },
  {
    slug: "unisex",
    label: "Unisex",
    description: "Styles for everyone",
  },
];

// ——— Size Chart ———
export const sizes = ["XS", "S", "M", "L", "XL", "XXL", "3XL"] as const;
export type Size = (typeof sizes)[number];

// ——— Available Colors (can be extended) ———
export const availableColors = [
  { slug: "black", label: "Black", hex: "#000000" },
  { slug: "white", label: "White", hex: "#FFFFFF" },
  { slug: "navy", label: "Navy", hex: "#1E3A5F" },
  { slug: "olive", label: "Olive", hex: "#556B2F" },
  { slug: "charcoal", label: "Charcoal", hex: "#36454F" },
  { slug: "maroon", label: "Maroon", hex: "#800000" },
  { slug: "cream", label: "Cream", hex: "#FFFDD0" },
  { slug: "sage", label: "Sage", hex: "#B2AC88" },
] as const;

export type ColorSlug = (typeof availableColors)[number]["slug"];

// ——— Sort Options ———
export const sortOptions = [
  { slug: "newest", label: "Newest" },
  { slug: "price-asc", label: "Price: Low to High" },
  { slug: "price-desc", label: "Price: High to Low" },
  { slug: "popular", label: "Most Popular" },
] as const;
