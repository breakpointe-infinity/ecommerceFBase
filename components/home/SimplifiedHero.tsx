"use client";

import { useState, useEffect } from "react";
import { Search, CheckCircle2, ShieldCheck, Truck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const FEED_ITEMS = [
  {
    icon: <CheckCircle2 className="w-8 h-8 text-accent" />,
    title: "100% Bench-Tested",
    description: "Every iPhone 17 Pro Max OLED is tested for 400cd luminance and 6600K color accuracy."
  },
  {
    icon: <Truck className="w-8 h-8 text-accent" />,
    title: "Built for Repair Cycles",
    description: "Orders placed by 2:00 PM EST ship same-day. Real-time tracking so your bench never stays empty."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-accent" />,
    title: "1-Year Pro Warranty",
    description: "We cover manufacturer defects and 'ghost touching.' No-hassle DOA returns with pre-paid labels."
  },
  {
    icon: <CheckCircle2 className="w-8 h-8 text-accent" />,
    title: "Clear Tiered Wholesale",
    description: "Transparent pricing ladder (1 / 5 / 10+ units). No hidden fees or messy tables."
  }
];

export function SimplifiedHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modelInput, setModelInput] = useState("");
  const [isValidated, setIsValidated] = useState<boolean | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % FEED_ITEMS.length);
    }, 8000); // Change every 8 seconds
    return () => clearInterval(interval);
  }, []);

  const handleValidate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase();
    setModelInput(val);
    if (val === "A3257") {
      setIsValidated(true);
    } else if (val.length >= 5) {
      setIsValidated(false);
    } else {
      setIsValidated(null);
    }
  };

  return (
    <section className="relative flex-1 flex flex-col items-center justify-center overflow-hidden bg-bg py-12">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/10 via-bg to-bg"></div>
      
      <div className="max-w-[800px] w-full mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Dynamic Feed / Carousel (Above Search) */}
        <div className="w-full h-[220px] sm:h-[180px] relative mb-12 flex items-center justify-center">
          {FEED_ITEMS.map((item, idx) => (
            <div 
              key={idx}
              className={`absolute inset-0 flex flex-col items-center text-center transition-all duration-700 ease-in-out ${
                idx === activeIndex 
                  ? 'opacity-100 translate-y-0 pointer-events-auto' 
                  : 'opacity-0 translate-y-8 pointer-events-none'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl bg-accent-soft border border-accent-border flex items-center justify-center mb-6 shadow-sm">
                {item.icon}
              </div>
              <h2 className="h2 mb-3">{item.title}</h2>
              <p className="body-large max-w-lg mx-auto">{item.description}</p>
            </div>
          ))}
          
          {/* Progress Indicators */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {FEED_ITEMS.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-6 bg-accent' : 'w-2 bg-border hover:bg-text-subtle'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Search / Validation Modal */}
        <div className="lab-card w-full max-w-md shadow-2xl relative overflow-hidden text-left bg-surface/80 backdrop-blur-md">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent/50 to-transparent"></div>
          <label className="block text-xs font-mono text-text-subtle uppercase tracking-wider mb-3">
            Technician Validation / Part Search
          </label>
          <div className="relative">
            <input 
              type="text" 
              value={modelInput}
              onChange={handleValidate}
              placeholder="Enter A-Series Number (e.g. A3257)" 
              className={`lab-input w-full font-mono placeholder:text-text-subtle bg-bg/50 ${isValidated === true ? 'border-success/50 focus:border-success' : isValidated === false ? 'border-danger/50 focus:border-danger' : ''}`}
              suppressHydrationWarning
            />
            {isValidated === true && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-success flex items-center gap-1 bg-transparent pl-2">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            )}
          </div>
          
          {/* Validation Feedback */}
          <div className="mt-3 h-6">
            {isValidated === true && (
              <p className="text-xs text-success font-medium flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Compatibility: iPhone 17 Pro Max
              </p>
            )}
            {isValidated === false && (
              <p className="text-xs text-danger font-medium flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
                Model not found. Try A3257.
              </p>
            )}
          </div>

          <Button 
            className={`w-full mt-4 h-12 font-bold transition-all duration-200 ${isValidated === true ? 'bg-success hover:bg-success/90 text-white' : 'bg-accent hover:bg-accent-hover text-white'}`}
            asChild
          >
            <Link href={isValidated === true ? "/product/sku_ip17pm_oled" : "/explore"}>
              <span className="flex items-center justify-center gap-2">
                {isValidated === true ? "View Verified Part" : "Browse Full Catalog"}
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </Button>
        </div>

      </div>
    </section>
  );
}
