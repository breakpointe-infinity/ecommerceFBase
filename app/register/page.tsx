"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/hooks/use-auth";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/welcome");
    }
  }, [isAuthenticated, router]);

  const handleGoogleRegister = async () => {
    setIsLoading(true);
    try {
      await login();
      // Router push is handled by useEffect when isAuthenticated changes
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-24 bg-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-10"></div>
        
        <div className="w-full max-w-md px-6 relative z-10">
          <div className="lab-card">
            <div className="text-center mb-10">
              <h1 className="h2 mb-2">Wholesale Application</h1>
              <p className="body-small">Join 2,400+ professional repair shops across North America.</p>
            </div>

            <div className="space-y-6">
              <div className="p-4 bg-accent-soft border border-accent-border rounded-lg flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  By applying, you verify that you are a professional repair technician or shop owner. We may request business verification documents for Tier 2 pricing.
                </p>
              </div>

              <Button 
                onClick={handleGoogleRegister} 
                className="w-full h-12 font-bold flex items-center justify-center gap-2" 
                disabled={isLoading}
              >
                {isLoading ? "Processing..." : "Sign up with Google"}
              </Button>
            </div>

            <div className="mt-10 pt-10 border-t border-border text-center">
              <p className="body-small mb-4">Already have an account?</p>
              <Button asChild variant="outline" className="w-full h-12 font-bold">
                <Link href="/login" className="flex items-center justify-center gap-2">
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
