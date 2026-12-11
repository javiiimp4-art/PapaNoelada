import { useEffect, useState } from 'react';
import { Check, Download, RotateCcw, X } from 'lucide-react';
import type { EventConfig } from '../data/eventData';

interface DataEditorDrawerProps {
  open: boolean;
  data: EventConfig;
  onSave: (nextData: EventConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export function DataEditorDrawer({
  open,
  data,
  onSave,
  onReset,
  onClose,
}: DataEditorDrawerProps) {
  const [draft, setDraft] = useState<EventConfig>(data);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(data);
  }, [data, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleApply = () => {
    onSave(draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'papanoelada-eventData.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="data-editor-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
    >
      <div className="w-full max-w-xl bg-[#111115] border-l border-white/15 h-full flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
              Personalización rápida
            </p>
            <h2
              id="data-editor-title"
              className="font-display text-2xl font-bold text-[#F7F5F2]"
            >
              Editar datos de la edición
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor de datos"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#A1A1AA] hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
          <p className="text-xs text-[#A1A1AA] leading-relaxed">
            Sustituye aquí los campos marcados como editables para previsualizar en vivo la web con vuestros datos reales, o exporta el archivo JSON para actualizar <code className="text-[#D4A24C]">src/data/eventData.ts</code>.
          </p>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#D4D4D8] mb-1">
              Subtítulo portada
            </label>
            <input
              type="text"
              value={draft.hero.subtitle}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  hero: { ...p.hero, subtitle: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/15 text-[#F7F5F2]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#D4D4D8] mb-1">
                Fecha próxima edición
              </label>
              <input
                type="text"
                value={draft.nextEdition.date}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    hero: { ...p.hero, nextDate: e.target.value },
                    nextEdition: { ...p.nextEdition, date: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/15 text-[#F7F5F2]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#D4D4D8] mb-1">
                Fecha calendario (AAAA-MM-DD)
              </label>
              <input
                type="text"
                placeholder="2026-12-20"
                value={draft.nextEdition.isoDateForCalendar}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    nextEdition: {
                      ...p.nextEdition,
                      isoDateForCalendar: e.target.value,
                    },
                  }))
                }
                className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/15 text-[#F7F5F2]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#D4D4D8] mb-1">
              Punto de encuentro
            </label>
            <input
              type="text"
              value={draft.nextEdition.meetingPoint}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  hero: { ...p.hero, nextLocation: e.target.value },
                  nextEdition: { ...p.nextEdition, meetingPoint: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/15 text-[#F7F5F2]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#D4D4D8] mb-1">
              Entidad beneficiaria
            </label>
            <input
              type="text"
              value={draft.cause.beneficiaryName}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  cause: { ...p.cause, beneficiaryName: e.target.value },
                  nextEdition: { ...p.nextEdition, causeSummary: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/15 text-[#F7F5F2]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#D4D4D8] mb-1">
                Recaudado actual
              </label>
              <input
                type="text"
                value={draft.cause.transparency.raised}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    cause: {
                      ...p.cause,
                      transparency: {
                        ...p.cause.transparency,
                        raised: e.target.value,
                      },
                    },
                  }))
                }
                className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/15 text-[#F7F5F2]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#D4D4D8] mb-1">
                Objetivo campaña
              </label>
              <input
                type="text"
                value={draft.cause.transparency.goal}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    cause: {
                      ...p.cause,
                      transparency: {
                        ...p.cause.transparency,
                        goal: e.target.value,
                      },
                    },
                  }))
                }
                className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/15 text-[#F7F5F2]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#D4D4D8] mb-1">
              URL plataforma oficial de donaciones (https://...)
            </label>
            <input
              type="url"
              placeholder="https://..."
              value={draft.donation.platformUrl}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  donation: { ...p.donation, platformUrl: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/15 text-[#F7F5F2]"
            />
          </div>
        </div>

        <div className="p-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-white/15 text-xs font-semibold text-[#A1A1AA] hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar</span>
            </button>
            <button
              type="button"
              onClick={handleExportJSON}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-white/15 text-xs font-semibold text-[#E4E4E7] hover:text-white"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar JSON</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleApply}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C81E2B] hover:bg-[#E12D39] text-white text-xs font-bold uppercase"
          >
            {savedNotice ? (
              <>
                <Check className="w-4 h-4" />
                <span>Guardado</span>
              </>
            ) : (
              <span>Aplicar cambios</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
