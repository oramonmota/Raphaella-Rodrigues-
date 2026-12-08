import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { CLINIC_INFO, REAL_PHOTOS, buildWhatsAppUrl } from '../data/clinicData';
import { ResilientImage } from './ResilientImage';

const HERO_METRICS = [
  {
    value: CLINIC_INFO.coren,
    label: 'Registro Profissional em Saúde',
  },
  {
    value: CLINIC_INFO.cities,
    label: 'Atendimento Presencial',
  },
  {
    value: '4.800+',
    label: 'Procedimentos Executados',
  },
  {
    value: CLINIC_INFO.phoneDisplay,
    label: 'Agendamento Direto WhatsApp',
  },
];

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative border-b border-zinc-800/80 bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        {/* 2-Column Split with balanced height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider text-zinc-400">
                <span>{CLINIC_INFO.specialty}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-zinc-300">{CLINIC_INFO.coren}</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.cities}</span>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-white leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                {CLINIC_INFO.tagline}.
              </h1>

              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                Sob direção da <strong className="text-white font-medium">Dra. Raphaella Rodrigues</strong> ({CLINIC_INFO.coren}), cada protocolo de harmonização facial, toxina botulínica e preenchimento labial é planejado com rigor anatômico para entregar elegância e autenticidade em <strong className="text-white font-medium">{CLINIC_INFO.cities}</strong>.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  'Olá! Vim pelo site da Dra. Raphaella Rodrigues e gostaria de agendar uma avaliação.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                <span>Agendar Avaliação no WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-zinc-300 border border-zinc-800 rounded-lg hover:border-zinc-600 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explorar Cardápio</span>
                <ArrowDownRight className="w-4 h-4 text-zinc-500" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Dominant Professional Portrait Focal Carrier */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-zinc-800 bg-[#111114] min-h-[380px] sm:min-h-[460px]">
            <ResilientImage
              src={REAL_PHOTOS.portraitHero}
              alt="Dra. Raphaella Rodrigues — Especialista em Saúde e Estética"
              fallbackTitle="Dra. Raphaella Rodrigues"
              className="w-full h-full lg:h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/25 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
              <p className="text-xs font-mono text-zinc-300">
                {CLINIC_INFO.coren} · {CLINIC_INFO.cities}
              </p>
              <p className="font-display text-lg font-semibold text-white mt-0.5">
                Dra. Raphaella Rodrigues
              </p>
              <p className="text-xs sm:text-sm text-zinc-300 mt-0.5">
                {CLINIC_INFO.specialty}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Strip */}
        <div className="mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 border border-zinc-800 rounded-xl bg-[#111114] divide-y lg:divide-y-0 lg:divide-x divide-zinc-800">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="p-5 sm:p-6">
              <p className="font-display text-xl sm:text-2xl font-semibold text-white tabular-nums tracking-tight">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
