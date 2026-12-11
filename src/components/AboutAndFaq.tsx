import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FAQ_ITEMS, TIMELINE_STEPS } from '../data/sovacData';
import { MotionReveal } from './MotionReveal';

export function AboutAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* 9. About Strip "Chi siamo" */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0071BC] uppercase mb-2">
                  Chi siamo
                </p>
                <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0A2A44] tracking-tight [text-wrap:balance]">
                  Una storia di autoricambi radicata sul territorio
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md leading-relaxed">
                SOVAC+ s.r.l. opera esclusivamente nella vendita di ricambi e accessori per auto e
                veicoli commerciali leggeri, senza officina di montaggio.
              </p>
            </div>
          </MotionReveal>

          {/* Animated horizontal timeline track on desktop */}
          <div className="hidden lg:block relative h-1 bg-slate-100 rounded-full mb-6 overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full bg-gradient-to-r from-[#0071BC] via-[#4BA8E8] to-[#0A2A44] origin-left rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIMELINE_STEPS.map((step, index) => (
              <MotionReveal key={step.period} delay={index * 0.08} direction="up">
                <div className="h-full bg-[#F2F5F8] rounded-[18px] border border-slate-200/80 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <span className="inline-block font-heading font-extrabold text-2xl text-[#0071BC] tabular-nums">
                      {step.period}
                    </span>
                    <h3 className="font-heading font-bold text-lg text-[#0A2A44]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/80 text-xs font-medium text-[#86888B] tabular-nums">
                    Tappa {index + 1} di {TIMELINE_STEPS.length}
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ Accordion */}
      <section id="faq" className="py-16 sm:py-20 bg-[#F2F5F8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0071BC] uppercase mb-2">
                Domande frequenti
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0A2A44] tracking-tight [text-wrap:balance]">
                Tutto quello che serve sapere prima di ordinare
              </h2>
            </div>
          </MotionReveal>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <MotionReveal key={item.question} delay={idx * 0.04} distance={14}>
                  <div className="bg-white rounded-[18px] border border-slate-200/90 overflow-hidden transition-colors">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0071BC]"
                    >
                      <span className="font-heading font-semibold text-base sm:text-lg text-[#0A2A44]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0071BC] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="px-6 pb-5 pt-1 text-slate-600 text-[15px] leading-relaxed border-t border-slate-100"
                        >
                          {item.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
