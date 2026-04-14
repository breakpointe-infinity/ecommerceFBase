import { Check, X } from "lucide-react";

export function CompetitiveMatrix() {
  return (
    <section className="py-24 bg-bg border-t border-border">
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="h2 mb-4">
            Why Top Shops Choose CellTech
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            We don&apos;t just sell parts; we provide the data and reliability your repair business needs to scale.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-surface-alt border-b border-border">
                  <th className="py-5 px-6 font-bold text-text-subtle uppercase tracking-widest text-[10px] w-1/3">Feature</th>
                  <th className="py-5 px-6 font-bold text-text-subtle uppercase tracking-widest text-[10px] w-1/3 border-l border-border">Parts4Cells (The Giant)</th>
                  <th className="py-5 px-6 font-bold text-accent uppercase tracking-widest text-[10px] w-1/3 border-l border-border bg-accent/5">CellTech (Your MVP)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-border/50">
                  <td className="py-5 px-6 font-bold text-text-primary">Product Names</td>
                  <td className="py-5 px-6 text-text-muted border-l border-border/50">&quot;IP17PM OLED BLK&quot;</td>
                  <td className="py-5 px-6 text-text-primary border-l border-border/50 bg-accent/5 mono-text font-bold">iPhone 17 Pro Max OLED (A3257) - Cosmic Orange</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-5 px-6 font-bold text-text-primary">Pricing</td>
                  <td className="py-5 px-6 text-text-muted border-l border-border/50">Hidden or messy tables</td>
                  <td className="py-5 px-6 text-text-primary border-l border-border/50 bg-accent/5 font-bold">Clear Tiered Wholesale Ladder (1 / 5 / 10+ units)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-5 px-6 font-bold text-text-primary">Spec Detail</td>
                  <td className="py-5 px-6 text-text-muted border-l border-border/50">&quot;High Quality&quot;</td>
                  <td className="py-5 px-6 text-text-primary border-l border-border/50 bg-accent/5 mono-text font-bold">400cd Luminance / 6600K Color Temp</td>
                </tr>
                <tr>
                  <td className="py-5 px-6 font-bold text-text-primary">Ordering</td>
                  <td className="py-5 px-6 text-text-muted border-l border-border/50">Manual/Cluttered</td>
                  <td className="py-5 px-6 text-text-primary border-l border-border/50 bg-accent/5 font-bold">&quot;One-Click Reorder&quot; for Pro Accounts</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
