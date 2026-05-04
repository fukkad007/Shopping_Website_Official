"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getCartTotal } = useCartStore();
  const [mounted, setMounted] = React.useState(false);

  // Prevent hydration mismatch by only rendering after mount
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const total = getCartTotal();

  const footer = (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-base font-semibold text-brand-black">
        <span>Subtotal</span>
        <span>{formatPrice(total)}</span>
      </div>
      <p className="text-xs text-brand-gray-500">
        Shipping and taxes calculated at checkout.
      </p>
      {items.length === 0 ? (
        <Button size="lg" className="w-full" disabled>
          Proceed to Checkout
        </Button>
      ) : (
        <Link 
          href="/checkout" 
          onClick={closeCart}
          className="inline-flex h-11 w-full items-center justify-center rounded-md bg-brand-black px-8 text-base font-medium text-brand-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-black"
        >
          Proceed to Checkout
        </Link>
      )}
    </div>
  );

  return (
    <Drawer
      isOpen={isOpen}
      onClose={closeCart}
      side="right"
      title={`Shopping Cart (${items.length})`}
      size="md"
      footer={footer}
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
          <div className="rounded-full bg-brand-gray-100 p-6 text-brand-gray-400">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <h3 className="text-lg font-medium text-brand-black">Your cart is empty</h3>
          <p className="text-sm text-brand-gray-500 max-w-[200px]">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link 
            href="/products"
            onClick={closeCart}
            className="mt-4 inline-flex h-10 items-center justify-center rounded-md border border-brand-border-secondary bg-transparent px-4 py-2 text-sm font-medium text-brand-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-black"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4">
              {/* Item Image */}
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md border border-brand-border-secondary bg-brand-gray-50">
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              {/* Item Details */}
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between gap-2">
                    <h4 className="text-sm font-medium text-brand-black line-clamp-2">
                      {item.name}
                    </h4>
                    <span className="text-sm font-semibold text-brand-black shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                  <div className="text-xs text-brand-gray-500 flex gap-2">
                    {item.color && <span className="capitalize">{item.color}</span>}
                    {item.size && <span>• Size: {item.size}</span>}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center rounded-md border border-brand-border-secondary">
                    <button
                      className="flex h-8 w-8 items-center justify-center text-brand-gray-500 disabled:opacity-50"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="flex h-8 w-8 items-center justify-center text-xs font-medium text-brand-black">
                      {item.quantity}
                    </span>
                    <button
                      className="flex h-8 w-8 items-center justify-center text-brand-gray-500"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-brand-gray-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Drawer>
  );
}
