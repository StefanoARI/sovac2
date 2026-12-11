import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Lightbulb, Truck, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GALLERY_ITEMS, GalleryItem } from '../data/sovacData';
import { MotionReveal } from './MotionReveal';

function TechnicalPlateVisual({ type }: { type: 'ducato' | 'accessories' }) {
  if (type === 'ducato') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0A2A44] via-[#0E3656] to-[#0A2A44] p-6 flex flex-col justify-between text-white relative overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
          viewBox="0 0 400 300"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="grid-ducato" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" stroke="#7CC4F8" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid-ducato)" />
          <rect x="44" y="96" width="240" height="108" rx="14" stroke="#7CC4F8" strokeWidth="2" />
          <path d="M284 128H332L356 164V204H284V128Z" stroke="#7CC4F8" strokeWidth="2" />
          <circle cx="112" cy="208" r="24" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="312" cy="208" r="24" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
        <div className="relative flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wider text-[#7CC4F8] uppercase">
            Linea Commerciale
          </span>
          <Truck className="w-5 h-5 text-[#7CC4F8]" aria-hidden="true" />
        </div>
        <div className="relative space-y-1.5">
          <p className="font-heading font-bold text-lg sm:text-xl text-white">
            Fiat Ducato &amp; Furgoni Leggeri
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            Freni maggiorati · Frizioni · Sospensioni · Filtri lavoro intenso
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F2F5F8] via-white to-[#E6EDF4] p-6 flex flex-col justify-between text-[#0A2A44] relative overflow-hidden">
      <svg
        className="absolute right-0 bottom-0 w-56 h-56 opacity-20 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="110" cy="110" r="70" stroke="#0071BC" strokeWidth="2" />
        <circle cx="110" cy="110" r="44" stroke="#0A2A44" strokeWidth="1.5" strokeDasharray="6 6" />
        <path d="M40 160L165 55" stroke="#0071BC" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="relative flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wider text-[#0071BC] uppercase">
          Illuminazione &amp; Abitacolo
        </span>
        <Lightbulb className="w-5 h-5 text-[#0071BC]" aria-hidden="true" />
      </div>
      <div className="relative space-y-1.5">
        <p className="font-heading font-bold text-lg sm:text-xl text-[#0A2A44]">
          LED, Tergicristalli &amp; Accessori
        </p>
        <p className="text-xs text-slate-600 leading-relaxed">
          Lampade omologate · Spazzole attacco specifico · Coprivolanti · Teli copriauto
        </p>
      </div>
    </div>
  );
}

function GalleryCardVisual({ item }: { item: GalleryItem }) {
  const [imgError, setImgError] = useState(false);

  if (item.kind === 'schematic' && item.schematicType) {
    return <TechnicalPlateVisual type={item.schematicType} />;
  }

  if (imgError || !item.src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0A2A44] to-[#0071BC]/80 flex flex-col items-center justify-center p-6 text-center text-white">
        <span className="font-heading font-bold text-base">{item.category}</span>
        <span className="text-xs text-slate-200 mt-1">{item.alt}</span>
      </div>
    );
  }

  return (
    <img
      src={item.src}
      alt={item.alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="galleria" className="py-16 sm:py-20 bg-[#F2F5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0071BC] uppercase mb-2">
              Dentro SOVAC+
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0A2A44] tracking-tight [text-wrap:balance]">
              Galleria del magazzino e del banco ricambi
            </h2>
            <p className="text-slate-600 text-base mt-3 leading-relaxed">
              Scaffalature su due piani, preparazione al banco, consegne giornaliere alle officine
              e parcheggio dedicato per chi ritira di persona.
            </p>
          </div>
        </MotionReveal>

        {/* Responsive Masonry / Bento Grid (8 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[250px] sm:auto-rows-[260px]">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClasses =
              item.span === 'wide' ? 'sm:col-span-2' : 'col-span-1';

            return (
              <MotionReveal
                key={item.id}
                direction="scale"
                delay={idx * 0.04}
                className={spanClasses}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Apri immagine: ${item.caption}`}
                  className="group relative w-full h-full rounded-[18px] overflow-hidden border border-slate-200/90 bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071BC]"
                >
                  <GalleryCardVisual item={item} />

                  {/* Measured Contrast Scrim for caption */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-4 pt-12 flex items-end justify-between gap-3 ${
                      item.kind === 'schematic' && item.schematicType === 'accessories'
                        ? 'bg-gradient-to-t from-[#0A2A44]/90 via-[#0A2A44]/55 to-transparent text-white'
                        : 'bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wider text-[#7CC4F8] uppercase">
                        {item.category}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-white leading-snug line-clamp-2 mt-0.5">
                        {item.caption}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0 opacity-85 group-hover:opacity-100 group-hover:bg-[#0071BC] transition-colors">
                      <Expand className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            initial={prefersReducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0A2A44]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
          >
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl bg-white rounded-[20px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-white">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="text-[#0071BC] font-semibold">{activeItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {activeIndex + 1} / {GALLERY_ITEMS.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Chiudi galleria"
                  className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-[#0A2A44] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071BC]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#0A2A44] aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
                <GalleryCardVisual item={activeItem} />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Immagine precedente"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#0A2A44] shadow-lg flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071BC]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Immagine successiva"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#0A2A44] shadow-lg flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071BC]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-5 py-4 bg-white">
                <p className="text-sm sm:text-base font-medium text-[#0A2A44]">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
