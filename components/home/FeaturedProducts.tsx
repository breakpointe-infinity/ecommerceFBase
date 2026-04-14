"use client";

import { useState } from "react";
import Link from "next/link";

interface Product {
  id: string;
  brand: string;
  category: string;
  title: string;
  sku: string;
  price: number;
  stock: "in-stock" | "low-stock" | "out-of-stock";
  moq?: number;
  badge?: "featured" | "new" | "low-stock";
  image: React.ReactNode;
}

const products: Product[] = [
  {
    id: "1",
    brand: "iPhone 15 Pro",
    category: "Screen Assembly",
    title: "OLED Screen Assembly — Black",
    sku: "IP15P-SCR-OLED-BLK",
    price: 89.00,
    stock: "in-stock",
    moq: 5,
    badge: "featured",
    image: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" width="52" height="52" className="text-text-subtle opacity-17 dark:opacity-30">
        <rect x="12" y="4" width="24" height="40" rx="3" />
        <line x1="18" y1="8" x2="30" y2="8" strokeWidth="1.8" />
        <rect x="15" y="14" width="18" height="22" rx="1.5" className="fill-text-subtle/10" />
      </svg>
    )
  },
  {
    id: "2",
    brand: "Samsung S24",
    category: "Battery",
    title: "OEM Replacement Battery 4000mAh",
    sku: "SAM-S24-BAT-OEM",
    price: 22.00,
    stock: "in-stock",
    moq: 10,
    badge: "new",
    image: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" width="52" height="52" className="text-text-subtle opacity-17 dark:opacity-30">
        <rect x="10" y="18" width="28" height="14" rx="2.5" />
        <line x1="10" y1="25" x2="38" y2="25" strokeDasharray="2 2" />
        <line x1="22" y1="18" x2="22" y2="10" />
        <line x1="26" y1="18" x2="26" y2="10" />
        <line x1="24" y1="32" x2="24" y2="40" />
      </svg>
    )
  },
  {
    id: "3",
    brand: "Google Pixel 8 Pro",
    category: "Camera",
    title: "Rear Triple Camera Module Assembly",
    sku: "GPX8P-CAM-REAR-TRP",
    price: 67.00,
    stock: "low-stock",
    moq: 3,
    badge: "low-stock",
    image: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" width="52" height="52" className="text-text-subtle opacity-17 dark:opacity-30">
        <circle cx="24" cy="20" r="8" />
        <circle cx="24" cy="20" r="3.5" className="fill-text-subtle/10" />
        <line x1="24" y1="6" x2="24" y2="10" />
        <line x1="36" y1="20" x2="40" y2="20" />
        <path d="M16 34 Q24 30 32 34" />
      </svg>
    )
  },
  {
    id: "4",
    brand: "Universal",
    category: "Charging Port",
    title: "USB-C Charging Port Flex Cable",
    sku: "UNI-USBC-FLEX-01",
    price: 8.50,
    stock: "in-stock",
    moq: 20,
    image: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" width="52" height="52" className="text-text-subtle opacity-17 dark:opacity-30">
        <rect x="16" y="12" width="16" height="24" rx="1.5" />
        <line x1="24" y1="36" x2="24" y2="42" />
        <circle cx="24" cy="10" r="2" />
      </svg>
    )
  }
];

const denseProducts: Product[] = [
  {
    id: "5",
    brand: "iPhone 14",
    category: "Screen",
    title: "LCD Display Assembly",
    sku: "IP14-SCR-LCD-BLK",
    price: 44.00,
    stock: "in-stock",
    badge: "featured",
    image: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" width="40" height="40" className="text-text-subtle opacity-17 dark:opacity-30">
        <rect x="12" y="4" width="24" height="40" rx="3" />
        <rect x="15" y="14" width="18" height="22" rx="1.5" className="fill-text-subtle/10" />
      </svg>
    )
  },
  {
    id: "6",
    brand: "Motorola G84",
    category: "Battery",
    title: "Battery Replacement 5000mAh",
    sku: "MOT-G84-BAT-5K",
    price: 16.00,
    stock: "in-stock",
    moq: 10,
    image: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" width="40" height="40" className="text-text-subtle opacity-17 dark:opacity-30">
        <rect x="10" y="18" width="28" height="14" rx="2.5" />
        <line x1="24" y1="32" x2="24" y2="40" />
      </svg>
    )
  },
  {
    id: "7",
    brand: "Samsung S22",
    category: "Camera",
    title: "Front Camera + Sensor Flex",
    sku: "SAM-S22-FCAM-FLX",
    price: 28.00,
    stock: "out-of-stock",
    image: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" width="40" height="40" className="text-text-subtle opacity-17 dark:opacity-30">
        <circle cx="24" cy="22" r="9" />
        <circle cx="24" cy="22" r="3.5" />
      </svg>
    )
  },
  {
    id: "8",
    brand: "iPhone 13",
    category: "Housing",
    title: "Back Glass Housing — Midnight",
    sku: "IP13-HSG-BLK-REAR",
    price: 19.00,
    stock: "in-stock",
    image: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" width="40" height="40" className="text-text-subtle opacity-17 dark:opacity-30">
        <rect x="14" y="14" width="20" height="20" rx="2" />
        <path d="M20 24 l3 3 5-6" />
      </svg>
    )
  }
];

