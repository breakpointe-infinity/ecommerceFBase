"use client";

import React, { useState, useEffect, Suspense, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Search, Package, ArrowRight, AlertCircle, RefreshCcw } from "lucide-react";

function TrackingContent() {
  const searchParams = useSearchParams();
  const initialOrder = searchParams.get("order") || "";
  const [orderNumber, setOrderNumber] = useState(initialOrder);
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<"none" | "found" | "error">("none");

  const performSearch = React.useCallback((query: string) => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    setResult("none");
    
    // Mock search delay
    setTimeout(() => {
      setIsSearching(false);
      // Simple mock logic: if it starts with 'ERR', show error, otherwise show found
      if (query.toUpperCase().startsWith("ERR")) {
        setResult("error");
      } else {
        setResult("found");
      }
    }, 800);
  }, []);

  useEffect(() => {
    if (initialOrder) {
      const timer = setTimeout(() => {
        performSearch(initialOrder);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [initialOrder, performSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(orderNumber);
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="w-full max-w-2xl mx-auto relative z-10 animate-fade-up">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface border border-border shadow-sm mb-6 text-accent">
            <Package className="w-8 h-8" />
          </div>
          <h1 className="h2 mb-4">Track Order or Start RMA</h1>
          <p className="body-large max-w-lg mx-auto">
            Enter your order confirmation number or RMA number below to check the status of your shipment or initiate a return.
          </p>
        </div>

        <div className="lab-card p-8 md:p-10 shadow-xl">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-text-subtle" />
              </div>
              <input
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                className="lab-input w-full pl-11 h-14 text-lg font-mono uppercase placeholder:normal-case"
                placeholder="e.g. ORD-12345 or RMA-9876"
                required
              />
            </div>
            <button 
              type="submit"
              disabled={isSearching || !orderNumber.trim()}
              className="h-14 px-8 bg-accent text-white font-bold rounded-md hover:bg-accent-hover transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {isSearching ? (
                <RefreshCcw className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Track Status</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Results Area */}
          <div className="mt-8">
            {result === "found" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="border border-border rounded-lg overflow-hidden bg-surface-alt/50">
                  <div className="p-4 border-b border-border bg-surface flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Order Number</div>
                      <div className="font-mono text-lg font-bold text-text-primary">{orderNumber.toUpperCase()}</div>
                    </div>
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-bg text-success text-xs font-bold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
                        Delivered
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="relative pl-6 border-l-2 border-border space-y-8 before:absolute before:inset-0 before:ml-[-1px] before:-translate-x-1/2 before:w-0.5 before:bg-gradient-to-b before:from-success before:to-transparent before:h-1/2">
                      <div className="relative">
                        <div className="absolute -left-[31px] w-4 h-4 rounded-full bg-success border-4 border-surface"></div>
                        <h4 className="font-bold text-text-primary mb-1">Delivered</h4>
                        <p className="text-sm text-text-muted">Package left at front desk. Signed by: J. Smith</p>
                        <div className="text-xs text-text-subtle mt-1 font-mono">Oct 24, 2026 • 10:42 AM</div>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[31px] w-4 h-4 rounded-full bg-border border-4 border-surface"></div>
                        <h4 className="font-bold text-text-primary mb-1">Out for Delivery</h4>
                        <p className="text-sm text-text-muted">Package is out for delivery.</p>
                        <div className="text-xs text-text-subtle mt-1 font-mono">Oct 24, 2026 • 07:15 AM</div>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[31px] w-4 h-4 rounded-full bg-border border-4 border-surface"></div>
                        <h4 className="font-bold text-text-primary mb-1">Shipped</h4>
                        <p className="text-sm text-text-muted">Package has left the facility.</p>
                        <div className="text-xs text-text-subtle mt-1 font-mono">Oct 23, 2026 • 04:30 PM</div>
                      </div>
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-border flex justify-end">
                      <button className="px-4 py-2 bg-surface border border-border rounded-md text-sm font-bold text-text-primary hover:border-accent hover:text-accent transition-colors duration-200">
                        Start RMA / Return Items
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {result === "error" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 p-6 border border-danger/30 bg-danger-bg rounded-lg flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-danger shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-danger mb-1">Order Not Found</h4>
                  <p className="text-sm text-danger/80">
                    We couldn&apos;t find an order or RMA matching &quot;{orderNumber}&quot;. Please check the number and try again. If you continue to have issues, contact support.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function TrackingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header />
      <Suspense fallback={<main className="flex-1 flex items-center justify-center"><RefreshCcw className="w-6 h-6 animate-spin text-accent" /></main>}>
        <TrackingContent />
      </Suspense>
      <Footer />
    </div>
  );
}
