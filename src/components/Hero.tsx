import { ArrowDown } from 'lucide-react';
import WordReveal from '@/components/WordReveal';
import { HERO_IMAGE, HERO_SECONDARY_IMAGE } from '@/lib/site';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-16 hidden select-none font-display text-[26rem] font-bold leading-none ghost-num lg:block">
        ST
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-10 lg:pb-28">
        <div>
          <div
            className="mb-8 flex items-center gap-4 animate-fade-in"
            style={{ animationDelay: '0ms', animationDuration: '1.4s' }}
          >
            <span className="hairline w-14" />
            <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-500 sm:text-xs">
              Sharp Trimz · Kumasi, Ghana
            </p>
          </div>

          <h1 className="font-display text-[15vw] font-bold leading-[0.98] tracking-tight text-cream-100 sm:text-7xl lg:text-[5.6rem]">
            <span className="block">
              <WordReveal text="Your Style." delay={850} stagger={260} />
            </span>
            <span className="mt-1 block italic">
              <WordReveal
                text="Your Statement."
                delay={1450}
                stagger={260}
                className="gold-text"
              />
            </span>
          </h1>

          <p
            className="mt-8 max-w-md animate-fade-up text-base font-light leading-relaxed text-cream-400 sm:text-lg"
            style={{ animationDelay: '2500ms', animationDuration: '1.1s' }}
          >
            Precision cuts, clean fades and honest craft — a barbershop built
            around one belief: the way you wear your hair says everything.
          </p>

          <div
            className="mt-10 flex animate-fade-up flex-wrap items-center gap-4"
            style={{ animationDelay: '2750ms', animationDuration: '1.1s' }}
          >
            <a href="#visit" className="btn-glass btn-shimmer">
              Book an Appointment
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cream-200 transition-colors duration-300 hover:text-gold-400"
            >
              Explore Services
            </a>
          </div>

          <div
            className="mt-14 flex animate-fade-in items-center gap-5 lg:mt-20"
            style={{ animationDelay: '3100ms', animationDuration: '1.2s' }}
          >
            <a
              href="#services"
              aria-label="Scroll to services"
              className="glass flex h-12 w-12 animate-pulse-soft items-center justify-center rounded-full text-gold-400"
            >
              <ArrowDown className="h-5 w-5" strokeWidth={1.5} />
            </a>
            <span className="hairline w-16" />
            <p className="text-[11px] uppercase tracking-[0.25em] text-cream-500">
              The craft of the cut
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            className="animate-frame-in"
            style={{ animationDelay: '250ms' }}
          >
            <div className="arch relative overflow-hidden border border-white/10 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
              <img
                src={HERO_IMAGE}
                alt="Barber at work in the Sharp Trimz chair"
                decoding="async"
                className="aspect-[3/4] w-full animate-zoom-pan object-cover"
                style={{ animationDelay: '600ms' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
            </div>

            <div
              className="glass absolute -left-6 bottom-16 hidden w-36 overflow-hidden rounded-2xl shadow-2xl sm:block lg:-left-14"
              style={{ animation: 'fade-in 1.2s ease 1500ms both' }}
            >
              <img
                src={HERO_SECONDARY_IMAGE}
                alt="Finished cut, close detail"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
            </div>

            <div
              className="glass absolute -right-3 top-10 rounded-2xl px-5 py-4 lg:-right-8"
              style={{ animation: 'fade-in 1.2s ease 1750ms both' }}
            >
              <p className="font-display text-2xl font-semibold text-gold-400">
                01
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-cream-300">
                Your chair awaits
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
