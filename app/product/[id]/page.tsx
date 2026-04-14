"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShieldCheck, Zap, Plus, Minus } from "lucide-react";
import Image from "next/image";
import { FitmentChecker } from "@/components/product/FitmentChecker";
import { CompatibilityMatrix } from "@/components/product/CompatibilityMatrix";
import { useCart } from "@/hooks/use-cart";
import { useState, use } from "react";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: "iphone-17-pro-max-oled",
      name: "CellTech Pro-Series OLED for iPhone 17 Pro Max",
      price: 14999,
      quantity: quantity,
      sku: "A3257-OLED-PRO",
      image: "https://picsum.photos/seed/iphone/400"
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-[1200px] mx-auto px-6">
          
          {/* Top Section: Gallery & Buy Box */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            
            {/* Left: Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square bg-surface rounded-2xl border border-border relative overflow-hidden flex items-center justify-center p-8 shadow-sm">
                <div className="w-full h-full border-2 border-dashed border-border flex flex-col items-center justify-center text-text-subtle rounded-xl">
                  <span className="mono-text mb-2">High-Def OLED Assembly Image</span>
                  <span className="body-small text-center px-4">Showing front and back, IC chips, and flex cable orientation.</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-surface rounded-lg border border-border flex items-center justify-center hover:border-accent transition-colors cursor-pointer">
                    <span className="text-[10px] uppercase font-mono text-text-subtle">View {i}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Product Details & Buy Box */}
            <div className="flex flex-col">
              <div className="mb-8">
                <h1 className="h2 mb-4">
                  CellTech Pro-Series OLED for iPhone 17 Pro Max (A3257)
                </h1>
                <p className="body-large">
                  Premium Soft-OLED Assembly with 1-Year Technician Warranty.
                </p>
              </div>

              {/* Price & Badge */}
              <div className="flex flex-wrap items-center gap-6 mb-10">
                <div className="text-4xl font-bold text-text-primary tracking-tight">$149.99</div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-success-bg border border-success/20 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
                  <span className="text-xs font-bold text-success uppercase tracking-wider">Bench-Tested Batch</span>
                </div>
              </div>

              {/* Fitment Checker */}
              <div className="mb-10">
                <FitmentChecker />
              </div>

              {/* Wholesale Pricing Ladder */}
              <div className="lab-card mb-10">
                <h3 className="text-xs font-bold text-text-primary mb-6 uppercase tracking-[0.2em]">Wholesale Pricing Tier</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="body-base">1–4 Units</span>
                    <span className="mono-text text-text-primary font-bold">$149.99 /ea</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-border/50">
                    <span className="body-base">5–9 Units</span>
                    <div className="text-right">
                      <span className="mono-text text-text-primary font-bold">$139.99 /ea</span>
                      <span className="text-accent text-xs font-bold ml-2">(-7%)</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-border/50">
                    <span className="font-bold text-accent">10+ Units</span>
                    <div className="text-right">
                      <span className="mono-text text-accent font-bold">$129.99 /ea</span>
                      <span className="text-accent text-xs font-bold ml-2">(Tier 1)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex gap-4 mb-10">
                <div className="flex items-center border border-border rounded-lg bg-surface-alt overflow-hidden">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-4 hover:bg-surface transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="w-12 text-center font-mono font-bold text-text-primary">
                    {quantity}
                  </div>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-4 hover:bg-surface transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <Button 
                  onClick={handleAddToCart}
                  className={`flex-1 h-14 font-bold text-lg shadow-lg transition-all duration-300 ${isAdded ? 'bg-success hover:bg-success shadow-success/20' : 'bg-accent hover:bg-accent-hover shadow-accent/20'}`}
                >
                  {isAdded ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Added to Bench
                    </span>
                  ) : "Quick Add to Cart"}
                </Button>
              </div>

              {/* Trust Copy */}
              <div className="mt-auto pt-8 border-t border-border">
                <h4 className="text-xs font-bold text-text-primary mb-4 uppercase tracking-widest">The CellTech Guarantee</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 body-small">
                    <ShieldCheck className="w-5 h-5 text-accent" />
                    <span>1-Year Warranty. No-hassle DOA returns.</span>
                  </li>
                  <li className="flex items-center gap-3 body-small">
                    <Zap className="w-5 h-5 text-accent" />
                    <span>Same-day shipping before 2:00 PM EST.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* Middle Section: Technical Specs Table */}
          <div className="mb-20">
            <h2 className="h3 mb-8">Technical Specifications</h2>
            <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {[
                    { label: "Panel Type", value: "Soft OLED (Flexible)" },
                    { label: "Brightness", value: "400 cd/m² (Luminance)" },
                    { label: "Color Temp", value: "6600 K (True-to-Life)" },
                    { label: "Resolution", value: "1320 x 2868 px" },
                    { label: "Size", value: "6.9-inch Diagonal" },
                    { label: "IC Chip", value: "Pre-soldered, Low-profile" },
                  ].map((spec, idx) => (
                    <tr key={spec.label} className={idx !== 5 ? "border-b border-border/50" : ""}>
                      <td className="py-5 px-6 body-base font-medium w-1/3 bg-surface-alt/30">{spec.label}</td>
                      <td className="py-5 px-6 text-text-primary border-l border-border/50 mono-text font-bold">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Section: Compatibility Matrix */}
          <div className="animate-fade-up">
            <CompatibilityMatrix />
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
