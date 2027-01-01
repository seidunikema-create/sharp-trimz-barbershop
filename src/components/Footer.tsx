import { Scissors } from 'lucide-react';
import { NAV_LINKS } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-5 text-center sm:px-8">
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
          Barbershop · Kumasi, Ghana
        </p>
      </div>
    </footer>
  );
}
