"use client";

import { Button } from "@/components/ui/button";
import { Search, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Hero() {
  const [modelInput, setModelInput] = useState("");
  const [isValidated, setIsValidated] = useState<boolean | null>(null);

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
    <section className="relative pt-24 pb-32 overflow-hidden bg-bg border-b border-border">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/10 via-bg to-bg"></div>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-alt border border-border text-xs font-medium text-text-muted mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            New: Pro-Series OLEDs Now Shipping
          </div>
          
          <h1 className="mb-6 animate-fade-up [animation-delay:100ms]">
            Precision Parts for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-hover">
              Pro Technicians.
            </span>
          </h1>
          
          <p className="body-large mb-10 max-w-2xl mx-auto lg:mx-0 animate-fade-up [animation-delay:200ms]">
            Stop guessing on quality. We provide bench-tested, lab-grade replacement parts with transparent specs and 1-year warranties.
          </p>

          {/* Technician Validation UI */}
          <div className="lab-card max-w-md mx-auto lg:mx-0 shadow-2xl relative overflow-hidden text-left animate-fade-up [animation-delay:300ms]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent/50 to-transparent"></div>
            <label className="block text-xs font-mono text-text-subtle uppercase tracking-wider mb-3">
              Technician Validation
            </label>
            <div className="relative">
              <input 
                type="text" 
                value={modelInput}
                onChange={handleValidate}
                placeholder="Enter A-Series Number (e.g. A3257)" 
                className={`lab-input w-full font-mono placeholder:text-text-subtle ${isValidated === true ? 'border-success/50 focus:border-success' : isValidated === false ? 'border-danger/50 focus:border-danger' : ''}`}
                suppressHydrationWarning
              />
              {isValidated === true && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-success flex items-center gap-1 bg-surface pl-2">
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
                  {isValidated === true ? "View Verified Part" : "Browse Catalog"}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Hero Image / Graphic */}
        <div className="flex-1 relative hidden lg:block animate-fade-up [animation-delay:400ms]">
          <div className="relative w-full aspect-square max-w-[500px] mx-auto">
            {/* Abstract representation of an OLED screen / lab tech */}
            <div className="absolute inset-0 rounded-2xl border border-border bg-surface/50 backdrop-blur-sm shadow-2xl overflow-hidden flex items-center justify-center">
              <div className="w-3/4 h-3/4 border border-accent/20 rounded-xl relative flex flex-col bg-bg/50">
                <div className="h-8 border-b border-accent/20 flex items-center px-4 gap-2">
                  <div className="w-2 h-2 rounded-full bg-danger/50"></div>
                  <div className="w-2 h-2 rounded-full bg-warning/50"></div>
                  <div className="w-2 h-2 rounded-full bg-success/50"></div>
                </div>
                <div className="flex-1 p-6 font-mono text-[10px] text-accent/70 flex flex-col gap-2">
                  <p>{`> INIT DIAGNOSTIC SEQUENCE`}</p>
                  <p>{`> SCANNING PANEL: A3257`}</p>
                  <p className="text-success">{`> LUMINANCE: 400cd/m2 [PASS]`}</p>
                  <p className="text-success">{`> COLOR TEMP: 6600K [PASS]`}</p>
                  <p className="text-success">{`> DIGITIZER: 120Hz [PASS]`}</p>
                  <p className="mt-auto text-text-subtle">AWAITING TECHNICIAN INPUT...</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
