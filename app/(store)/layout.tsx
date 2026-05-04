// Store routes placeholder
// This layout will wrap all customer-facing pages
import { Header, Footer, CartDrawer } from "@/components/store";

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
