"use client";

import * as React from "react";
import { Heart, Share2, Ruler } from "lucide-react";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";

interface AddToCartFormProps {
  product: Product;
  availableColors: string[];
  availableSizes: string[];
}

export function AddToCartForm({ product, availableColors, availableSizes }: AddToCartFormProps) {
  const [selectedColor, setSelectedColor] = React.useState<string>(availableColors[0] || "");
  const [selectedSize, setSelectedSize] = React.useState<string>(availableSizes[0] || "");
  
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    // Find the specific variant ID based on selected color and size
    const variant = product.variants.find(
      (v) => v.color === selectedColor && v.size === selectedSize
    );
    
    // In a real app, variantId is important for inventory
    const variantId = variant?.id || `${product.id}-${selectedColor}-${selectedSize}`;
    
    const currentPrice = product.salePrice || product.basePrice;
    const primaryImage = product.images?.find((img) => img.isPrimary)?.url || product.images?.[0]?.url || "";

    addItem({
      id: variantId,
      productId: product.id,
      variantId: variant?.id,
      name: product.name,
      price: currentPrice,
      quantity: 1,
      image: primaryImage,
      size: selectedSize,
      color: selectedColor,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Colors */}
      {availableColors.length > 0 && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-brand-black">Color</h3>
            <span className="text-sm text-brand-gray-500 capitalize">{selectedColor}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {availableColors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={cn(
                  "h-10 w-10 rounded-full border-2 focus:outline-none focus:ring-2 focus:ring-brand-black focus:ring-offset-2 transition-transform active:scale-95",
                  selectedColor === color ? "border-brand-black" : "border-transparent shadow-[0_0_0_1px_rgba(0,0,0,0.1)]"
                )}
                style={{ backgroundColor: color === 'white' ? '#fff' : color === 'black' ? '#000' : color }}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Sizes */}
      {availableSizes.length > 0 && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-brand-black">Size</h3>
            <button className="flex items-center gap-1 text-sm text-brand-gray-500 underline">
              <Ruler className="h-4 w-4" /> Size Guide
            </button>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
            {availableSizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  "flex h-12 items-center justify-center rounded-md border font-medium transition-all active:scale-[0.98]",
                  selectedSize === size 
                    ? "border-brand-black bg-brand-black text-brand-white" 
                    : "border-brand-border-secondary bg-transparent text-white"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-4">
        <Button size="lg" className="flex-1 text-lg h-14" onClick={handleAddToCart}>
          Add to Cart
        </Button>
        <Button variant="outline" size="icon" className="h-14 w-14 shrink-0 border-brand-border-secondary">
          <Heart className="h-6 w-6 text-brand-gray-500" />
        </Button>
        <Button variant="outline" size="icon" className="h-14 w-14 shrink-0 border-brand-border-secondary hidden sm:inline-flex">
          <Share2 className="h-6 w-6 text-brand-gray-500" />
        </Button>
      </div>
    </div>
  );
}