function QtyStepper({ initialValue = 1, min = 1, disabled = false }: { initialValue?: number, min?: number, disabled?: boolean }) {
  const [qty, setQty] = useState(initialValue);

  const handleStep = (dir: number) => {
    if (disabled) return;
    setQty(prev => Math.max(min, prev + dir));
  };

  return (
    <div className={`inline-flex items-stretch h-[30px] border border-border-strong rounded-sm overflow-hidden shrink-0 ${disabled ? 'opacity-30 pointer-events-none' : ''}`}>
      <button 
        onClick={() => handleStep(-1)} 
        disabled={disabled || qty <= min}
        className="w-[28px] shrink-0 bg-surface-alt border-none cursor-pointer text-text-muted text-[14px] font-medium leading-none flex items-center justify-center transition-colors duration-100 select-none hover:bg-border hover:text-text-primary active:bg-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        −
      </button>
      <input 
        type="number" 
        value={qty} 
        min={min}
        onChange={(e) => {
          const val = parseInt(e.target.value, 10);
          if (!isNaN(val) && val >= min) setQty(val);
        }}
        disabled={disabled}
        className="w-[36px] border-none border-l border-r border-border bg-surface text-center text-[12px] font-semibold text-text-primary outline-none transition-colors duration-100 focus:bg-accent-soft"
      />
      <button 
        onClick={() => handleStep(1)} 
        disabled={disabled}
        className="w-[28px] shrink-0 bg-surface-alt border-none cursor-pointer text-text-muted text-[14px] font-medium leading-none flex items-center justify-center transition-colors duration-100 select-none hover:bg-border hover:text-text-primary active:bg-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        +
      </button>
    </div>
  );
}

