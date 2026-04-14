"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Smartphone, Globe, Hash } from "lucide-react";

export function CompatibilityMatrix() {
  return (
    <div className="space-y-8">
      <h2 className="h3">Compatibility Matrix</h2>
      <Accordion className="w-full space-y-4">
        <AccordionItem value="models" className="lab-card p-0 border-none overflow-hidden">
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-surface-alt/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-accent/10 flex items-center justify-center">
                <Smartphone className="w-4 h-4 text-accent" />
              </div>
              <span className="font-bold text-text-primary">Model Numbers</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 pt-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["A3257", "A3258", "A3259", "A3260"].map((model) => (
                <div key={model} className="bg-surface-alt rounded p-3 text-center border border-border">
                  <span className="mono-text font-bold text-text-primary">{model}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 body-small italic">
              * Verified for all regional variants of the iPhone 17 Pro Max.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="carriers" className="lab-card p-0 border-none overflow-hidden">
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-surface-alt/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-accent/10 flex items-center justify-center">
                <Globe className="w-4 h-4 text-accent" />
              </div>
              <span className="font-bold text-text-primary">Carrier Compatibility</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 pt-2">
            <p className="body-base mb-4">
              This assembly is fully compatible with all major US and International carriers, including:
            </p>
            <div className="flex flex-wrap gap-2">
              {["Verizon", "AT&T", "T-Mobile", "Sprint", "Unlocked"].map((carrier) => (
                <span key={carrier} className="px-3 py-1 bg-surface-alt border border-border rounded-full text-xs font-bold text-text-muted">
                  {carrier}
                </span>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="parts" className="lab-card p-0 border-none overflow-hidden">
          <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-surface-alt/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-accent/10 flex items-center justify-center">
                <Hash className="w-4 h-4 text-accent" />
              </div>
              <span className="font-bold text-text-primary">Internal Part Numbers</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 pt-2">
            <div className="space-y-2">
              <div className="flex justify-between body-small">
                <span>Apple P/N:</span>
                <span className="mono-text font-bold">821-04562-A</span>
              </div>
              <div className="flex justify-between body-small">
                <span>CellTech SKU:</span>
                <span className="mono-text font-bold">SKU-IP17PM-OLED-PRO</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
