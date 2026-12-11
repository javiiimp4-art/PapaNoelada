import { useState } from 'react';
import { CalendarPlus, Check, ExternalLink, Share2 } from 'lucide-react';
import type { EventConfig } from '../data/eventData';
import {
  generateICSFileContent,
  getRouteProgressPercent,
} from '../utils/eventHelpers';
import { MadridRouteMap3D } from './MadridRouteMap3D';
import { MediaImage } from './MediaImage';

interface EventAndRouteSectionProps {
  nextEdition: EventConfig['nextEdition'];
  routeStops: EventConfig['routeStops'];
}

export function EventAndRouteSection({
  nextEdition,
  routeStops,
}: EventAndRouteSectionProps) {
  const [selectedStopId, setSelectedStopId] = useState<string>(
    routeStops[0]?.id ?? ''
  );
  const [actionFeedback, setActionFeedback] = useState<string>('');

  const activeIndex = Math.max(
    0,
    routeStops.findIndex((s) => s.id === selectedStopId)
  );
  const activeStop = routeStops[activeIndex] ?? routeStops[0];
  const progressPercent = getRouteProgressPercent(
    routeStops,
    activeStop?.id ?? ''
  );

  const showTempFeedback = (msg: string) => {
    setActionFeedback(msg);
    window.setTimeout(() => setActionFeedback(''), 3200);
  };

  const handleDownloadICS = () => {
    const icsContent = generateICSFileContent(nextEdition);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'papa-noelada-motera.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showTempFeedback('Archivo de calendario (.ics) descargado.');
  };

  const handleShare = async () => {
    const shareText = `Papa Noelada Motera Solidaria — ${nextEdition.date} en ${nextEdition.meetingPoint}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Papa Noelada Motera Solidaria',
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText} · ${window.location.href}`);
      showTempFeedback('Enlace y datos copiados para compartir.');
    } catch {
      showTempFeedback('Comparte esta página copiando la dirección del navegador.');
    }
  };

  const handleOpenMaps = () => {
    if (nextEdition.mapsUrl && nextEdition.mapsUrl.startsWith('http')) {
      window.open(nextEdition.mapsUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="recorrido"
      className="py-12 sm:py-16 bg-[#111115] border-t border-white/10"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
              Recorrido oficial 3D · Madrid (~21 km)
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F5F2]">
              Mapa 3D real de Madrid y su ruta
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B4B4BC] max-w-2xl">
              Explora sobre el mapa real en 3D de Madrid cada avenida, glorieta y edificio oficial desde la salida en el Movistar Arena hasta la llegada al Mirador de Cuatro Vientos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleDownloadICS}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#C81E2B] hover:bg-[#E12D39] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <CalendarPlus className="w-4 h-4" aria-hidden="true" />
              <span>Calendario</span>
            </button>

            <button
              type="button"
              onClick={handleOpenMaps}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#16161B] hover:bg-[#1F1F26] border border-white/15 text-[#F7F5F2] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A24C]"
            >
              <ExternalLink className="w-4 h-4 text-[#D4A24C]" aria-hidden="true" />
              <span>Abrir en Maps</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#16161B] hover:bg-[#1F1F26] border border-white/15 text-[#F7F5F2] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A24C]"
            >
              <Share2 className="w-4 h-4 text-[#D4A24C]" aria-hidden="true" />
              <span>Compartir</span>
            </button>
          </div>
        </div>

        {actionFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="mb-5 flex items-center gap-2 px-4 py-3 rounded-lg bg-[#16161B] border border-[#D4A24C]/40 text-sm text-[#F7F5F2]"
          >
            <Check className="w-4 h-4 text-[#D4A24C] shrink-0" aria-hidden="true" />
            <span>{actionFeedback}</span>
          </div>
        )}

        {/* Interactive 3D Madrid City & Route Map */}
        <div className="mb-6">
          <MadridRouteMap3D
            routeStops={routeStops}
            selectedStopId={activeStop?.id ?? ''}
            onSelectStop={setSelectedStopId}
            progressPercent={progressPercent}
          />
        </div>

        {/* Route Stage Selector + Street-by-Street Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5" role="list" aria-label="Tramos de la ruta">
            {routeStops.map((stop, idx) => {
              const isActive = stop.id === activeStop?.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedStopId(stop.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] ${
                    isActive
                      ? 'bg-[#1D1316] border-[#C81E2B] text-white'
                      : 'bg-[#16161B] border-white/10 text-[#D4D4D8] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`font-mono-tabular text-xs font-semibold px-2 py-1 rounded ${
                        isActive
                          ? 'bg-[#C81E2B] text-white'
                          : 'bg-[#22222A] text-[#D4A24C]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                        {stop.stageLabel}
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#F7F5F2]">
                        {stop.name}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-xs text-[#D4A24C] whitespace-nowrap shrink-0">
                    {stop.approxTime}
                  </span>
                </button>
              );
            })}
          </div>

          {activeStop && (
            <div className="lg:col-span-7 bg-[#16161B] border border-white/10 rounded-xl overflow-hidden">
              <div className="h-[190px] sm:h-[210px] bg-[#1D1D24]">
                <MediaImage
                  src={activeStop.image}
                  alt={activeStop.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4A24C] font-medium">
                  <span>{activeStop.stageLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular text-[#A1A1AA]">
                    {activeStop.approxTime}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F7F5F2]">
                  {activeStop.name}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                  {activeStop.description}
                </p>

                {activeStop.streets && activeStop.streets.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C] mb-2">
                      Calles del tramo
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#E4E4E7]">
                      {activeStop.streets.map((street, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono-tabular text-[#E12D39] font-semibold" aria-hidden="true">
                            →
                          </span>
                          <span>{street}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