function ProductCard({ product, dense = false, index = 0 }: { product: Product, dense?: boolean, index?: number }) {
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (isAdding || added || product.stock === "out-of-stock") return;
    setIsAdding(true);
    setTimeout(() => {
      setIsAdding(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }, 400);
  };

  const isOos = product.stock === "out-of-stock";

  return (
    <article 
      className={`bg-surface border border-border rounded-lg overflow-hidden flex flex-col shadow-sm transition-all duration-200 relative opacity-0 animate-fade-up hover:shadow-md hover:border-border-strong hover:-translate-y-[2px] ${isOos ? 'grayscale-[0.45] opacity-80' : ''}`}
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
    >
      <div className={`bg-surface-alt flex items-center justify-center relative border-b border-border overflow-hidden ${dense ? 'aspect-[3/2]' : 'aspect-[4/3]'}`}>
        {product.badge && (
          <span className="absolute top-2.5 left-2.5">
            <span className={`inline-block text-[10px] font-bold tracking-[0.05em] uppercase h-[18px] px-1.5 leading-[18px] rounded-xs ${
              product.badge === 'featured' ? 'bg-accent text-white' : 
              product.badge === 'new' ? 'bg-anchor text-white' : 
              'bg-danger text-white'
            }`}>
              {product.badge === 'low-stock' ? 'Low Stock' : product.badge}
            </span>
          </span>
        )}
        {product.image}
      </div>
      
      <div className={`flex flex-col flex-1 ${dense ? 'p-[10px_11px_7px] gap-[5px]' : 'p-[13px_13px_9px] gap-1.5'}`}>
        <div className="text-[11px] font-medium text-text-subtle leading-none flex items-center">
          <span>{product.brand}</span>
          <span className="mx-1 text-border-strong">·</span>
          <span>{product.category}</span>
        </div>
        <div className={`font-semibold text-text-primary ${dense ? 'text-[12px] line-clamp-1' : 'text-[13px] leading-[1.38] line-clamp-2'}`}>
          {product.title}
        </div>
        <div className="text-[11px] font-medium text-text-subtle tracking-[0.04em] font-mono">
          SKU: {product.sku}
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {product.stock === "in-stock" && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.03em] uppercase h-[20px] px-[7px] rounded-full whitespace-nowrap shrink-0 bg-success-bg text-success before:content-[''] before:w-[5px] before:h-[5px] before:rounded-full before:bg-success before:shrink-0">
              In Stock
            </span>
          )}
          {product.stock === "low-stock" && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.03em] uppercase h-[20px] px-[7px] rounded-full whitespace-nowrap shrink-0 bg-warning-bg text-warning before:content-[''] before:w-[5px] before:h-[5px] before:rounded-full before:bg-accent before:shrink-0">
              Low Stock
            </span>
          )}
          {product.stock === "out-of-stock" && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.03em] uppercase h-[20px] px-[7px] rounded-full whitespace-nowrap shrink-0 bg-danger-bg text-danger before:content-[''] before:w-[5px] before:h-[5px] before:rounded-full before:bg-danger before:shrink-0">
              Out of Stock
            </span>
          )}
          {product.moq && (
            <span className="inline-flex items-center text-[11px] font-medium text-text-subtle bg-surface-alt border border-border rounded-full h-[20px] px-[7px] whitespace-nowrap shrink-0">
              MOQ: {product.moq}
            </span>
          )}
        </div>
        <div className="flex items-baseline gap-[3px] mt-[1px]">
          <span className={`font-bold tracking-[-0.025em] ${isOos ? 'text-text-subtle' : 'text-text-primary'} ${dense ? 'text-[15px]' : 'text-[18px]'}`}>
            ${product.price.toFixed(2)}
          </span>
          <span className="text-[11px] font-medium text-text-subtle">/ unit</span>
        </div>
      </div>
      
      <div className={`flex items-center mt-auto ${dense ? 'p-[7px_11px_11px] gap-1.5' : 'p-[9px_13px_13px] gap-[7px]'}`}>
        <QtyStepper initialValue={product.moq || 1} min={product.moq || 1} disabled={isOos} />
        
        <button 
          onClick={handleAdd}
          disabled={isOos || isAdding}
          className={`inline-flex items-center justify-center gap-1.5 font-semibold tracking-[0.01em] leading-none rounded-sm border cursor-pointer whitespace-nowrap select-none outline-none transition-all duration-100 w-full ${
            dense ? 'h-[30px] px-3 text-[12px]' : 'h-[30px] px-3 text-[12px]'
          } ${
            isOos 
              ? 'bg-surface text-text-primary border-border-strong opacity-40 cursor-not-allowed shadow-none' 
              : added
                ? 'bg-success text-white border-success shadow-xs'
                : 'bg-accent text-white border-accent shadow-xs hover:bg-accent-hover hover:border-accent-hover hover:shadow-sm active:bg-accent-active active:border-accent-active active:shadow-none active:translate-y-[1px] focus-visible:ring-[3px] focus-visible:ring-ring'
          }`}
          aria-disabled={isOos}
        >
          {isOos ? 'Unavailable' : added ? '✓ Added' : isAdding ? 'Adding...' : dense ? 'Add' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}

export function FeaturedProducts() {
  return (
    <section className="py-[68px] bg-bg" aria-labelledby="featured-title">
      <div className="max-w-[1200px] mx-auto px-7">
        <div className="flex items-end justify-between mb-[22px] gap-4">
          <div>
            <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-accent mb-1.5">Browse Parts</div>
            <h2 className="text-[21px] font-bold tracking-[-0.02em] text-text-primary leading-[1.2]" id="featured-title">Featured In-Stock Parts</h2>
          </div>
          <Link href="#" className="inline-flex items-center justify-center gap-1.5 text-[12px] font-semibold tracking-[0.01em] h-[30px] px-3 rounded-sm border border-border-strong bg-surface text-text-primary shadow-xs cursor-pointer whitespace-nowrap select-none outline-none transition-all duration-100 hover:bg-surface-alt hover:border-[#B2BFCE] active:bg-[#E2E8F0] focus-visible:ring-[3px] focus-visible:ring-ring">
            View Full Catalog →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-10 mb-3.5 pb-3 border-b border-border flex items-center justify-between gap-4">
          <span className="text-[11px] font-bold text-text-muted uppercase tracking-[0.06em]">Catalog View</span>
          <span className="text-[12px] text-text-subtle">Compact layout for high-density browsing</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {denseProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} dense index={i + 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
