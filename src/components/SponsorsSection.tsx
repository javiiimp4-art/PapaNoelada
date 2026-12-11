import type { EventConfig } from '../data/eventData';

interface SponsorsSectionProps {
  sponsors: EventConfig['sponsors'];
}

export function SponsorsSection({ sponsors }: SponsorsSectionProps) {
  return (
    <section
      id="patrocinadores"
      className="py-12 sm:py-16 bg-[#111115] border-t border-white/10"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A24C]">
            Colaboradores y patrocinadores
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F5F2]">
            Empresas, comercios y asociaciones
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.id}
              className="bg-[#16161B] border border-white/10 rounded-xl p-3.5 flex flex-col justify-between"
            >
              {sponsor.logo ? (
                <div className="bg-white rounded-lg p-2.5 h-24 flex items-center justify-center overflow-hidden">
                  <img
                    src={sponsor.logo}
                    alt={`Logotipo de ${sponsor.name}`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ) : (
                <div className="bg-[#1E1E26] rounded-lg h-24 flex items-center justify-center text-xs text-[#A1A1AA]">
                  {sponsor.note}
                </div>
              )}

              <div className="mt-3">
                <p className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F7F5F2] leading-tight">
                  {sponsor.name}
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA] truncate">
                  {sponsor.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
