"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/hooks/use-auth";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/welcome");
    }
  }, [isAuthenticated, router]);

  const handleGoogleLogin = async () => {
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
              <h1 className="h2 mb-2">Technician Login</h1>
              <p className="body-small">Access your wholesale dashboard and order history.</p>
            </div>

            <div className="space-y-6">
              <Button 
                onClick={handleGoogleLogin} 
                className="w-full h-12 font-bold flex items-center justify-center gap-2" 
                disabled={isLoading}
              >
                {isLoading ? "Authenticating..." : "Sign in with Google"}
              </Button>
            </div>

            <div className="mt-10 pt-10 border-t border-border text-center">
              <p className="body-small mb-4">New to iRepair Celltech?</p>
              <Button asChild variant="outline" className="w-full h-12 font-bold">
                <Link href="/register" className="flex items-center justify-center gap-2">
                  Apply for Wholesale Account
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
