import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { PLACEHOLDERS, SERVICES } from '@/lib/site';

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 flex items-center gap-4">
            <span className="hairline w-12" />
            <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-500">
              Services
            </p>
          </div>
          <h2 className="font-display text-4xl font-semibold leading-tight text-cream-100 sm:text-5xl">
            Sharpened <span className="gold-text italic">to Detail</span>
          </h2>
        </Reveal>

        <ul className="mt-12 border-t border-white/10">
          {SERVICES.map((service, i) => (
            <li key={service.name}>
              <Reveal delay={i * 60}>
                <div className="group flex items-center gap-5 border-b border-white/10 py-5 transition-colors duration-500 hover:border-gold-500/40 sm:gap-8 sm:py-6">
                  <span className="w-6 shrink-0 font-display text-sm text-gold-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-semibold text-cream-100 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:text-gold-300 sm:text-2xl">
                      {service.name}
                    </h3>
                    <p className="mt-1 text-sm font-light leading-relaxed text-cream-400">
                      {service.description}
                    </p>
                    <span className="placeholder-tag mt-3">{PLACEHOLDERS.price}</span>
                  </div>

                  <span className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-cream-300 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold-500/50 group-hover:text-gold-400">
                    <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
