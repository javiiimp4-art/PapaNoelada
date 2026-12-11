import { useState, useEffect } from 'react';
import { Heart, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#que-es', label: 'Proyecto' },
  { href: '#recorrido', label: 'Recorrido 3D' },
  { href: '#patrocinadores', label: 'Patrocinadores' },
  { href: '#faq', label: 'FAQ' },
];

const MARQUEE_ITEMS = Array.from({ length: 12 }, (_, idx) => idx);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0B0B0D]/92 backdrop-blur-md border-b border-white/10">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#F7F5F2] focus:text-[#0B0B0D] focus:text-sm focus:font-bold"
      >
        Saltar al contenido principal
      </a>
      {/* Dynamic red announcement ticker moving left to right */}
      <div
        aria-label="Aviso de disponibilidad: plazas agotadas"
        className="w-full h-8 bg-[#C81E2B] text-white border-b border-white/15 overflow-hidden flex items-center"
      >
        <div className="animate-marquee-ltr">
          <div className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((i) => (
              <span
                key={`track-a-${i}`}
                className="inline-flex items-center gap-4 px-4 font-display text-xs sm:text-sm font-extrabold tracking-[0.22em] uppercase whitespace-nowrap"
              >
                <span>PLAZAS AGOTADAS</span>
                <span aria-hidden="true" className="text-white/75">
                  ★
                </span>
              </span>
            ))}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {MARQUEE_ITEMS.map((i) => (
              <span
                key={`track-b-${i}`}
                className="inline-flex items-center gap-4 px-4 font-display text-xs sm:text-sm font-extrabold tracking-[0.22em] uppercase whitespace-nowrap"
              >
                <span>PLAZAS AGOTADAS</span>
                <span className="text-white/75">★</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 h-14 flex items-center justify-between gap-4 sm:gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-display text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight text-[#F7F5F2] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] rounded-sm"
        >
          PAPA NOELADA MOTERA
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-5 xl:gap-8 2xl:gap-10 text-sm font-medium text-[#D4D4D8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-white transition-colors duration-150 border-b border-transparent hover:border-[#C81E2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#recorrido"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#C81E2B] hover:bg-[#E12D39] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Participa</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-[#141418] text-[#F7F5F2] hover:bg-[#1E1E24] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Menú móvil"
          className="lg:hidden bg-[#111115]/98 backdrop-blur-md border-b border-white/15 shadow-2xl px-5 sm:px-8 py-4"
        >
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-medium text-[#E4E4E7] hover:bg-[#1C1C22] hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
