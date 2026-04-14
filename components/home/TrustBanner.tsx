import { CheckCircle2, ShieldCheck, Truck } from "lucide-react";

export function TrustBanner() {
  return (
    <section className="bg-surface border-y border-border py-16 relative overflow-hidden">
      {/* Subtle grid background for "lab" feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20"></div>
      
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Pillar 1 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-2xl bg-accent-soft border border-accent-border flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform duration-200 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="h3 mb-3">100% Bench-Tested</h3>
            <p className="body-small max-w-[280px]">
              Every iPhone 17 Pro Max OLED is tested for <span className="mono-text font-bold text-accent">400cd</span> luminance and <span className="mono-text font-bold text-accent">6600K</span> color accuracy.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-2xl bg-accent-soft border border-accent-border flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform duration-200 shadow-sm">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="h3 mb-3">Built for Repair Cycles</h3>
            <p className="body-small max-w-[280px]">
              Orders placed by 2:00 PM EST ship same-day. Real-time tracking so your bench never stays empty.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="flex flex-col items-center text-center group relative">
            {/* CellTech Seal */}
            <div className="absolute -top-4 -right-2 w-14 h-14 bg-accent rounded-full flex items-center justify-center text-[9px] font-bold text-white uppercase tracking-wider text-center leading-tight shadow-lg rotate-12 border-4 border-surface z-20">
              Certified<br/>Grade A
            </div>
            <div className="w-16 h-16 rounded-2xl bg-accent-soft border border-accent-border flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform duration-200 shadow-sm">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="h3 mb-3">1-Year Pro Warranty</h3>
            <p className="body-small max-w-[280px]">
              We cover manufacturer defects and &quot;ghost touching.&quot; No-hassle DOA returns with pre-paid labels for Tier 1 shops.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
