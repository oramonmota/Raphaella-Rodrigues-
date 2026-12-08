import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/clinicData';

export function MobileWhatsAppBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-zinc-800 bg-[#09090b]/95 backdrop-blur-md px-4 py-2.5">
      <a
        href={buildWhatsAppUrl(
          'Olá! Gostaria de agendar uma avaliação na clínica Raphaella Rodrigues.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-11 flex items-center justify-center gap-2 text-xs font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors"
      >
        <MessageCircle className="w-4 h-4" strokeWidth={2} />
        <span>Agendar Avaliação no WhatsApp</span>
        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
      </a>
    </div>
  );
}
