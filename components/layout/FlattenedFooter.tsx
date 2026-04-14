import Link from "next/link";

export function FlattenedFooter() {
  return (
    <footer className="bg-surface border-t border-border py-4 shrink-0">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-text-subtle">
          © {new Date().getFullYear()} iRepair Celltech. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-xs text-text-subtle">
          <Link href="/terms" className="hover:text-accent transition-colors">Terms</Link>
          <Link href="/privacy" className="hover:text-accent transition-colors">Privacy</Link>
          <Link href="/contact" className="hover:text-accent transition-colors">Support</Link>
        </div>
      </div>
    </footer>
  );
}
