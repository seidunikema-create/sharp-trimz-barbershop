import Reveal from '@/components/Reveal';
import { GALLERY_IMAGES } from '@/lib/site';

const STATEMENTS = ['Precision', 'Consistency', 'Craft'];

export default function Gallery() {
  return (
    <section id="gallery" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-4">
                <span className="hairline w-12" />
                <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-500">
                  The Work
                </p>
              </div>
              <h2 className="font-display text-4xl font-semibold leading-tight text-cream-100 sm:text-5xl">
                Sharp Lines, <span className="gold-text italic">Clean Finishes</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm font-light leading-relaxed text-cream-400">
              A look inside the chair — precision work, close detail, and
              finishes that hold their line.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {GALLERY_IMAGES.map((image, i) => (
            <Reveal key={image.src} delay={i * 100} className={i % 2 === 1 ? 'lg:mt-12' : ''}>
              <figure
                className={`group relative overflow-hidden border border-white/5 ${
                  i === 0 ? 'arch' : 'rounded-3xl'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-[11px] font-medium uppercase tracking-[0.2em] text-cream-200 opacity-0 transition-all duration-500 group-hover:opacity-100">
                  {image.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mx-auto mt-20 max-w-6xl px-5 sm:mt-24 sm:px-8">
        <div className="glass flex flex-col items-center justify-between gap-6 rounded-3xl px-8 py-8 sm:flex-row sm:px-12">
          {STATEMENTS.map((word) => (
            <div key={word} className="flex items-center gap-4 sm:gap-5">
              <span className="hidden h-1.5 w-1.5 rotate-45 bg-gold-500 sm:block" />
              <p className="font-display text-2xl font-medium italic tracking-wide text-cream-100 sm:text-3xl">
                {word}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
