import { ShieldCheck, Clock, Layers, HeadphonesIcon } from "lucide-react";

export function TrustSection() {
  return (
    <section className="bg-surface border-y border-border py-[60px]" aria-labelledby="trust-title">
      <div className="max-w-[1200px] mx-auto px-7">
        <div className="mb-[26px]">
          <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-accent mb-1.5">Why iRepair Celltech</div>
          <h2 className="text-[21px] font-bold tracking-[-0.02em] text-text-primary leading-[1.2]" id="trust-title">Built for repair professionals</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
          <div className="p-[22px_20px] border border-border rounded-lg bg-surface transition-all duration-200 hover:border-accent-border hover:shadow-[0_0_0_3px_var(--color-accent-soft)] group">
            <div className="w-9 h-9 rounded-md bg-accent-soft flex items-center justify-center mb-3.5 text-accent-active transition-colors duration-200 group-hover:bg-accent group-hover:text-white" aria-hidden="true">
              <ShieldCheck className="w-[17px] h-[17px]" strokeWidth={1.9} />
            </div>
            <div className="text-[13px] font-bold text-text-primary mb-1.5 tracking-[-0.01em]">Quality-Tested Parts</div>
            <div className="text-[12px] text-text-muted leading-[1.6]">Every part passes functional testing before it ships. No mystery stock, no surprise failures on the bench.</div>
          </div>

          <div className="p-[22px_20px] border border-border rounded-lg bg-surface transition-all duration-200 hover:border-accent-border hover:shadow-[0_0_0_3px_var(--color-accent-soft)] group">
            <div className="w-9 h-9 rounded-md bg-accent-soft flex items-center justify-center mb-3.5 text-accent-active transition-colors duration-200 group-hover:bg-accent group-hover:text-white" aria-hidden="true">
              <Clock className="w-[17px] h-[17px]" strokeWidth={1.9} />
            </div>
            <div className="text-[13px] font-bold text-text-primary mb-1.5 tracking-[-0.01em]">48-Hour Fulfillment</div>
            <div className="text-[12px] text-text-muted leading-[1.6]">Orders placed by 2 PM ship same day. Bulk orders over $500 qualify for priority processing.</div>
          </div>

          <div className="p-[22px_20px] border border-border rounded-lg bg-surface transition-all duration-200 hover:border-accent-border hover:shadow-[0_0_0_3px_var(--color-accent-soft)] group">
            <div className="w-9 h-9 rounded-md bg-accent-soft flex items-center justify-center mb-3.5 text-accent-active transition-colors duration-200 group-hover:bg-accent group-hover:text-white" aria-hidden="true">
              <Layers className="w-[17px] h-[17px]" strokeWidth={1.9} />
            </div>
            <div className="text-[13px] font-bold text-text-primary mb-1.5 tracking-[-0.01em]">Tiered Bulk Pricing</div>
            <div className="text-[12px] text-text-muted leading-[1.6]">The more you order, the less you pay per unit. Volume discounts apply automatically at checkout.</div>
          </div>

          <div className="p-[22px_20px] border border-border rounded-lg bg-surface transition-all duration-200 hover:border-accent-border hover:shadow-[0_0_0_3px_var(--color-accent-soft)] group">
            <div className="w-9 h-9 rounded-md bg-accent-soft flex items-center justify-center mb-3.5 text-accent-active transition-colors duration-200 group-hover:bg-accent group-hover:text-white" aria-hidden="true">
              <HeadphonesIcon className="w-[17px] h-[17px]" strokeWidth={1.9} />
            </div>
            <div className="text-[13px] font-bold text-text-primary mb-1.5 tracking-[-0.01em]">Dedicated Account Support</div>
            <div className="text-[12px] text-text-muted leading-[1.6]">Real people, not tickets. Account managers assigned to shops ordering over $2k/month.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
