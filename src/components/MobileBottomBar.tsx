import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_HREF, WHATSAPP_LIBRETTO_URL } from '../data/sovacData';

export function MobileBottomBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-[0_-4px_20px_rgba(10,42,68,0.08)]"
      role="region"
      aria-label="Azioni rapide"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={WHATSAPP_LIBRETTO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#1FA855] active:bg-[#199148] text-white font-semibold text-sm h-10 px-4 rounded-full transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={PHONE_HREF}
          className="inline-flex items-center justify-center gap-2 bg-[#0A2A44] active:bg-[#071f33] text-white font-semibold text-sm h-10 px-4 rounded-full transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Chiama</span>
        </a>
      </div>
    </div>
  );
}
