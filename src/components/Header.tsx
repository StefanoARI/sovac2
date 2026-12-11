import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { NAV_ITEMS, WHATSAPP_LIBRETTO_URL } from '../data/sovacData';
import { SovacLogo } from './SovacLogo';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#hero"
          aria-label="SOVAC+ s.r.l. — Torna all'inizio"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071BC] rounded-lg"
        >
          <SovacLogo variant="light" />
        </a>

        {/* Zone 2: Clean single-line anchor navigation */}
        <nav
          aria-label="Navigazione principale"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#0A2A44]/80"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#0071BC] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0071BC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071BC] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary WhatsApp CTA + mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={WHATSAPP_LIBRETTO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1FA855]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Verifica su WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#0A2A44] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071BC]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1">
          <nav aria-label="Menu mobile" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-base font-medium text-[#0A2A44] hover:bg-[#F2F5F8] hover:text-[#0071BC] rounded-xl transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <a
              href={WHATSAPP_LIBRETTO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1FA855] hover:bg-[#199148] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Verifica ricambio su WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
