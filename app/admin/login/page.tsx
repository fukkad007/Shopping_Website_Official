"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function AdminLoginPage() {
  const router = useRouter();
  const [passcode, setPasscode] = React.useState("");
  const [error, setError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/admin");
        router.refresh(); // Important to refresh Server Components
      } else {
        setError(data.error || "Invalid passcode");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-white p-4">
      <div className="w-full max-w-md bg-brand-gray-50 border border-brand-border-primary rounded-lg p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-[#111] rounded-full flex items-center justify-center mb-4 border border-brand-border-secondary">
            <Lock className="w-8 h-8 text-brand-primary" />
          </div>
          <h1 className="text-2xl font-heading font-bold uppercase tracking-widest text-white text-center">
            Admin Portal
          </h1>
          <p className="text-brand-gray-400 text-sm mt-2">
            Restricted access. Enter passcode to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <Input 
              type="password"
              placeholder="Enter passcode..."
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="text-center tracking-widest"
              autoFocus
            />
            {error && (
              <p className="text-error text-sm mt-2 text-center">{error}</p>
            )}
          </div>
          
          <Button 
            type="submit" 
            className="w-full text-[#09090b]" 
            size="lg"
            isLoading={isLoading}
            disabled={!passcode}
          >
            Unlock Dashboard
          </Button>
        </form>
      </div>
    </div>
  );
}
