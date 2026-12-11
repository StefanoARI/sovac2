import { CheckCircle2, MessageCircle, ShieldCheck, XCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BRANDS,
  ONLINE_RISKS,
  SOVAC_ADVANTAGES,
  WHATSAPP_LIBRETTO_URL,
} from '../data/sovacData';
import { MotionReveal } from './MotionReveal';

export function ComparisonOemMarquee() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* 5. Comparison Section */}
      <section className="py-16 sm:py-20 bg-[#F2F5F8] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0071BC] uppercase mb-2">
                Confronto concreto · Perché venire in negozio
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0A2A44] tracking-tight [text-wrap:balance]">
                Perché scegliere l’autoricambi a Brembate invece di comprare al buio online
              </h2>
              <p className="text-slate-600 text-base mt-3 leading-relaxed">
                Un codice simile non garantisce la compatibilità: basta un cambio di telaio per
                fermare l’auto e perdere giorni in resi. Venire da SOVAC+ tra Bergamo, Milano e
                Monza significa trovare il pezzo verificato sul libretto, ritirarlo subito con
                parcheggio comodo e parlare con un ricambista reale.
              </p>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Online Risks Card */}
            <MotionReveal direction="left" distance={24}>
              <div className="h-full bg-white/75 rounded-[20px] border border-slate-200 p-7 sm:p-8 space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <p className="text-xs font-semibold tracking-wider text-[#86888B] uppercase">
                    Acquisto generico a distanza
                  </p>
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-700 mt-1">
                    Comprare al buio online
                  </h3>
                </div>
                <ul className="space-y-4">
                  {ONLINE_RISKS.map((risk) => (
                    <li key={risk} className="flex items-start gap-3 text-slate-600 text-[15px]">
                      <XCircle className="w-5 h-5 text-[#86888B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>

            {/* SOVAC+ Advantages Card */}
            <MotionReveal direction="right" distance={24} delay={0.08}>
              <div className="h-full bg-white rounded-[20px] border-2 border-[#0071BC]/30 p-7 sm:p-8 space-y-5 shadow-sm">
                <div className="border-b border-slate-200 pb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#0071BC] uppercase">
                      I vantaggi di venire in sede
                    </p>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#0A2A44] mt-1">
                      SOVAC+ s.r.l. al banco
                    </h3>
                  </div>
                  <ShieldCheck className="w-8 h-8 text-[#0071BC] shrink-0" aria-hidden="true" />
                </div>
                <ul className="space-y-4">
                  {SOVAC_ADVANTAGES.map((adv) => (
                    <li key={adv} className="flex items-start gap-3 text-[#0A2A44] text-[15px] font-medium">
                      <CheckCircle2
                        className="w-5 h-5 text-[#0071BC] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 6. Dark Section: Aftermarket come primo impianto */}
      <section className="py-16 sm:py-20 bg-[#0A2A44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <MotionReveal direction="left" className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7CC4F8] uppercase">
                Qualità costruttiva
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight [text-wrap:balance]">
                Aftermarket come primo impianto
              </h2>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                Circa il 90% dei ricambi che forniamo appartiene alla fascia aftermarket di
                qualità equivalente all’originale: componenti prodotti dagli stessi costruttori
                del primo impianto, con un posizionamento di prezzo più conveniente rispetto al
                ricambio marchiato casa auto.
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Ricorriamo ai ricambi originali esclusivamente nei casi eccezionali in cui non
                esista una corrispondenza aftermarket equivalente.
              </p>
            </MotionReveal>

            <MotionReveal direction="scale" delay={0.1} className="lg:col-span-5">
              <div className="bg-white/[0.06] border border-white/15 rounded-[20px] p-6 sm:p-8 space-y-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-heading font-extrabold text-4xl sm:text-5xl text-white tabular-nums">
                    90%
                  </span>
                  <span className="text-sm font-medium text-[#7CC4F8]">
                    Aftermarket equivalente al primo impianto (OEM)
                  </span>
                </div>

                {/* Animated precision gauge bar */}
                <div
                  className="h-2 w-full rounded-full bg-white/10 overflow-hidden"
                  aria-hidden="true"
                >
                  <motion.div
                    initial={prefersReducedMotion ? { scaleX: 0.9 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 0.9 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full bg-gradient-to-r from-[#0071BC] to-[#7CC4F8] origin-left rounded-full"
                  />
                </div>

                <div className="border-t border-white/15 pt-4 text-sm text-slate-300 leading-relaxed">
                  Stesse tolleranze, materiali e affidabilità costruttiva richiesti in fase di
                  assemblaggio del veicolo, verificati sul tuo numero di telaio.
                </div>
                <a
                  href={WHATSAPP_LIBRETTO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Verifica codice su WhatsApp</span>
                </a>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 7. Brand Marquee */}
      <section aria-label="Marchi trattati" className="py-10 sm:py-12 bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#86888B] uppercase">
            Principali marchi di primo impianto e aftermarket trattati
          </p>
        </div>

        <div className="marquee-wrapper relative overflow-hidden">
          <div className="animate-marquee items-center gap-6 sm:gap-10 px-4">
            {[...BRANDS, ...BRANDS].map((brand, idx) => (
              <div
                key={`${brand}-${idx}`}
                className="px-5 py-2.5 rounded-xl bg-[#F2F5F8] border border-slate-200/70 shrink-0"
              >
                <span className="font-heading font-bold text-sm sm:text-base tracking-wide text-[#0A2A44] whitespace-nowrap">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
