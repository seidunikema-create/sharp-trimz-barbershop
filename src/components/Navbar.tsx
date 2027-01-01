import { useEffect, useState } from 'react';
import { Menu, Scissors, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong py-3 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]' : 'bg-gradient-to-b from-ink-950/70 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="glass flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 group-hover:border-gold-500/50">
            <Scissors className="h-[18px] w-[18px] text-gold-500" strokeWidth={1.5} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-wide text-cream-100">
              Sharp Trimz
            </span>
            <span className="block text-[10px] uppercase tracking-widest2 text-gold-500">
              Barbershop
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs font-medium uppercase tracking-[0.22em] text-cream-200 transition-colors duration-300 hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
          <a href="#visit" className="btn-glass btn-shimmer !px-6 !py-3 !text-[11px]">
            Book a Chair
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="glass flex h-10 w-10 items-center justify-center rounded-full text-cream-100 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-all duration-500 md:hidden ${
          open ? 'max-h-72 opacity-100' : 'invisible max-h-0 opacity-0'
        }`}
      >
        <div className="glass-strong mx-5 mt-3 rounded-2xl p-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm uppercase tracking-[0.2em] text-cream-200 transition-colors hover:bg-white/5 hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            onClick={() => setOpen(false)}
            className="btn-glass btn-shimmer mt-2 w-full !text-[11px]"
          >
            Book a Chair
          </a>
        </div>
      </div>
    </header>
  );
}
