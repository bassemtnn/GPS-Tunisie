import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { COPY, type Lang } from '../data/catalog';

interface NavbarProps {
  lang: Lang;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ lang, cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#products', label: COPY.nav.products[lang] },
    { href: '#demo', label: COPY.nav.demo[lang] },
    { href: '#comparison', label: COPY.nav.comparison[lang] },
    { href: '#faq', label: COPY.nav.faq[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080A0F]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display-latin text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors"
        >
          Track<span className="text-amber-500">TN</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Navigation principale'}
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-slate-300 hover:text-white transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:bg-amber-500 after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (with mobile menu button on narrow viewports) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-[#080A0F] hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{COPY.nav.cartBtn[lang]}</span>
            {cartCount > 0 && (
              <span className="font-mono tabular-nums font-bold">({cartCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen
                ? lang === 'ar'
                  ? 'إغلاق القائمة'
                  : 'Fermer le menu'
                : lang === 'ar'
                  ? 'فتح القائمة'
                  : 'Ouvrir le menu'
            }
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/[0.1] text-slate-200 hover:bg-white/[0.05] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Menu mobile'}
          className="md:hidden border-t border-white/[0.08] bg-[#0B0E14] px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-md text-sm font-medium text-slate-200 hover:bg-white/[0.05] hover:text-amber-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
