"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ShoppingBag, User, Menu, LogOut, Package } from "lucide-react";
import { siteConfig } from "@/config/site";
import { productCategories } from "@/config/categories";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/lib/store/cart";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function Header() {
  const router = useRouter();
  const supabase = createClient();
  const { openCart, getCartCount } = useCartStore();
  const [mounted, setMounted] = React.useState(false);
  const [user, setUser] = React.useState<any>(null);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    
    // Check initial session
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };
    getUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsDropdownOpen(false);
    router.push("/");
    router.refresh();
  };

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = mounted ? getCartCount() : 0;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-border-primary bg-brand-white/80 backdrop-blur-md text-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Menu & Logo */}
        <div className="flex items-center gap-4 lg:hidden">
          <Button variant="ghost" size="icon" aria-label="Menu">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <img 
              src={siteConfig.logo.src} 
              alt={siteConfig.logo.alt} 
              width={siteConfig.logo.width} 
              height={siteConfig.logo.height} 
              className="h-8 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Logo */}
        <div className="hidden lg:flex lg:items-center">
          <Link href="/" className="flex items-center gap-2">
            <img 
              src={siteConfig.logo.src} 
              alt={siteConfig.logo.alt} 
              width={siteConfig.logo.width} 
              height={siteConfig.logo.height} 
              className="h-10 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {productCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="text-sm font-medium text-brand-gray-600"
            >
              {category.label}
            </Link>
          ))}
        </nav>

        {/* Actions (Search, Account, Cart) */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Button variant="ghost" size="icon" aria-label="Search" className="hidden sm:inline-flex">
            <Search className="h-5 w-5" />
          </Button>
          <div className="relative">
            {user ? (
              <>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  aria-label="Account Menu"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <User className="h-5 w-5 text-brand-primary" />
                </Button>
                
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md bg-[#111] border border-brand-border-secondary shadow-lg py-1 z-50">
                    <div className="px-4 py-2 border-b border-brand-border-secondary">
                      <p className="text-xs text-brand-gray-400 truncate">{user.email}</p>
                    </div>
                    <Link 
                      href="/account/orders" 
                      className="flex items-center px-4 py-2 text-sm text-white"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <Package className="mr-2 h-4 w-4" />
                      My Orders
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-error text-left"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link 
                href="/login"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-sm font-medium"
                aria-label="Login"
              >
                <User className="h-5 w-5" />
              </Link>
            )}
          </div>
          <Button variant="ghost" size="icon" aria-label="Cart" className="relative" onClick={openCart}>
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-black text-[10px] text-brand-white">
                {cartCount}
              </span>
            )}
          </Button>
        </div>

      </div>
    </header>
  );
}
