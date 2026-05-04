"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, ShoppingCart, Package, LogOut, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const adminNav = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Products", href: "/admin/products", icon: Package },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  // Don't show sidebar on login page
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    // To logout, we simply delete the cookie.
    // In a real app we might have an API route to clear it securely, 
    // but clearing it via client document.cookie works for simple setups, 
    // though HTTP-only cookies must be cleared by server.
    // Let's call an API to clear the cookie.
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#0a0a0a] border-r border-brand-border-primary">
      <div className="h-16 flex items-center px-6 border-b border-brand-border-primary">
        <Link href="/admin" className="flex items-center gap-2">
          <img 
            src={siteConfig.logo.src} 
            alt={siteConfig.logo.alt} 
            className="h-8 w-auto object-contain brightness-0 invert"
          />
          <span className="font-heading uppercase tracking-widest text-brand-primary text-xs ml-2 font-bold border border-brand-primary px-1 rounded-sm">ADMIN</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {adminNav.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                isActive 
                  ? "bg-brand-primary/10 text-brand-primary" 
                  : "text-brand-gray-400"
              }`}
            >
              <item.icon className={`h-5 w-5 ${isActive ? "text-brand-primary" : ""}`} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-brand-border-primary">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2 text-brand-gray-400 rounded-md"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#09090b]">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <SidebarContent />
      </div>

      {/* Mobile Header & Content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <div className="md:hidden h-16 border-b border-brand-border-primary bg-[#0a0a0a] flex items-center justify-between px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="font-heading uppercase tracking-widest text-brand-primary font-bold">ADMIN PORTAL</span>
          </Link>
          <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="text-white">
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Sidebar Overlay */}
        {isMobileOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-black/80" onClick={() => setIsMobileOpen(false)} />
            <div className="relative flex w-full max-w-xs flex-1 flex-col bg-[#0a0a0a]">
              <div className="absolute top-0 right-0 -mr-12 pt-4">
                <button
                  type="button"
                  className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                  onClick={() => setIsMobileOpen(false)}
                >
                  <span className="sr-only">Close sidebar</span>
                  <X className="h-6 w-6 text-white" aria-hidden="true" />
                </button>
              </div>
              <SidebarContent />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none">
          <div className="py-6 px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
