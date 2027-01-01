import { MARQUEE_WORDS } from '@/lib/site';

export default function Marquee() {
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-gold-500/20 bg-gold-500/[0.04] py-5">
      <div className="flex w-max animate-marquee items-center gap-10">
        {row.map((word, i) => (
          <div key={`${word}-${i}`} className="flex items-center gap-10">
            <span className="whitespace-nowrap font-display text-xl font-medium tracking-wide text-cream-100 sm:text-2xl">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-500" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
    </div>
  );
}
