"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 w-full h-16 border-b bg-background z-[100]">
        <div className="flex h-full w-full items-center justify-between px-4 sm:px-8">
          
          {/* Default Logo Implementation Container - Strict Image scaling */}
          <Link href="/" className="z-[100] relative h-8 w-24 md:w-28 block overflow-hidden" onClick={() => setIsMenuOpen(false)}>
             {mounted && theme === "dark" 
               ? <Image src="/images/Logo (1).png" alt="Moons Logo" fill className="object-contain object-left pointer-events-none" />
               : <Image src="/images/Logo (2).png" alt="Moons Logo" fill className="object-contain object-left pointer-events-none" />
             }
          </Link>
          
          {/* Desktop Links */}
          <nav className="hidden md:flex gap-8 items-center font-bold text-sm tracking-widest uppercase">
            <Link href="/category/all" className="hover:text-orange-600 transition-colors">All Products</Link>
            <Link href="/category/men" className="hover:text-orange-600 transition-colors">Men's Tshirts</Link>
            <Link href="/category/campus" className="hover:text-orange-600 transition-colors">Campus Collection</Link>
          </nav>
          
          {/* Icons Row */}
          <div className="flex items-center gap-3 sm:gap-4 z-[100]">
            
            {/* CSS-Only Theme Toggle to Bypass React Hydration Checks entirely */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              type="button"
              className="relative p-2 sm:p-3 bg-secondary text-foreground hover:bg-accent rounded-full transition-colors flex items-center justify-center cursor-pointer overflow-hidden border border-transparent dark:border-zinc-800 touch-manipulation"
              aria-label="Toggle Theme"
            >
              <Sun className="h-5 w-5 sm:w-6 sm:h-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 pointer-events-none" />
              <Moon className="absolute h-5 w-5 sm:w-6 sm:h-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 pointer-events-none" />
            </button>

            {/* Cart Button */}
            <Link href="/cart" className="p-2 sm:p-3 bg-secondary text-foreground hover:bg-accent rounded-full transition-colors flex items-center justify-center touch-manipulation">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 pointer-events-none" />
            </Link>
            
            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="md:hidden p-2 sm:p-3 bg-secondary text-foreground hover:bg-accent rounded-full transition-colors flex items-center justify-center touch-manipulation cursor-pointer"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {isMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6 pointer-events-none" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6 pointer-events-none" />}
            </button>
            
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay - Moved OUTSIDE the header to prevent iOS Safari clipping bounds */}
      {isMenuOpen && (
        <div className="md:hidden fixed top-16 left-0 w-full h-[calc(100vh-4rem)] bg-background flex flex-col items-start justify-start pt-12 px-8 space-y-8 z-[90] overflow-y-auto">
          <Link href="/category/all" onClick={() => setIsMenuOpen(false)} className="text-4xl font-black uppercase text-foreground w-full py-4 border-b border-border hover:text-orange-600 transition-colors">
            All Products
          </Link>
          <Link href="/category/men" onClick={() => setIsMenuOpen(false)} className="text-4xl font-black uppercase text-foreground w-full py-4 border-b border-border hover:text-orange-600 transition-colors">
            Men's Tshirts
          </Link>
          <Link href="/category/campus" onClick={() => setIsMenuOpen(false)} className="text-4xl font-black uppercase text-foreground w-full py-4 border-b border-border hover:text-orange-600 transition-colors">
            Campus Collection
          </Link>
        </div>
      )}
    </>
  );
}