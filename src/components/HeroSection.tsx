import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import type { EventConfig } from '../data/eventData';
import { MediaImage } from './MediaImage';

interface HeroSectionProps {
  hero: EventConfig['hero'];
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-[84svh] lg:min-h-[88svh] flex flex-col justify-end pt-32 sm:pt-36 pb-8 sm:pb-10 overflow-hidden bg-[#0B0B0D]"
    >
      {/* Full-bleed responsive background photograph */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#0B0B0D]">
        {/* Ambient blurred extension so left side carries the real scene tones on wide viewports */}
        <MediaImage
          src={hero.image}
          alt=""
          className="hidden md:block w-full h-full object-cover object-[center_45%] scale-110 blur-2xl opacity-50 brightness-75"
          priority
        />

        {/* Crisp focal photograph: full-bleed on mobile, proportionally framed right-center on desktop */}
        <div className="absolute inset-0 md:left-auto md:right-0 md:w-[68%] lg:w-[64%] xl:w-[60%]">
          <MediaImage
            src={hero.image}
            alt="Motoristas vestidos de Papá Noel reunidos frente al Movistar Arena en Madrid"
            className="w-full h-full object-cover object-[center_42%] md:object-[center_52%] md:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.45)_22%,black_48%,black_100%)]"
            priority
          />
        </div>

        {/* Synchronized responsive gradients that scale proportionally with screen width */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/38 to-[#0B0B0D]/28"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/90 via-[#0B0B0D]/55 to-transparent md:bg-[linear-gradient(90deg,#0B0B0D_0%,rgba(11,11,13,0.92)_24%,rgba(11,11,13,0.62)_46%,rgba(11,11,13,0.18)_74%,rgba(11,11,13,0.06)_100%)]"
          aria-hidden="true"
        />
      </div>

      {/* Main Content anchored cleanly to the left side of the viewport across all screen sizes */}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="w-full md:max-w-[54%] lg:max-w-[48%] xl:max-w-[44%]">
          <p className="text-xs font-medium tracking-wider uppercase text-[#D4A24C] mb-3">
            {hero.kicker}
          </p>

          <h1 className="font-display font-extrabold tracking-tight leading-[0.92] text-[#F7F5F2] text-[clamp(2.4rem,5.2vw,4.75rem)] text-balance">
            <span className="block">{hero.titleLine1}</span>
            <span className="block">{hero.titleLine2}</span>
            <span className="block text-[#E12D39]">{hero.titleLine3}</span>
          </h1>

          <p className="mt-4 text-lg sm:text-xl font-semibold text-[#F7F5F2] max-w-2xl">
            {hero.subtitle}
          </p>

          <p className="mt-2 text-sm sm:text-base text-[#D4D4D8] leading-relaxed max-w-xl">
            {hero.mission}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#recorrido"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#C81E2B] hover:bg-[#E12D39] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>VER RECORRIDO 3D</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#que-es"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#F7F5F2] bg-[#141418]/85 hover:bg-[#1E1E24] border border-white/20 rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A24C]"
            >
              <span>EL PROYECTO</span>
            </a>
          </div>
        </div>

        {/* Bottom edition info strip aligned cleanly with the left-anchored layout */}
        <div className="mt-8 w-full grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#111115]/85 backdrop-blur-md p-4 sm:p-5 rounded-xl border border-white/10">
          <div className="flex items-start gap-3">
            <Calendar className="w-4 h-4 text-[#D4A24C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Fecha próxima edición
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#F7F5F2]">
                {hero.nextDate}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#D4A24C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Lugar
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#F7F5F2]">
                {hero.nextLocation}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Users className="w-4 h-4 text-[#D4A24C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Participación
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#F7F5F2]">
                {hero.nextParticipation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
