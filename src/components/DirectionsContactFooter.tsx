import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  ParkingSquare,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  NAV_ITEMS,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_LIBRETTO_URL,
} from '../data/sovacData';
import { MotionReveal } from './MotionReveal';
import { SovacLogo } from './SovacLogo';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  requestType: 'Privato' | 'Officina' | '';
  subject: string;
  message: string;
  privacyAccepted: boolean;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  fullName: '',
  phone: '',
  email: '',
  requestType: '',
  subject: '',
  message: '',
  privacyAccepted: false,
};

export function DirectionsContactFooter() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'cookie' | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Inserisci nome e cognome.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Inserisci un numero di telefono valido.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Inserisci un indirizzo email valido.';
    }
    if (!form.requestType) {
      nextErrors.requestType = 'Seleziona se sei un privato o un’officina.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Scrivi un messaggio con i dettagli della richiesta.';
    }
    if (!form.privacyAccepted) {
      nextErrors.privacyAccepted = 'È necessario accettare l’informativa sulla privacy.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      {/* 11. Come raggiungerci */}
      <section id="dove-siamo" className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0071BC] uppercase mb-2">
                Come raggiungerci
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0A2A44] tracking-tight [text-wrap:balance]">
                Passa a trovarci in sede: parcheggio comodo davanti al banco
              </h2>
              <p className="text-slate-600 text-base mt-3 leading-relaxed">
                Vieni direttamente in negozio senza appuntamento: parcheggi a pochi metri dal
                banco, scegli di persona ricambi e accessori o verifichi insieme a noi il codice dal
                libretto e riparti subito con il prodotto in mano.
              </p>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Info Column */}
            <MotionReveal className="lg:col-span-6 flex">
              <div className="bg-[#F2F5F8] rounded-[20px] border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between space-y-6 w-full">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#0071BC] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-heading font-bold text-sm text-[#0A2A44]">Indirizzo sede</p>
                      <p className="text-sm text-slate-700 mt-0.5">[Indirizzo da confermare]</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Navigation
                      className="w-5 h-5 text-[#0071BC] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-heading font-bold text-sm text-[#0A2A44]">Area servita</p>
                      <p className="text-sm text-slate-700 mt-0.5">
                        Brembate (BG), provincia di Milano e provincia di Monza e Brianza
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <ParkingSquare
                      className="w-5 h-5 text-[#0071BC] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-heading font-bold text-sm text-[#0A2A44]">Parcheggio</p>
                      <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">
                        Parcheggio privato vicino alla sede (circa 10 posti) e parcheggio anche di
                        fronte, comodo per chi ha fretta
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#0071BC] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-heading font-bold text-sm text-[#0A2A44]">
                        Orari di apertura
                      </p>
                      <p className="text-sm text-slate-700 mt-0.5">[Orari da confermare]</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://maps.google.com/?q=Brembate+BG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0071BC] hover:bg-[#005d9b] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Apri in Google Maps</span>
                  </a>
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-2 border border-slate-300 bg-white hover:border-[#0071BC] text-[#0A2A44] hover:text-[#0071BC] font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Chiamaci</span>
                  </a>
                </div>
              </div>
            </MotionReveal>

            {/* Embedded Map Placeholder Box */}
            <MotionReveal delay={0.08} className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[320px] rounded-[20px] border border-slate-200 bg-[#EBF1F6] overflow-hidden flex flex-col justify-between p-6 sm:p-8">
                {/* Clean architectural map grid illustration */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
                  viewBox="0 0 600 400"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" stroke="#CBD5E1" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="600" height="400" fill="url(#map-grid)" />
                  <path d="M0 240 L600 180" stroke="#FFFFFF" strokeWidth="14" />
                  <path d="M220 0 L290 400" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M80 90 L520 330" stroke="#CBD5E1" strokeWidth="6" />
                  <circle cx="255" cy="215" r="56" fill="#0071BC" fillOpacity="0.12" />
                </svg>

                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-[#0071BC] uppercase bg-white/90 px-3 py-1.5 rounded-lg border border-slate-200/80">
                    Mappa interattiva (segnaposto)
                  </span>
                </div>

                <div className="relative mx-auto my-auto text-center bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl px-6 py-5 shadow-sm max-w-sm">
                  <div className="w-10 h-10 rounded-full bg-[#0071BC] text-white flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="font-heading font-bold text-base text-[#0A2A44]">SOVAC+ s.r.l.</p>
                  <p className="text-sm text-slate-600 mt-1">[Indirizzo da confermare]</p>
                  <p className="text-xs text-[#86888B] mt-1">
                    Area Brembate (BG) · Milano · Monza
                  </p>
                </div>

                <div className="relative flex items-center justify-between text-xs text-slate-600 bg-white/90 px-3.5 py-2 rounded-lg border border-slate-200/80">
                  <span>Parcheggio privato ~10 posti + fronte sede</span>
                  <span className="font-semibold text-[#0071BC]">Link Maps provvisorio</span>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 12. Contattaci */}
      <section id="contatti" className="py-16 sm:py-20 bg-[#F2F5F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0071BC] uppercase mb-2">
                Contattaci
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0A2A44] tracking-tight [text-wrap:balance]">
                Richiedi disponibilità o informazioni per la tua officina
              </h2>
              <p className="text-slate-600 text-base mt-3 leading-relaxed">
                Per verificare un ricambio in modo immediato inviaci la foto del libretto su
                WhatsApp, oppure compila il modulo qui sotto per essere ricontattato.
              </p>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <MotionReveal className="lg:col-span-7">
              <div className="bg-white rounded-[20px] border border-slate-200/90 p-7 sm:p-9">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#0071BC]/10 text-[#0071BC] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-[#0A2A44]">
                      Richiesta inviata correttamente
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                      Grazie {form.fullName}: abbiamo registrato i dati della tua richiesta (
                      {form.requestType}). Se hai urgenza e hai già il libretto a portata di mano,
                      puoi scriverci subito su WhatsApp al {PHONE_DISPLAY}.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                      <a
                        href={WHATSAPP_LIBRETTO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Invia foto su WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(INITIAL_FORM);
                          setSubmitted(false);
                        }}
                        className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0071BC] text-[#0A2A44] font-semibold text-sm px-5 py-3 rounded-full transition-colors"
                      >
                        Invia un’altra richiesta
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-[#0A2A44] mb-1.5"
                        >
                          Nome e cognome*
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Es. Mario Rossi"
                          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#0A2A44] bg-[#F2F5F8]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071BC] ${
                            errors.fullName ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-[#0A2A44] mb-1.5"
                        >
                          Telefono*
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="Es. 333 123 4567"
                          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#0A2A44] bg-[#F2F5F8]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071BC] ${
                            errors.phone ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-[#0A2A44] mb-1.5"
                        >
                          Email*
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="nome@esempio.it"
                          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#0A2A44] bg-[#F2F5F8]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071BC] ${
                            errors.email ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="requestType"
                          className="block text-sm font-medium text-[#0A2A44] mb-1.5"
                        >
                          Tipo di richiesta*
                        </label>
                        <select
                          id="requestType"
                          required
                          value={form.requestType}
                          onChange={(e) =>
                            updateField(
                              'requestType',
                              e.target.value as FormState['requestType']
                            )
                          }
                          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#0A2A44] bg-[#F2F5F8]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071BC] ${
                            errors.requestType ? 'border-red-500' : 'border-slate-300'
                          }`}
                        >
                          <option value="">Seleziona...</option>
                          <option value="Privato">Privato</option>
                          <option value="Officina">Officina</option>
                        </select>
                        {errors.requestType && (
                          <p className="text-xs text-red-600 mt-1">{errors.requestType}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-[#0A2A44] mb-1.5"
                      >
                        Oggetto
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => updateField('subject', e.target.value)}
                        placeholder="Es. Richiesta fornitura officina / Disponibilità ricambio"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0A2A44] bg-[#F2F5F8]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071BC]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[#0A2A44] mb-1.5"
                      >
                        Messaggio*
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Indica modello veicolo, targa o telaio e il ricambio o le informazioni richieste..."
                        className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#0A2A44] bg-[#F2F5F8]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071BC] ${
                          errors.message ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.privacyAccepted}
                          onChange={(e) => updateField('privacyAccepted', e.target.checked)}
                          className="mt-1 w-4 h-4 rounded border-slate-300 text-[#0071BC] focus:ring-[#0071BC]"
                        />
                        <span className="text-xs sm:text-sm text-slate-600 leading-snug">
                          Accetto l’informativa sulla privacy e autorizzo il trattamento dei dati
                          inseriti per rispondere alla mia richiesta.*
                        </span>
                      </label>
                      {errors.privacyAccepted && (
                        <p className="text-xs text-red-600 mt-1">{errors.privacyAccepted}</p>
                      )}
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 bg-[#0071BC] hover:bg-[#005d9b] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0071BC]"
                      >
                        <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Invia richiesta</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </MotionReveal>

            {/* Contact Cards Column */}
            <MotionReveal delay={0.08} className="lg:col-span-5 space-y-4">
              {/* WhatsApp Card */}
              <div className="bg-white rounded-[20px] border border-slate-200/90 p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1FA855]/10 text-[#1FA855] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#86888B]">
                      Canale preferito
                    </p>
                    <h3 className="font-heading font-bold text-lg text-[#0A2A44] tabular-nums">
                      WhatsApp {PHONE_DISPLAY}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Scatta la foto al libretto di circolazione e inviala subito: verifichiamo
                  codice, disponibilità, prezzo e tempi di ritiro in giornata o consegna in officina.
                </p>
                <a
                  href={WHATSAPP_LIBRETTO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Verifica disponibilità su WhatsApp</span>
                </a>
              </div>

              {/* Phone Card */}
              <div className="bg-white rounded-[18px] border border-slate-200/90 p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F2F5F8] text-[#0071BC] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#86888B]">Telefono</p>
                    <a
                      href={PHONE_HREF}
                      className="font-heading font-bold text-base text-[#0A2A44] hover:text-[#0071BC] transition-colors tabular-nums"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
                <a
                  href={PHONE_HREF}
                  className="text-xs font-semibold text-[#0071BC] hover:underline whitespace-nowrap"
                >
                  Chiama ora
                </a>
              </div>

              {/* Email Card */}
              <div className="bg-white rounded-[18px] border border-slate-200/90 p-5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F2F5F8] text-[#0071BC] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#86888B]">Email</p>
                  <p className="font-heading font-semibold text-sm sm:text-base text-[#0A2A44] truncate">
                    info@[dominio da confermare]
                  </p>
                </div>
              </div>

              {/* Instagram Placeholder Card */}
              <div className="bg-white rounded-[18px] border border-slate-200/90 p-5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F2F5F8] text-[#0071BC] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#86888B]">Instagram</p>
                  <p className="font-heading font-semibold text-sm text-[#0A2A44] truncate">
                    [Profilo Instagram da confermare]
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-[#0A2A44] text-slate-300 pt-14 pb-24 md:pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-5 space-y-4">
              <SovacLogo variant="dark" />
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Autoricambi per auto e veicoli commerciali leggeri (incluso Fiat Ducato) e
                accessori auto per officine e privati. Vendita al banco e consegna officine, senza
                servizio di montaggio.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="font-heading font-bold text-sm text-white">Menu</p>
              <ul className="space-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-heading font-bold text-sm text-white">Contatti</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  Telefono / WhatsApp:{' '}
                  <a href={PHONE_HREF} className="text-white hover:underline tabular-nums">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>Email: info@[dominio da confermare]</li>
                <li>Sede: [Indirizzo da confermare] — Brembate (BG)</li>
                <li>P.IVA: [P.IVA da confermare]</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} SOVAC+ s.r.l. Tutti i diritti riservati.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('cookie')}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy / Cookie Informational Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Cookie Policy'}
          className="fixed inset-0 z-50 bg-[#0A2A44]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white rounded-[20px] max-w-lg w-full p-6 sm:p-7 space-y-4 shadow-2xl text-[#0A2A44]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-heading font-bold text-lg">
                {legalModal === 'privacy' ? 'Informativa sulla Privacy' : 'Informativa sui Cookie'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Chiudi informativa"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {legalModal === 'privacy'
                ? 'I dati inseriti nel modulo di contatto sono utilizzati esclusivamente da SOVAC+ s.r.l. ([Indirizzo da confermare], [P.IVA da confermare]) per rispondere alle richieste di disponibilità ricambi e contatti commerciali. Testo legale completo da integrare con i dati aziendali definitivi.'
                : 'Questo sito utilizza esclusivamente cookie tecnici essenziali al funzionamento della navigazione e non impiega cookie di profilazione di terze parti. Informativa completa da aggiornare con i riferimenti aziendali definitivi.'}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="bg-[#0071BC] hover:bg-[#005d9b] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
              >
                Chiudi
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
