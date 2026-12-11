import { useRef } from 'react';
import {
  ArrowDownRight,
  Camera,
  MessageCircle,
  PackageCheck,
  ParkingSquare,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PHONE_DISPLAY, PHONE_HREF, TRUST_STATS, WHATSAPP_LIBRETTO_URL } from '../data/sovacData';
import { MotionReveal } from './MotionReveal';
import { SportsCarVideoBackdrop } from './SportsCarVideoBackdrop';

const HERO_WAREHOUSE_IMAGE = '/src/assets/images/warehouse_two_floors_1796984975488.jpg';
const HERO_PARTS_IMAGE = '/src/assets/images/parts_filters_brakes_1796984973566.jpg';

const STEPS = [
  {
    num: '01',
    title: 'Porta o fotografa il libretto',
    desc: 'Vieni direttamente al banco con il libretto o il campione usato, oppure scatta una foto.',
    icon: Camera,
  },
  {
    num: '02',
    title: 'Confrontati con il ricambista',
    desc: `Passa in negozio a Brembate (BG) o scrivi su WhatsApp al ${PHONE_DISPLAY}: trovi il codice esatto.`,
    icon: MessageCircle,
  },
  {
    num: '03',
    title: 'Ritira subito il ricambio',
    desc: 'Prendi il pezzo in giornata al banco con parcheggio comodo o ricevilo in officina.',
    icon: PackageCheck,
  },
];

export function HeroAndStats() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const bgParallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <>
      <section
        ref={heroRef}
        id="hero"
        className="relative bg-[#0A2A44] text-white overflow-hidden"
      >
        {/* Dynamic Sports Car Video-Style Motion Backdrop */}
        <SportsCarVideoBackdrop parallaxY={bgParallaxY} parallaxScale={bgParallaxScale} />

        <motion.div
          style={prefersReducedMotion ? undefined : { y: contentParallaxY }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#7CC4F8]">
                SOVAC+ S.R.L. · AUTORICAMBI DALLE ORIGINI DEGLI ANNI &apos;70 A BREMBATE (BG)
              </p>

              <h1 className="font-heading font-extrabold text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                SOVAC+ s.r.l.: il tuo negozio di autoricambi, con il pezzo giusto al primo colpo.
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Un punto di riferimento per auto e veicoli commerciali leggeri con magazzino su due
                piani tra Bergamo, Milano e Monza. Vieni a trovarci al banco con parcheggio privato
                per ritiro in giornata e consulenza diretta, oppure verifica la disponibilità su
                WhatsApp dal libretto e approfitta delle consegne dedicate alle officine.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={WHATSAPP_LIBRETTO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-base px-6 py-3.5 rounded-full transition-colors duration-150 shadow-lg shadow-[#1FA855]/25 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2A44] focus-visible:ring-[#1FA855]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Verifica ricambio su WhatsApp</span>
                </a>

                <a
                  href="#dove-siamo"
                  className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 hover:bg-white/10 text-white font-semibold text-base px-5 py-3.5 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Vieni in negozio</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#officine"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7CC4F8] hover:text-white transition-colors whitespace-nowrap px-1 py-2"
                >
                  <span>Sei un&apos;officina?</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-slate-300">
                Al banco o su WhatsApp al{' '}
                <strong className="font-semibold text-white tabular-nums">{PHONE_DISPLAY}</strong>:
                controlliamo disponibilità e prezzo prima del tuo arrivo.
              </p>

              {/* Workshop Discount Highlight beneath "Sei un'officina?" */}
              <div className="bg-[#0A2A44]/75 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 max-w-xl">
                <div className="w-9 h-9 rounded-xl bg-[#0071BC]/30 border border-[#0071BC]/50 flex items-center justify-center shrink-0 mt-0.5">
                  <Wrench className="w-4 h-4 text-[#7CC4F8]" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="font-heading font-bold text-sm text-white">
                    Vantaggi per autofficine e autoriparatori
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Collabori con noi come officina? Puoi accedere a{' '}
                    <strong className="font-semibold text-white">
                      sconti particolari e listini dedicati
                    </strong>
                    , con circa 3 giri di consegna al giorno tra Brembate, Milano e Monza.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300 pt-1">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#7CC4F8]" aria-hidden="true" />
                  <span>
                    Chiama il banco: <strong className="font-semibold text-white">{PHONE_DISPLAY}</strong>
                  </span>
                </a>
                <span aria-hidden="true" className="text-slate-500 hidden sm:inline">·</span>
                <span>Solo vendita ricambi e accessori (no montaggio)</span>
              </div>
            </motion.div>

            {/* Right Elevated Visual Showcase + 3-Step Card */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="bg-[#0D3252]/88 backdrop-blur-md border border-white/15 rounded-[22px] overflow-hidden shadow-2xl">
                {/* Framed Warehouse Visual Header */}
                <div className="relative h-48 sm:h-56 overflow-hidden bg-[#071E32]">
                  <img
                    src={HERO_WAREHOUSE_IMAGE}
                    alt="Magazzino ricambi auto su due piani SOVAC+ s.r.l. con operatore visto di spalle"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0D3252] via-[#0D3252]/35 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Inset Detail Thumbnail */}
                  <div className="hidden sm:block absolute top-4 right-4 w-32 h-24 rounded-xl overflow-hidden border-2 border-white/80 shadow-lg bg-[#0A2A44]">
                    <img
                      src={HERO_PARTS_IMAGE}
                      alt="Dettaglio freni, filtri e distribuzione pronti a banco"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#7CC4F8] uppercase">
                        Magazzino su 2 piani · Ritiro in sede
                      </p>
                      <p className="font-heading font-bold text-lg text-white">
                        In negozio o su WhatsApp in 3 passi
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3 Steps */}
                <div className="p-6 sm:p-7 space-y-4">
                  <ol className="space-y-4">
                    {STEPS.map((step) => {
                      const Icon = step.icon;
                      return (
                        <li key={step.num} className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-[#0071BC]/25 border border-[#0071BC]/50 flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-5 h-5 text-[#7CC4F8]" aria-hidden="true" />
                          </div>
                          <div className="space-y-0.5">
                            <p className="font-heading font-semibold text-base text-white">
                              <span className="text-[#7CC4F8] mr-2 tabular-nums">{step.num}.</span>
                              {step.title}
                            </p>
                            <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  {/* Bottom Trust Strip inside Showcase */}
                  <div className="pt-4 mt-2 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-200">
                    <div className="flex items-center gap-2">
                      <ParkingSquare className="w-4 h-4 text-[#7CC4F8] shrink-0" aria-hidden="true" />
                      <span>Parcheggio privato ~10 posti + fronte sede</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#7CC4F8] shrink-0" aria-hidden="true" />
                      <span>90% Aftermarket qualità primo impianto</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. Trust Stats Bar */}
      <section aria-label="Dati principali SOVAC+" className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-6 lg:divide-x lg:divide-slate-200">
            {TRUST_STATS.map((stat, idx) => (
              <MotionReveal
                key={stat.value}
                delay={idx * 0.06}
                direction="up"
                distance={16}
                className={`${idx > 0 ? 'lg:pl-6' : ''} ${
                  idx === TRUST_STATS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <p className="font-heading font-bold text-2xl sm:text-[26px] text-[#0A2A44] tabular-nums tracking-tight">
                  {stat.value}
                </p>
                <p className="text-sm text-[#86888B] font-medium mt-1 leading-snug">
                  {stat.label}
                </p>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
