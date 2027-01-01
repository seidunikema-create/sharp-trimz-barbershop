import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { PLACEHOLDERS } from '@/lib/site';

export default function Visit() {
  return (
    <section id="visit" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-[2.5rem] p-8 sm:p-14">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gold-500/[0.07] blur-3xl" />

            <div className="relative grid gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-5 flex items-center gap-4">
                  <span className="hairline w-12" />
                  <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-500">
                    Visit Us
                  </p>
                </div>
                <h2 className="font-display text-4xl font-semibold leading-tight text-cream-100 sm:text-5xl">
                  Book Your <span className="gold-text italic">Chair</span>
                </h2>
                <p className="mt-5 max-w-md text-base font-light leading-relaxed text-cream-400">
                  Walk in or reserve ahead. Call or message to secure your slot
                  — details below will be confirmed with the shop.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a href="#visit" className="btn-glass btn-shimmer">
                    <Phone className="h-4 w-4" strokeWidth={1.5} />
                    Call to Book
                  </a>
                  <span className="placeholder-tag">{PLACEHOLDERS.phone}</span>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#visit"
                    aria-label="Instagram — link to be confirmed"
                    className="glass flex h-11 w-11 items-center justify-center rounded-full text-cream-300 transition-all duration-300 hover:border-gold-500/50 hover:text-gold-400"
                  >
                    <Instagram className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </a>
                  <a
                    href="#visit"
                    aria-label="WhatsApp — link to be confirmed"
                    className="glass flex h-11 w-11 items-center justify-center rounded-full text-cream-300 transition-all duration-300 hover:border-gold-500/50 hover:text-gold-400"
                  >
                    <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </a>
                  <span className="placeholder-tag">Social links — confirm</span>
                </div>
              </div>

              <div className="glass rounded-3xl p-7 sm:p-9">
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-cream-400">Phone</p>
                      <p className="mt-1 text-sm text-cream-100">{PLACEHOLDERS.phone}</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-cream-400">Opening Hours</p>
                      {PLACEHOLDERS.hours.map((line) => (
                        <p key={line} className="mt-1 text-sm text-cream-100">{line}</p>
                      ))}
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-cream-400">Location</p>
                      <p className="mt-1 text-sm text-cream-100">Kumasi, Ghana</p>
                      <p className="mt-1 text-sm text-gold-400">{PLACEHOLDERS.address}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
