import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090b] pb-20 md:pb-10 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-zinc-800/80">
          <div>
            <p className="font-display text-lg font-semibold text-white">
              {CLINIC_INFO.name}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              {CLINIC_INFO.specialty} · {CLINIC_INFO.coren} · {CLINIC_INFO.cities} · WhatsApp {CLINIC_INFO.phoneDisplay}
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400"
          >
            <a href="#servicos" className="hover:text-white transition-colors">
              Serviços
            </a>
            <a href="#especialista" className="hover:text-white transition-colors">
              Especialista
            </a>
            <a href="#galeria" className="hover:text-white transition-colors">
              Galeria
            </a>
            <a href="#depoimentos" className="hover:text-white transition-colors">
              Depoimentos
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:underline"
            >
              WhatsApp
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-500">
          <p>
            © {year} {CLINIC_INFO.fullTitle}. Todos os direitos reservados.
          </p>
          <p>
            {CLINIC_INFO.tagline} · {CLINIC_INFO.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
