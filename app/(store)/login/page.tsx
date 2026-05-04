"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { siteConfig } from "@/config/site";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [isLogin, setIsLogin] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);
  
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  React.useEffect(() => {
    // Redirect if already logged in
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.push("/account/orders");
      }
    };
    checkUser();
  }, [router, supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        
        router.push("/account/orders");
        router.refresh();
      } else {
        const { error, data } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          }
        });

        if (error) throw error;

        if (data.user && data.user.identities && data.user.identities.length === 0) {
           setError("An account with this email already exists.");
        } else {
           setSuccess("Sign up successful! You can now log in.");
           setIsLogin(true);
        }
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-main section-padding flex items-center justify-center min-h-[70vh]">
      <div className="w-full max-w-md bg-brand-gray-50 border border-brand-border-primary rounded-lg p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <img 
            src={siteConfig.logo.src} 
            alt={siteConfig.logo.alt} 
            className="h-10 w-auto object-contain brightness-0 invert mb-6"
          />
          <h1 className="text-2xl font-heading font-bold uppercase tracking-widest text-white text-center">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-brand-gray-400 text-sm mt-2 text-center">
            {isLogin 
              ? "Sign in to track your orders and checkout faster." 
              : "Join Fukkad for exclusive drops and faster checkout."}
          </p>
        </div>

        {error && (
          <div className="bg-error/10 border border-error/50 text-error p-3 rounded-md mb-6 text-sm text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-success/10 border border-success/50 text-success p-3 rounded-md mb-6 text-sm text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Input 
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <Input 
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          
          <Button 
            type="submit" 
            className="w-full text-[#09090b] mt-2" 
            size="lg"
            isLoading={isLoading}
          >
            {isLogin ? "Sign In" : "Sign Up"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-brand-gray-400">
          {isLogin ? (
            <p>
              Don't have an account?{" "}
              <button onClick={() => setIsLogin(false)} className="text-brand-primary font-medium">
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button onClick={() => setIsLogin(true)} className="text-brand-primary font-medium">
                Sign In
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
