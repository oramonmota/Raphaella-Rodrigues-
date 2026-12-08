import { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../data/clinicData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 border-b border-zinc-800/80 bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-zinc-500 tracking-wide mb-2">
              Dúvidas Frequentes
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Transparência clínica antes da sua avaliação.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mt-4">
              Esclareça os principais pontos sobre anestesia, durabilidade dos preenchedores, tempo de recuperação e planejamento facial.
            </p>

            <div className="mt-8 p-6 rounded-2xl bg-[#111114] border border-zinc-800">
              <p className="text-sm font-medium text-white">
                Ainda tem alguma dúvida específica sobre o seu caso?
              </p>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Converse diretamente com a equipe da clínica pelo WhatsApp e receba orientação imediata.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Tenho uma dúvida sobre os procedimentos e gostaria de orientação.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Tirar Dúvida no WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-zinc-800 border-y border-zinc-800">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-start justify-between gap-4 text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-mono text-zinc-500 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="font-display text-base sm:text-lg font-medium text-white">
                        {item.question}
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-md border border-zinc-800 flex items-center justify-center text-zinc-400 shrink-0 mt-0.5">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-white" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-3 pl-7 sm:pl-8 pr-8">
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
