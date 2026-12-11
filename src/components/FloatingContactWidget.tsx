import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_LIBRETTO_URL } from '../data/sovacData';

export function FloatingContactWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2.5"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Contatta subito SOVAC+"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-[20px] border border-slate-200 shadow-2xl p-4 w-72 space-y-2.5 origin-bottom-right"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div>
                <p className="font-heading font-bold text-sm text-[#0A2A44]">
                  Parla con il banco ricambi
                </p>
                <p className="text-xs text-[#86888B]">Risposta diretta da un esperto</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Chiudi menu contatti rapidi"
                className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <a
              href={WHATSAPP_LIBRETTO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chatta su WhatsApp</span>
            </a>

            <a
              href={PHONE_HREF}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0A2A44] hover:bg-[#071f33] text-white font-semibold text-sm px-4 py-2.5 rounded-full transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chiama {PHONE_DISPLAY}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Chiudi contatti rapidi' : 'Chiama o chatta su WhatsApp'}
        className="inline-flex items-center gap-2.5 bg-[#0A2A44] hover:bg-[#0071BC] text-white font-semibold text-sm pl-4 pr-5 py-3 rounded-full shadow-xl border border-white/15 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0071BC]"
      >
        <span className="w-7 h-7 rounded-full bg-[#1FA855] flex items-center justify-center shrink-0">
          {isOpen ? (
            <X className="w-4 h-4 text-white" aria-hidden="true" />
          ) : (
            <MessageCircle className="w-4 h-4 text-white" aria-hidden="true" />
          )}
        </span>
        <span className="whitespace-nowrap">Chiama o WhatsApp</span>
      </motion.button>
    </div>
  );
}
