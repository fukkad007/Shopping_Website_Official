// ============================================================
// FUKKAD — Site Configuration
// Central brand config — edit this file to change brand identity
// ============================================================

export const siteConfig = {
  // Brand
  name: "FUKKAD",
  tagline: "Dailywear that hits different",
  description:
    "Premium dailywear t-shirts and casual garments for the bold GenZ. Oversize, slim fit, graphic printed — all styles that hit different.",
  url: "https://fukkad.vercel.app",

  // Logo
  logo: {
    src: "/logo.jpeg",
    alt: "FUKKAD Logo",
    width: 120,
    height: 40,
  },

  // Contact
  contact: {
    email: "support@fukkad.com",
    phone: "+91 83730 21989",
    whatsapp: "918373021989",
  },

  // Social
  social: {
    instagram: "https://instagram.com/fukkad",
    twitter: "https://twitter.com/fukkad",
    facebook: "https://facebook.com/fukkad",
  },

  // Business
  currency: "INR",
  currencySymbol: "₹",
  locale: "en-IN",

  // Shipping
  shipping: {
    flatRate: 50, // ₹50 flat rate
    freeAbove: null, // No free shipping threshold (set a number like 999 to enable)
  },

  // Payments
  payments: {
    razorpay: true,
    cod: true,
    codExtraCharge: 0, // COD is free
  },

  // SEO
  seo: {
    titleTemplate: "%s | FUKKAD",
    defaultTitle: "FUKKAD — Dailywear that hits different",
    defaultDescription:
      "Shop premium dailywear t-shirts, oversize fits, graphic prints and more. Bold styles for GenZ. Free COD. Fast delivery across India.",
    ogImage: "/og-image.png",
    twitterHandle: "@fukkad",
  },

  // Footer
  footer: {
    sections: [
      {
        title: "Shop",
        links: [
          { label: "All Products", href: "/products" },
          { label: "Men", href: "/products?gender=men" },
          { label: "Women", href: "/products?gender=women" },
          { label: "Unisex", href: "/products?gender=unisex" },
          { label: "New Arrivals", href: "/products?sort=newest" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Contact Us", href: "/support" },
          { label: "Track Order", href: "/orders" },
          { label: "Returns & Exchange", href: "/support#returns" },
          { label: "FAQs", href: "/support#faqs" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms & Conditions", href: "/terms" },
        ],
      },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
