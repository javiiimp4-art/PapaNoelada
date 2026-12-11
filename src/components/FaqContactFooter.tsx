import { useState } from 'react';
import { Minus, Plus, Settings2 } from 'lucide-react';
import type { EventConfig } from '../data/eventData';

interface FaqContactFooterProps {
  faqs: EventConfig['faqs'];
  onOpenDataEditor: () => void;
}

export function FaqContactFooter({
  faqs,
  onOpenDataEditor,
}: FaqContactFooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string>('');

  return (
    <>
      {/* PREGUNTAS FRECUENTES */}
      <section
        id="faq"
        className="py-12 sm:py-16 bg-[#0B0B0D] border-t border-white/10"
      >
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
              Preguntas frecuentes
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F5F2]">
              Dudas habituales antes de rodar
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = faq.id === openFaqId;
              return (
                <div
                  key={faq.id}
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? 'bg-[#16161B] border-[#C81E2B]/60'
                      : 'bg-[#121216] border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] rounded-xl"
                  >
                    <span className="font-display text-lg sm:text-xl font-bold tracking-wide text-[#F7F5F2]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#C81E2B] text-white'
                          : 'bg-[#1C1C22] text-[#D4A24C]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-answer-${faq.id}`}
                      className="px-5 pb-5 pt-0.5 text-sm sm:text-base text-[#D4D4D8] leading-relaxed border-t border-white/10"
                    >
                      <p className="pt-3.5">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER EDITORIAL */}
      <footer className="py-8 bg-[#08080A] border-t border-white/10">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-extrabold tracking-tight text-[#F7F5F2]">
              PAPA NOELADA MOTERA SOLIDARIA
            </p>
            <p className="mt-1 text-xs text-[#71717A]">
              Motor · Navidad · Solidaridad · A.P.M. Family Riders · Madrid
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#A1A1AA]">
            <a href="#que-es" className="hover:text-white transition-colors">
              Proyecto
            </a>
            <a href="#recorrido" className="hover:text-white transition-colors">
              Recorrido 3D
            </a>
            <a href="#patrocinadores" className="hover:text-white transition-colors">
              Patrocinadores
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <button
              type="button"
              onClick={onOpenDataEditor}
              className="inline-flex items-center gap-1.5 text-[#D4A24C] hover:text-white transition-colors"
            >
              <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Editar datos de plantilla</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
