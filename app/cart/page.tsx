"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/hooks/use-cart";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="w-20 h-20 rounded-full bg-surface-alt flex items-center justify-center text-text-subtle mb-6">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h1 className="h2 mb-4">Your Cart is Empty</h1>
          <p className="body-base text-text-muted mb-8">Looks like you haven&apos;t added any parts to your bench yet.</p>
          <Button asChild>
            <Link href="/explore">Browse Catalog</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 bg-bg">
        <div className="max-w-[1200px] mx-auto px-6">
          <h1 className="h2 mb-8">Shopping Cart ({totalItems})</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="lab-card flex flex-col sm:flex-row gap-6 items-center">
                  <div className="w-24 h-24 bg-surface-alt rounded-lg border border-border overflow-hidden shrink-0">
                    <img src={item.image || "https://picsum.photos/seed/part/200"} alt={item.name} className="w-full h-full object-cover grayscale" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-text-primary truncate">{item.name}</h3>
                    <p className="mono-text text-xs text-text-subtle mt-1">SKU: {item.sku || "N/A"}</p>
                    <div className="mt-4 flex items-center gap-4">
                      <div className="flex items-center border border-border rounded-md bg-surface-alt">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:text-accent transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:text-accent transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-text-subtle hover:text-danger transition-colors flex items-center gap-1 text-xs font-bold uppercase tracking-widest"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-lg">${((item.price * item.quantity) / 100).toFixed(2)}</div>
                    <div className="text-xs text-text-subtle">${(item.price / 100).toFixed(2)} / unit</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="space-y-6">
              <div className="lab-card">
                <h2 className="h3 mb-6">Order Summary</h2>
                <div className="space-y-4 body-small">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-text-primary">${(subtotal / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Shipping</span>
                    <span className="text-success font-bold">Calculated at next step</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span className="font-bold text-text-primary">$0.00</span>
                  </div>
                  <div className="pt-4 border-t border-border flex justify-between text-base font-bold text-text-primary">
                    <span>Total</span>
                    <span>${(subtotal / 100).toFixed(2)}</span>
                  </div>
                </div>
                <Button asChild className="w-full mt-8 h-12 font-bold">
                  <Link href="/checkout" className="flex items-center justify-center gap-2">
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>

              <div className="p-4 bg-accent-soft border border-accent-border rounded-lg">
                <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">Pro Tip</p>
                <p className="body-small text-text-primary leading-relaxed">
                  Add 5 more units of any iPhone OLED to unlock **Tier 2 Wholesale Pricing** (Save 8%).
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
