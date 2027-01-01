import { Scissors } from 'lucide-react';
import { NAV_LINKS } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#top" className="flex items-center gap-3">
            <span className="glass flex h-10 w-10 items-center justify-center rounded-full">
              <Scissors className="h-[18px] w-[18px] text-gold-500" strokeWidth={1.5} />
            </span>
            <span className="font-display text-lg font-semibold text-cream-100">Sharp Trimz</span>
          </a>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-cream-400 transition-colors hover:text-gold-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs font-light tracking-wide text-cream-500">
            Sharp Trimz Barbershop · Kumasi, Ghana
          </p>

          <p className="max-w-md rounded-2xl border border-dashed border-gold-500/25 bg-gold-500/[0.04] px-5 py-3 text-[11px] font-light leading-relaxed text-gold-400/80">
            Note for the owner: phone number, prices, opening hours and social
            links on this page are placeholders, ready to be replaced with
            confirmed details.
          </p>
        </div>
      </div>
    </footer>
  );
}
