import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Shield, Users, Zap, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-24 bg-surface border-b border-border relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-10"></div>
          <div className="max-w-[1200px] mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <h1 className="h1 mb-6">Precision Parts for the Modern Bench.</h1>
              <p className="body-large mb-8">
                iRepair Celltech was founded on a simple principle: professional technicians deserve professional-grade parts without the guesswork.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 bg-bg">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="h2">The CellTech Standard</h2>
                <p className="body-base">
                  In an industry flooded with &quot;Grade A&quot; labels that mean nothing, we built our own testing lab. Every screen, battery, and module that leaves our facility has been bench-tested against OEM specifications.
                </p>
                <p className="body-base">
                  We don&apos;t just move boxes. We understand the physics of a digitizer and the chemistry of a lithium-ion cell. That knowledge is what we pass on to our partners.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-8">
                  <div>
                    <div className="text-3xl font-bold text-accent mb-1">10k+</div>
                    <div className="text-xs uppercase tracking-widest text-text-subtle font-bold">Parts SKU</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent mb-1">2.4k</div>
                    <div className="text-xs uppercase tracking-widest text-text-subtle font-bold">Active Shops</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-video bg-surface-alt rounded-2xl border border-border overflow-hidden shadow-2xl">
                  <img 
                    src="https://picsum.photos/seed/lab/800/600" 
                    alt="Our Testing Lab" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-accent p-6 rounded-xl shadow-xl hidden md:block">
                  <div className="text-white font-bold text-xl">Est. 2018</div>
                  <div className="text-white/80 text-xs uppercase tracking-widest">Houston, TX</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-surface border-y border-border">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="h2 mb-4">Our Core Values</h2>
              <p className="body-base text-text-muted max-w-2xl mx-auto">The principles that guide every shipment and every interaction.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Shield, title: "Integrity", desc: "No hidden defects. No inflated specs. Just the truth about every part." },
                { icon: Zap, title: "Velocity", desc: "Your bench can't wait. Same-day shipping is our baseline, not a perk." },
                { icon: Users, title: "Partnership", desc: "We succeed when your repair shop succeeds. We're an extension of your team." },
                { icon: Globe, title: "Sourcing", desc: "Direct-from-factory relationships ensure we control the quality from day one." }
              ].map((val, i) => (
                <div key={i} className="lab-card text-center">
                  <div className="w-12 h-12 rounded-xl bg-accent-soft border border-accent-border flex items-center justify-center mx-auto mb-6 text-accent">
                    <val.icon className="w-6 h-6" />
                  </div>
                  <h3 className="h3 mb-3">{val.title}</h3>
                  <p className="body-small">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
