import Reveal from '@/components/Reveal';
import { GALLERY_IMAGES } from '@/lib/site';

export default function Gallery() {
  return (
    <section id="gallery" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex items-center gap-4">
            <span className="hairline w-12" />
            <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-500">
              The Work
            </p>
          </div>
          <h2 className="mb-12 font-display text-4xl font-semibold leading-tight text-cream-100 sm:text-5xl">
            Close Detail, <span className="gold-text italic">Clean Finish</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
          {GALLERY_IMAGES.map((image, i) => (
            <Reveal key={image.src} delay={i * 90} className={`${image.figureClass} overflow-hidden`}>
              <figure className="group relative h-full w-full overflow-hidden border border-white/5">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-60" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
