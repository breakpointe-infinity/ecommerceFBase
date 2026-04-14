"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck, FileText, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function WarrantyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header />
      
      <main className="flex-1 py-16 px-6">
        <div className="max-w-[800px] mx-auto animate-fade-up">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-soft border border-accent-border mb-6 text-accent">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="h1 mb-4">Warranty Policy</h1>
            <p className="body-large">
              Comprehensive protection for repair professionals. We stand behind every part we sell.
            </p>
          </div>

          <div className="space-y-12">
            {/* Section 1 */}
            <section className="lab-card">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-success-bg text-success flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="h3 mb-2">1-Year Pro Warranty</h2>
                  <p className="body-base">
                    All parts purchased from iRepair Celltech are covered by a 1-year warranty against manufacturer defects. This includes issues such as &quot;ghost touching,&quot; dead pixels, and premature battery degradation (dropping below 80% health within 300 cycles).
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section className="lab-card">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-warning-bg text-warning flex items-center justify-center shrink-0 mt-1">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="h3 mb-2">What is NOT Covered</h2>
                  <p className="body-base mb-4">
                    Our warranty is designed to protect against manufacturing defects, not accidental damage or improper installation. The following are explicitly excluded from warranty coverage:
                  </p>
                  <ul className="space-y-3 text-text-muted">
                    <li className="flex items-start gap-2">
                      <span className="text-accent font-bold mt-0.5">•</span>
                      <span>Physical damage (cracked glass, torn flex cables, scratched LCDs).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent font-bold mt-0.5">•</span>
                      <span>Water or liquid damage.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent font-bold mt-0.5">•</span>
                      <span>Damage caused by improper installation or technician error.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent font-bold mt-0.5">•</span>
                      <span>Parts with removed or tampered warranty stamps/stickers.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="lab-card">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-surface-alt border border-border text-text-primary flex items-center justify-center shrink-0 mt-1">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="h3 mb-2">RMA Process</h2>
                  <p className="body-base mb-4">
                    We&apos;ve streamlined our RMA process to ensure you get replacements quickly and keep your bench moving.
                  </p>
                  <ol className="space-y-4 text-text-muted list-decimal list-inside">
                    <li>Navigate to the <a href="/tracking" className="text-accent hover:underline font-medium">Tracking & RMA</a> page.</li>
                    <li>Enter your original order number to initiate a return.</li>
                    <li>Select the defective items and provide a brief description of the issue.</li>
                    <li>Print the pre-paid shipping label (available for Tier 1 accounts) and ship the items back.</li>
                    <li>Once received and verified, store credit or a replacement will be issued within 48 hours.</li>
                  </ol>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
