import { useState, useEffect } from 'react';
import { ArrowUpRight, Plus, X, Check } from 'lucide-react';
import {
  SERVICES,
  ServiceCategory,
  ServiceItem,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Harmonização',
  'Botox',
  'Lábios',
  'Bioestimuladores',
];

export function ServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('Todos');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const filteredServices =
    selectedCategory === 'Todos'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeService]);

  return (
    <section
      id="servicos"
      className="py-16 lg:py-24 border-b border-zinc-800/80 bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-zinc-500 tracking-wide mb-2">
              Cardápio de Protocolos Clínicos
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Procedimentos desenhados para a arquitetura do seu rosto.
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filtrar protocolos por categoria"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#111114] border border-zinc-800 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? 'bg-white text-[#09090b]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isWide =
              selectedCategory === 'Todos' && service.featured === true;

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between bg-[#111114] border border-zinc-800 hover:border-zinc-600 rounded-2xl overflow-hidden transition-colors duration-150 ${
                  isWide ? 'lg:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                {service.image && (
                  <div
                    className={`relative overflow-hidden bg-[#141418] ${
                      isWide
                        ? 'md:col-span-5 min-h-[220px] md:min-h-full'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/70 via-transparent to-transparent pointer-events-none" />
                  </div>
                )}

                <div
                  className={`p-6 sm:p-7 flex flex-col justify-between flex-1 ${
                    isWide && service.image ? 'md:col-span-7' : ''
                  }`}
                >
                  <div>
                    {/* Zero-pill metadata row */}
                    <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono tabular-nums mb-3">
                      <span className="text-zinc-300">{service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.duration}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-white tracking-tight">
                      {service.title}
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                      {service.summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-zinc-800/80 grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="block text-zinc-500">Durabilidade</span>
                        <span className="text-zinc-200 font-medium tabular-nums mt-0.5 block">
                          {service.durability}
                        </span>
                      </div>
                      <div>
                        <span className="block text-zinc-500">Recuperação</span>
                        <span className="text-zinc-200 font-medium mt-0.5 block">
                          {service.recovery}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                    >
                      <Plus className="w-3.5 h-3.5 text-zinc-500" />
                      <span>Detalhes clínicos</span>
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Gostaria de saber mais e agendar uma avaliação para ${service.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Agendar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Protocol Detail Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-service-title"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full max-w-xl bg-[#111114] border border-zinc-700 rounded-2xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-zinc-500">
                  {activeService.code} · {activeService.category}
                </p>
                <h3
                  id="modal-service-title"
                  className="font-display text-2xl font-semibold text-white mt-1"
                >
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Fechar detalhes"
                className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed mt-4">
              {activeService.summary}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 py-4 border-y border-zinc-800 text-xs">
              <div>
                <span className="text-zinc-500 block">Sessão</span>
                <span className="text-white font-medium tabular-nums mt-1 block">
                  {activeService.duration}
                </span>
              </div>
              <div>
                <span className="text-zinc-500 block">Durabilidade</span>
                <span className="text-white font-medium tabular-nums mt-1 block">
                  {activeService.durability}
                </span>
              </div>
              <div>
                <span className="text-zinc-500 block">Pós-procedimento</span>
                <span className="text-white font-medium mt-1 block">
                  {activeService.recovery}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium text-zinc-400 mb-3">
                Principais indicações clínicas
              </p>
              <ul className="space-y-2">
                {activeService.indications.map((ind) => (
                  <li
                    key={ind}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs text-zinc-400 leading-relaxed bg-[#09090b] border border-zinc-800 rounded-xl p-4">
              {activeService.protocolNote}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="px-4 py-2.5 text-xs font-medium text-zinc-300 border border-zinc-800 rounded-lg hover:text-white hover:border-zinc-600 transition-colors"
              >
                Voltar ao Cardápio
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Olá! Vi os detalhes do protocolo "${activeService.title}" no site e quero agendar minha avaliação.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors"
              >
                <span>Agendar {activeService.title} no WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
