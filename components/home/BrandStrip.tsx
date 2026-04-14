import Link from "next/link";

export function BrandStrip() {
  return (
    <nav className="bg-surface border-b border-border" aria-label="Shop by brand">
      <div className="max-w-[1200px] mx-auto px-7">
        <div className="flex items-stretch overflow-x-auto scrollbar-none">
          <Link href="#" className="flex-1 min-w-[108px] flex flex-col items-center justify-center gap-[7px] py-[17px] px-3 border-r border-border cursor-pointer text-text-muted text-[12px] font-semibold text-center whitespace-nowrap transition-colors duration-100 outline-none relative hover:bg-surface-alt hover:text-text-primary focus-visible:ring-[2px] focus-visible:ring-inset focus-visible:ring-ring group">
            <div className="w-8 h-8 rounded-md border border-border bg-surface-alt flex items-center justify-center text-[13px] font-extrabold text-text-primary transition-colors duration-100 shrink-0 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-active">
              
            </div>
            Apple
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 origin-center transition-transform duration-200 rounded-t-sm group-hover:scale-x-100" />
          </Link>
          
          <Link href="#" className="flex-1 min-w-[108px] flex flex-col items-center justify-center gap-[7px] py-[17px] px-3 border-r border-border cursor-pointer text-text-muted text-[12px] font-semibold text-center whitespace-nowrap transition-colors duration-100 outline-none relative hover:bg-surface-alt hover:text-text-primary focus-visible:ring-[2px] focus-visible:ring-inset focus-visible:ring-ring group">
            <div className="w-8 h-8 rounded-md border border-border bg-surface-alt flex items-center justify-center text-[10px] font-extrabold text-text-primary transition-colors duration-100 shrink-0 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-active">
              SAM
            </div>
            Samsung
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 origin-center transition-transform duration-200 rounded-t-sm group-hover:scale-x-100" />
          </Link>

          <Link href="#" className="flex-1 min-w-[108px] flex flex-col items-center justify-center gap-[7px] py-[17px] px-3 border-r border-border cursor-pointer text-text-muted text-[12px] font-semibold text-center whitespace-nowrap transition-colors duration-100 outline-none relative hover:bg-surface-alt hover:text-text-primary focus-visible:ring-[2px] focus-visible:ring-inset focus-visible:ring-ring group">
            <div className="w-8 h-8 rounded-md border border-border bg-surface-alt flex items-center justify-center text-[13px] font-extrabold text-text-primary transition-colors duration-100 shrink-0 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-active">
              G
            </div>
            Google
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 origin-center transition-transform duration-200 rounded-t-sm group-hover:scale-x-100" />
          </Link>

          <Link href="#" className="flex-1 min-w-[108px] flex flex-col items-center justify-center gap-[7px] py-[17px] px-3 border-r border-border cursor-pointer text-text-muted text-[12px] font-semibold text-center whitespace-nowrap transition-colors duration-100 outline-none relative hover:bg-surface-alt hover:text-text-primary focus-visible:ring-[2px] focus-visible:ring-inset focus-visible:ring-ring group">
            <div className="w-8 h-8 rounded-md border border-border bg-surface-alt flex items-center justify-center text-[10px] font-extrabold text-text-primary transition-colors duration-100 shrink-0 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-active">
              MOT
            </div>
            Motorola
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 origin-center transition-transform duration-200 rounded-t-sm group-hover:scale-x-100" />
          </Link>

          <Link href="#" className="flex-1 min-w-[108px] flex flex-col items-center justify-center gap-[7px] py-[17px] px-3 border-r border-border cursor-pointer text-text-muted text-[12px] font-semibold text-center whitespace-nowrap transition-colors duration-100 outline-none relative hover:bg-surface-alt hover:text-text-primary focus-visible:ring-[2px] focus-visible:ring-inset focus-visible:ring-ring group">
            <div className="w-8 h-8 rounded-md border border-border bg-surface-alt flex items-center justify-center text-[11px] font-extrabold text-text-primary transition-colors duration-100 shrink-0 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-active">
              LG
            </div>
            LG
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 origin-center transition-transform duration-200 rounded-t-sm group-hover:scale-x-100" />
          </Link>

          <Link href="#" className="flex-1 min-w-[108px] flex flex-col items-center justify-center gap-[7px] py-[17px] px-3 border-r border-border cursor-pointer text-text-muted text-[12px] font-semibold text-center whitespace-nowrap transition-colors duration-100 outline-none relative hover:bg-surface-alt hover:text-text-primary focus-visible:ring-[2px] focus-visible:ring-inset focus-visible:ring-ring group">
            <div className="w-8 h-8 rounded-md border border-border bg-surface-alt flex items-center justify-center text-[10px] font-extrabold text-text-primary transition-colors duration-100 shrink-0 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-active">
              1+
            </div>
            OnePlus
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 origin-center transition-transform duration-200 rounded-t-sm group-hover:scale-x-100" />
          </Link>

          <Link href="#" className="flex-1 min-w-[108px] flex flex-col items-center justify-center gap-[7px] py-[17px] px-3 border-none cursor-pointer text-text-muted text-[12px] font-semibold text-center whitespace-nowrap transition-colors duration-100 outline-none relative hover:bg-surface-alt hover:text-text-primary focus-visible:ring-[2px] focus-visible:ring-inset focus-visible:ring-ring group">
            <div className="w-8 h-8 rounded-md border border-border bg-surface-alt flex items-center justify-center text-[10px] font-extrabold text-text-primary transition-colors duration-100 shrink-0 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-active">
              TAB
            </div>
            Tablets
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 origin-center transition-transform duration-200 rounded-t-sm group-hover:scale-x-100" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
