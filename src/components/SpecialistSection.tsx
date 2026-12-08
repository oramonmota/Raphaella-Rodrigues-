import { ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO, REAL_PHOTOS, buildWhatsAppUrl } from '../data/clinicData';
import { ResilientImage } from './ResilientImage';

const PILLARS = [
  {
    index: '01.',
    title: 'Proporção Áurea & Mapeamento Facial',
    description:
      'Avaliação geométrica de terços faciais, projeção zigomática e contorno mandibular antes de definir volumes.',
  },
  {
    index: '02.',
    title: 'Técnica Atraumática com Microcânulas',
    description:
      'Redução significativa de hematomas e edema, permitindo retorno rápido à rotina social e profissional.',
  },
  {
    index: '03.',
    title: 'Rastreabilidade e Segurança Clínica',
    description:
      'Condução com rigor de saúde (COREN 683070) e insumos originais com registro Anvisa abertos diante do paciente.',
  },
];

export function SpecialistSection() {
  return (
    <section
      id="especialista"
      className="py-16 lg:py-24 border-b border-zinc-800/80 bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Portrait Column */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-zinc-800 bg-[#111114] min-h-[380px] sm:min-h-[480px]">
            <ResilientImage
              src={REAL_PHOTOS.portraitEditorial}
              alt="Perfil profissional da Dra. Raphaella Rodrigues"
              fallbackTitle="Dra. Raphaella Rodrigues"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/35 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7">
              <p className="text-xs font-mono text-zinc-300">
                {CLINIC_INFO.coren} · {CLINIC_INFO.cities}
              </p>
              <p className="font-display text-xl font-semibold text-white mt-1">
                Dra. Raphaella Rodrigues
              </p>
              <p className="text-sm text-zinc-300 mt-1">
                {CLINIC_INFO.specialty}
              </p>
            </div>
          </div>

          {/* Methodology & Claim-to-Proof Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-wide mb-2">
                Autoridade Clínica · {CLINIC_INFO.coren}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                {CLINIC_INFO.tagline}.
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed mt-5">
                Especialista em saúde e estética com atuação dedicada em <strong className="text-white font-medium">{CLINIC_INFO.cities}</strong>, a <strong className="text-white font-medium">Dra. Raphaella Rodrigues</strong> conduz pessoalmente cada etapa do atendimento. O foco é respeitar o tempo de cada detalhe e escolha, preservando sua identidade facial com suavidade e precisão.
              </p>

              <div className="mt-8 divide-y divide-zinc-800 border-y border-zinc-800">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-2.5">
                      <span className="text-xs font-mono text-zinc-500 tabular-nums">
                        {pillar.index}
                      </span>
                      <h3 className="font-display text-base font-medium text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm text-zinc-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-zinc-400">
                <span className="text-white font-medium">Agenda aberta em {CLINIC_INFO.cities}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Acompanhamento pós-procedimento</span>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de agendar minha avaliação com a Dra. Raphaella Rodrigues.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Agendar com a Especialista</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
