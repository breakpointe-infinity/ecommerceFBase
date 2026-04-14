import { Logo } from "@/components/ui/Logo";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-16" aria-label="Footer">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 pb-16 border-b border-border">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Logo className="h-8 w-auto" />
            </div>
            <p className="body-small max-w-xs mb-8">
              Wholesale mobile repair parts for professionals. Real inventory, transparent pricing, reliable fulfillment.
            </p>
            <div className="flex flex-col gap-2">
              <span className="body-small text-text-muted">4812 Westheimer Rd, Suite 300</span>
              <span className="body-small text-text-muted">Houston, TX 77056</span>
              <a href="tel:+17135550182" className="body-small text-text-muted hover:text-accent transition-colors">(713) 555-0182</a>
              <a href="mailto:orders@irepaircelltech.com" className="body-small text-text-muted hover:text-accent transition-colors">orders@irepaircelltech.com</a>
              <span className="body-small text-text-muted">Mon – Fri 8 am – 6 pm CST</span>
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-text-subtle mb-6">Top Categories</div>
            <ul className="list-none flex flex-col gap-3">
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Screen Assemblies</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Batteries</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Camera Modules</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Charging Ports</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Back Glass</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Flex Cables</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-text-subtle mb-6">Company</div>
            <ul className="list-none flex flex-col gap-3">
              <li><Link href="/about" className="body-small hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Wholesale Program</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Become a Reseller</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Careers</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">News</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-text-subtle mb-6">Support</div>
            <ul className="list-none flex flex-col gap-3">
              <li><Link href="/tracking" className="body-small hover:text-accent transition-colors">Order Tracking</Link></li>
              <li><Link href="/tracking" className="body-small hover:text-accent transition-colors">Returns & RMA</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Account Portal</Link></li>
              <li><Link href="/warranty" className="body-small hover:text-accent transition-colors">Warranty Policy</Link></li>
              <li><Link href="#" className="body-small hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] text-text-subtle">© {new Date().getFullYear()} iRepair Celltech LLC. All rights reserved.</span>
          <nav className="flex gap-6 flex-wrap" aria-label="Legal links">
            <Link href="#" className="text-[11px] text-text-subtle hover:text-text-muted transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-[11px] text-text-subtle hover:text-text-muted transition-colors">Terms of Service</Link>
            <Link href="#" className="text-[11px] text-text-subtle hover:text-text-muted transition-colors">Cookie Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
