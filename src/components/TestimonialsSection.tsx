import { ArrowUpRight } from 'lucide-react';
import { TESTIMONIALS, buildWhatsAppUrl } from '../data/clinicData';

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="py-16 lg:py-24 border-b border-zinc-800/80 bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-zinc-500 tracking-wide mb-2">
              Depoimentos Verificados
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Experiências reais de quem escolheu precisão e naturalidade.
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Olá! Li os depoimentos das pacientes e gostaria de agendar minha avaliação.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white border border-zinc-700 hover:border-white px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Agendar minha avaliação</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-[#111114] border border-zinc-800 rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="text-xs font-mono text-zinc-500 mb-4">
                  <span>{item.procedure}</span>
                </div>

                <blockquote className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-800/80 space-y-3">
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div>
                    <span className="text-zinc-500">Objetivo inicial: </span>
                    <span className="text-zinc-300">{item.before}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Resultado: </span>
                    <span className="text-white font-medium">{item.outcome}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-800/60">
                  <p className="font-display text-sm font-semibold text-white">
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">{item.context}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
