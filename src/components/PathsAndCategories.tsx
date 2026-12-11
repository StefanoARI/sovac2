import {
  BatteryCharging,
  Car,
  Check,
  Cog,
  Disc,
  Droplets,
  Filter,
  Lightbulb,
  MessageCircle,
  ParkingSquare,
  Sparkles,
  Truck,
  Wind,
  Wrench,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryItem,
  WHATSAPP_BASE_URL,
  WHATSAPP_LIBRETTO_URL,
  WHATSAPP_OFFICINA_URL,
} from '../data/sovacData';
import { MotionReveal } from './MotionReveal';

const COUNTER_IMAGE = '/src/assets/images/counter_handover_1796984975125.jpg';

function CategoryIcon({ name }: { name: CategoryItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#0071BC] shrink-0';
  switch (name) {
    case 'filter':
      return <Filter className={iconClass} aria-hidden="true" />;
    case 'disc':
      return <Disc className={iconClass} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={iconClass} aria-hidden="true" />;
    case 'droplet':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'cog':
      return <Cog className={iconClass} aria-hidden="true" />;
    case 'wind':
      return <Wind className={iconClass} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case 'wipe':
      return <Car className={iconClass} aria-hidden="true" />;
    case 'truck':
      return <Truck className={iconClass} aria-hidden="true" />;
    case 'sparkles':
    default:
      return <Sparkles className={iconClass} aria-hidden="true" />;
  }
}

export function PathsAndCategories() {
  return (
    <>
      {/* 3. Two Path Cards */}
      <section id="officine" className="py-16 sm:py-20 bg-[#F2F5F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0071BC] uppercase mb-2">
                Due percorsi dedicati
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0A2A44] tracking-tight [text-wrap:balance]">
                Un servizio pensato per chi lavora in officina e per chi guida ogni giorno
              </h2>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Larger Card: Per le officine */}
            <MotionReveal direction="left" className="lg:col-span-7 flex">
              <div className="bg-white rounded-[20px] border border-slate-200/90 overflow-hidden flex flex-col w-full">
                <div className="grid grid-cols-1 md:grid-cols-12 flex-1">
                  <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0071BC] uppercase">
                        <Wrench className="w-4 h-4" aria-hidden="true" />
                        <span>Partner B2B</span>
                      </div>

                      <h3 className="font-heading font-bold text-2xl sm:text-[28px] text-[#0A2A44] tracking-tight">
                        Per le officine
                      </h3>

                      <p className="text-slate-600 text-[15px] leading-relaxed">
                        Affianchiamo autoriparatori e meccanici con approvvigionamento rapido e
                        identificazione sicura su telaio per ridurre i tempi di fermo ponte, sia
                        su vetture che su furgoni Fiat Ducato e veicoli commerciali.
                      </p>

                      <ul className="space-y-2.5 pt-1">
                        {[
                          'Accesso a sconti particolari e listini riservati ai professionisti',
                          'Consegna in giornata con circa 3 giri al giorno sul territorio',
                          'Reperimento dei codici non a stock in 1 giorno lavorativo',
                          'Contatto diretto al banco con personale tecnico dedicato',
                        ].map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-[#0A2A44]">
                            <Check
                              className="w-4 h-4 text-[#0071BC] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={WHATSAPP_OFFICINA_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Richiedi listino su WhatsApp</span>
                      </a>
                      <a
                        href="#contatti"
                        className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0071BC] text-[#0A2A44] hover:text-[#0071BC] font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                      >
                        <span>Attiva profilo officina</span>
                      </a>
                    </div>
                  </div>

                  <div className="md:col-span-5 relative min-h-[220px] md:min-h-full bg-[#0A2A44]">
                    <img
                      src={COUNTER_IMAGE}
                      alt="Mani al banco durante la consegna di un ricambio imballato"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0A2A44]/55 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </MotionReveal>

            {/* Secondary Card: Per i privati */}
            <MotionReveal direction="right" delay={0.08} className="lg:col-span-5 flex">
              <div className="bg-white rounded-[20px] border border-slate-200/90 p-7 sm:p-9 flex flex-col justify-between space-y-6 w-full">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#86888B] uppercase">
                    <ParkingSquare className="w-4 h-4 text-[#0071BC]" aria-hidden="true" />
                    <span>Ritiro al banco a Brembate (BG)</span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl sm:text-[28px] text-[#0A2A44] tracking-tight">
                    Per i privati
                  </h3>

                  <p className="text-slate-600 text-[15px] leading-relaxed">
                    Passa direttamente a trovarci in negozio a Brembate (BG): vedi di persona
                    accessori, lampade, batterie e oli, confronti il ricambio al banco con il
                    nostro staff e riparti subito. Se preferisci, verifica prima la disponibilità su
                    WhatsApp.
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {[
                      'Consulenza dal vivo al banco: porti libretto o campione e trovi il pezzo giusto',
                      'Ritiro immediato in giornata senza attese di corrieri né resi sbagliati',
                      'Parcheggio privato da ~10 posti vicino alla sede e anche di fronte',
                      'Ampia scelta esposta di accessori, coprivolanti, teli auto, profumi e LED',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#0A2A44]">
                        <Check
                          className="w-4 h-4 text-[#0071BC] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="#dove-siamo"
                    className="inline-flex items-center justify-center gap-2 bg-[#0071BC] hover:bg-[#005d9b] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>Vieni a trovarci</span>
                  </a>
                  <a
                    href={WHATSAPP_LIBRETTO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Chiedi su WhatsApp</span>
                  </a>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 4. Ricambi & Accessori Categories Grid */}
      <section id="ricambi" className="py-16 sm:py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0071BC] uppercase mb-2">
                  Catalogo di magazzino
                </p>
                <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0A2A44] tracking-tight [text-wrap:balance]">
                  Ricambi &amp; Accessori
                </h2>
                <p className="text-slate-600 text-base mt-3 leading-relaxed">
                  Ampia disponibilità su due piani a Brembate (BG) per manutenzione ordinaria,
                  meccanica, Fiat Ducato e accessori auto. Passa al banco per scegliere e ritirare
                  subito oppure chiedi conferma su WhatsApp. Solo vendita, senza montaggio.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
                <a
                  href="#dove-siamo"
                  className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0071BC] text-[#0A2A44] hover:text-[#0071BC] font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Vieni in negozio</span>
                </a>
                <a
                  href={WHATSAPP_LIBRETTO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chiedi disponibilità su WhatsApp</span>
                </a>
              </div>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {CATEGORIES.map((category, index) => {
              const waHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                `Buongiorno SOVAC+, vorrei sapere se avete disponibile a banco la categoria "${category.title}".`
              )}`;
              return (
                <MotionReveal
                  key={category.id}
                  direction="up"
                  delay={index * 0.04}
                  distance={18}
                >
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group h-full flex flex-col justify-between bg-[#F2F5F8] hover:bg-white rounded-[18px] p-5 border border-slate-200/80 hover:border-[#0071BC]/50 transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071BC]"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center group-hover:border-[#0071BC]/40 transition-colors">
                        <CategoryIcon name={category.iconName} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-base text-[#0A2A44] group-hover:text-[#0071BC] transition-colors">
                          {category.title}
                        </h3>
                        <p className="text-xs font-medium text-[#0071BC] mt-1">
                          {category.subtitle}
                        </p>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{category.details}</p>

                      <p className="text-[11px] font-semibold text-[#0A2A44]/80 leading-snug pt-1">
                        <span className="text-[#86888B] font-medium">Marchi: </span>
                        {category.brands.join(' · ')}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-[#0A2A44] group-hover:text-[#0071BC] transition-colors">
                      <span>Al banco o su WhatsApp</span>
                      <MessageCircle className="w-3.5 h-3.5 text-[#1FA855] shrink-0" aria-hidden="true" />
                    </div>
                  </a>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
