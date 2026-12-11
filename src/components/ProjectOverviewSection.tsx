import { useEffect, useState } from 'react';
import {
  Bike,
  Calendar,
  ExternalLink,
  Gift,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { EventConfig } from '../data/eventData';
import { computeTransparencyProgress } from '../utils/eventHelpers';
import { MediaImage } from './MediaImage';

interface ProjectOverviewSectionProps {
  about: EventConfig['about'];
  steps30s: EventConfig['steps30s'];
  historyQuote: string;
  editions: EventConfig['editions'];
  cause: EventConfig['cause'];
}

type OverviewTab = 'historia' | 'causa' | 'pasos';

const INDICATOR_ICONS = [Bike, Gift, HeartHandshake];

export function ProjectOverviewSection({
  about,
  steps30s,
  historyQuote,
  editions,
  cause,
}: ProjectOverviewSectionProps) {
  const [activeTab, setActiveTab] = useState<OverviewTab>('historia');
  const [selectedEditionId, setSelectedEditionId] = useState<string>(
    editions[1]?.id ?? editions[0]?.id ?? ''
  );

  // Sync tab cleanly if user navigates via #segundo-ano or #causa anchors
  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#causa') setActiveTab('causa');
      else if (window.location.hash === '#segundo-ano') setActiveTab('historia');
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const activeEdition =
    editions.find((ed) => ed.id === selectedEditionId) ?? editions[0];
  const progressPercent = computeTransparencyProgress(
    cause.transparency.raised,
    cause.transparency.goal
  );

  return (
    <section
      id="que-es"
      className="py-12 sm:py-16 bg-[#0B0B0D] border-t border-white/10"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Part 1: Clear project introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 h-[260px] sm:h-[320px] rounded-xl overflow-hidden border border-white/10 bg-[#141418]">
            <MediaImage
              src={about.image}
              alt="Motoristas vestidos de Papá Noel compartiendo momentos previos a la ruta solidaria"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
                El proyecto
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F5F2] leading-[1.05]">
                {about.title}
              </h2>
              <p className="mt-3 text-base text-[#E4E4E7] leading-relaxed">
                {about.lead}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {about.indicators.map((item, idx) => {
                const Icon = INDICATOR_ICONS[idx % INDICATOR_ICONS.length];
                return (
                  <div key={item.title} className="space-y-1">
                    <div className="flex items-center gap-2 text-[#F7F5F2]">
                      <Icon className="w-4 h-4 text-[#C81E2B] shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-lg font-bold tracking-tight uppercase">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#B4B4BC] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Part 2: Unified Tabbed Explorer (reduces scrolling & information overload) */}
        <div id="segundo-ano" className="pt-2">
          <span id="causa" className="sr-only" />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
                Información esencial
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F5F2]">
                {historyQuote}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Detalles del proyecto solidario"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#141418] border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'historia'}
                onClick={() => setActiveTab('historia')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] ${
                  activeTab === 'historia'
                    ? 'bg-[#C81E2B] text-white'
                    : 'text-[#D4D4D8] hover:text-white hover:bg-[#1E1E24]'
                }`}
              >
                2º Año
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'causa'}
                onClick={() => setActiveTab('causa')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] ${
                  activeTab === 'causa'
                    ? 'bg-[#C81E2B] text-white'
                    : 'text-[#D4D4D8] hover:text-white hover:bg-[#1E1E24]'
                }`}
              >
                Causa solidaria
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'pasos'}
                onClick={() => setActiveTab('pasos')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] ${
                  activeTab === 'pasos'
                    ? 'bg-[#C81E2B] text-white'
                    : 'text-[#D4D4D8] hover:text-white hover:bg-[#1E1E24]'
                }`}
              >
                Cómo funciona
              </button>
            </div>
          </div>

          {activeTab === 'historia' && activeEdition && (
            <div role="tabpanel" className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {editions.map((ed) => {
                  const selected = ed.id === activeEdition.id;
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() => setSelectedEditionId(ed.id)}
                      className={`text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] ${
                        selected
                          ? 'bg-[#1D1316] border-[#C81E2B] text-white'
                          : 'bg-[#141418] border-white/10 text-[#D4D4D8] hover:border-white/25'
                      }`}
                    >
                      <p className="font-display text-xl font-bold">{ed.yearLabel}</p>
                      <p className="mt-0.5 text-sm text-[#A1A1AA]">{ed.date}</p>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#141418] border border-white/10 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                {activeEdition.image && (
                  <div className="lg:col-span-5 h-[220px] lg:h-auto bg-[#1B1B20]">
                    <MediaImage
                      src={activeEdition.image}
                      alt={activeEdition.imageAlt ?? activeEdition.editionTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div
                  className={`${
                    activeEdition.image ? 'lg:col-span-7' : 'lg:col-span-12'
                  } p-6 flex flex-col justify-between gap-5`}
                >
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F5F2]">
                      {activeEdition.editionTitle}
                    </h3>
                    <p className="mt-2.5 text-base text-[#D4D4D8] leading-relaxed">
                      {activeEdition.story}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-start gap-2">
                      <Calendar className="w-4 h-4 text-[#D4A24C] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#A1A1AA]">Fecha</p>
                        <p className="font-medium text-[#F7F5F2]">{activeEdition.date}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 text-[#D4A24C] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#A1A1AA]">Participación</p>
                        <p className="font-medium text-[#F7F5F2]">{activeEdition.participants}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Heart className="w-4 h-4 text-[#E12D39] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#A1A1AA]">Causa</p>
                        <p className="font-medium text-[#F7F5F2]">{activeEdition.cause}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'causa' && (
            <div role="tabpanel" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-[#141418] border border-white/10 rounded-xl p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
                    Entidad beneficiaria
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F7F5F2]">
                    {cause.beneficiaryName}
                  </h3>
                  <p className="mt-2 text-base text-[#D4D4D8] leading-relaxed">
                    {cause.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
                      Necesidad concreta
                    </p>
                    <p className="mt-1 text-sm text-[#D4D4D8] leading-relaxed">
                      {cause.concreteNeed}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
                      Objetivo de la campaña
                    </p>
                    <p className="mt-1 text-sm text-[#D4D4D8] leading-relaxed">
                      {cause.campaignGoal}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4">
                  {cause.officialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#F7F5F2] hover:text-[#E12D39] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#141418] border border-white/10 rounded-xl p-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#D4A24C]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-[#F7F5F2] uppercase">
                    Transparencia
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-lg bg-[#1A1A20] border border-white/5">
                    <p className="text-xs text-[#A1A1AA] uppercase">Recaudado</p>
                    <p className="mt-1 font-mono-tabular text-base font-semibold text-[#F7F5F2]">
                      {cause.transparency.raised}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#1A1A20] border border-white/5">
                    <p className="text-xs text-[#A1A1AA] uppercase">Objetivo</p>
                    <p className="mt-1 font-mono-tabular text-base font-semibold text-[#D4A24C]">
                      {cause.transparency.goal}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-1.5">
                    <span>Progreso de campaña</span>
                    <span className="font-mono-tabular">
                      {progressPercent !== null ? `${progressPercent}%` : '[Pendiente de cifras]'}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#22222A] overflow-hidden">
                    <div
                      className="h-full bg-[#C81E2B] transition-all duration-300"
                      style={{ width: `${progressPercent ?? 0}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pasos' && (
            <div role="tabpanel" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps30s.map((step) => (
                <article
                  key={step.number}
                  className="bg-[#141418] border border-white/10 rounded-xl p-5 space-y-2"
                >
                  <span className="font-mono-tabular text-xl font-bold text-[#E12D39]">
                    {step.number}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#F7F5F2] uppercase">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#B4B4BC] leading-relaxed">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
