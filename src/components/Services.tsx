import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { PLACEHOLDERS, SERVICES } from '@/lib/site';

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-4">
                <span className="hairline w-12" />
                <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-500">
                  The Craft
                </p>
              </div>
              <h2 className="font-display text-4xl font-semibold leading-tight text-cream-100 sm:text-5xl">
                Services Sharpened <span className="gold-text italic">to Detail</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm font-light leading-relaxed text-cream-400">
              Unhurried attention from the first clipper pass to the final
              brush-off.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-white/10">
          {SERVICES.map((service, i) => (
            <Reveal key={service.name} delay={i * 60}>
              <div className="group relative flex items-center gap-6 border-b border-white/10 py-7 transition-all duration-500 hover:border-gold-500/40 sm:gap-10 sm:py-9">
                <span className="ghost-num pointer-events-none absolute right-2 -top-3 text-6xl font-bold transition-colors duration-500 group-hover:text-gold-500/10 sm:text-7xl">
                  0{i + 1}
                </span>

                <span className="font-display text-sm text-gold-500 sm:text-base">
                  0{i + 1}
                </span>

                <div className="relative z-10 flex-1">
                  <h3 className="font-display text-2xl font-semibold text-cream-100 transition-all duration-500 group-hover:translate-x-2 group-hover:text-gold-300 sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-cream-400 sm:text-base">
                    {service.description}
                  </p>
                  <div className="mt-4">
                    <span className="placeholder-tag">{PLACEHOLDERS.price}</span>
                  </div>
                </div>

                <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-cream-300 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold-500/50 group-hover:text-gold-400 sm:h-12 sm:w-12">
                  <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 text-sm font-light text-cream-400">
            Not sure what suits you?{' '}
            <a
              href="#visit"
              className="font-medium text-gold-400 underline-offset-4 transition-colors hover:text-gold-300 hover:underline"
            >
              Sit in the chair and talk it through.
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
