"use client";

import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Search, User, ShoppingCart, Shield } from "lucide-react";
import Link from "next/link";

import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";

export function Header() {
  const { isAuthenticated, user } = useAuth();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border h-16 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center">
        <Link 
          href="/home" 
          className="flex items-center gap-2.5 shrink-0 mr-8 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-md"
          aria-label="iRepair Celltech — home"
        >
          <Logo className="h-8 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 flex-1" aria-label="Primary navigation">
          <Link href="/explore" className="text-xs font-bold text-text-primary px-3 py-2 rounded-md hover:bg-surface-alt transition-colors">
            Catalog
          </Link>
          <Link href="/about" className="text-xs font-bold text-text-muted px-3 py-2 rounded-md hover:bg-surface-alt hover:text-text-primary transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-xs font-bold text-text-muted px-3 py-2 rounded-md hover:bg-surface-alt hover:text-text-primary transition-colors">
            Contact
          </Link>
          <Link href="#" className="text-xs font-bold text-text-muted px-3 py-2 rounded-md hover:bg-surface-alt hover:text-text-primary transition-colors">
            Bulk Pricing
          </Link>
          {user?.role === 'admin' && (
            <Link href="/admin" className="text-xs font-bold text-accent px-3 py-2 rounded-md hover:bg-accent/10 transition-colors flex items-center gap-1">
              <Shield className="w-3 h-3" />
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3 ml-auto">
          {/* Tracking Widget */}
          <form 
            action="/tracking" 
            method="GET"
            className="hidden lg:flex items-center gap-2 border border-border rounded-md px-3 h-9 bg-surface-alt/50 w-[180px] transition-all duration-100 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20"
          >
            <input 
              type="text" 
              name="order"
              placeholder="Tracking #" 
              aria-label="Track Order" 
              className="border-none bg-transparent text-xs text-text-primary outline-none flex-1 min-w-0 placeholder:text-text-subtle uppercase"
            />
            <button type="submit" className="text-text-subtle hover:text-accent transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9l2 2 4-4"/><path d="M19 9l-2 2-4-4"/><path d="M2 15h20"/><path d="M22 15v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4"/></svg>
            </button>
          </form>

          {/* Search Bar */}
          <div className="hidden md:flex items-center gap-2 border border-border rounded-md px-3 h-9 bg-surface-alt/50 min-w-[200px] transition-all duration-100 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20" role="search">
            <Search className="w-4 h-4 text-text-subtle shrink-0" />
            <input 
              type="search" 
              placeholder="Search SKU or part…" 
              aria-label="Search parts" 
              className="border-none bg-transparent text-xs text-text-primary outline-none flex-1 min-w-0 placeholder:text-text-subtle"
            />
            <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border border-border bg-surface px-1.5 font-mono text-[10px] font-medium text-text-subtle opacity-100">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
          
          <ThemeToggle />

          <Link href={isAuthenticated ? "/account" : "/login"}>
            <button className="w-9 h-9 rounded-md border border-border bg-surface flex items-center justify-center cursor-pointer text-text-muted transition-all duration-100 hover:bg-surface-alt hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent outline-none" title="My Account" aria-label="My Account">
              <User className="w-4 h-4" />
            </button>
          </Link>
          
          <Link href="/cart">
            <button className="w-9 h-9 rounded-md border border-border bg-surface flex items-center justify-center cursor-pointer text-text-muted transition-all duration-100 relative hover:bg-surface-alt hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent outline-none" title="Cart" aria-label={`Cart, ${totalItems} items`}>
              <ShoppingCart className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none border-2 border-surface" aria-hidden="true">
                  {totalItems}
                </span>
              )}
            </button>
          </Link>
          
          {!isAuthenticated && (
            <Link href="/login" className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-md bg-accent text-white text-xs font-bold hover:bg-accent-hover transition-colors shadow-sm shadow-accent/20">
              Sign In
            </Link>
          )}
          {isAuthenticated && (
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-bold text-text-primary leading-none">{user?.name}</span>
              <span className="text-[8px] font-bold text-accent uppercase tracking-widest leading-none mt-1">{user?.role === 'admin' ? 'Admin' : 'Pro Account'}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
