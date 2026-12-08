import { useState, useEffect } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategory } from '../data/clinicData';
import { ResilientImage } from './ResilientImage';

const GALLERY_FILTERS: GalleryCategory[] = [
  'Todas',
  'Resultados',
  'Especialista',
  'Clínica',
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('Todas');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'Todas'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="galeria"
      className="py-16 lg:py-24 border-b border-zinc-800/80 bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-mono text-zinc-500 tracking-wide mb-2">
              Galeria de Fotos
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Resultados reais, atuação clínica e ambiente privativo.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galeria"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#111114] border border-zinc-800 rounded-lg self-start md:self-auto"
          >
            {GALLERY_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#09090b]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-[#111114] border border-zinc-800 hover:border-zinc-600 rounded-2xl overflow-hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#141418]">
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className={`w-full h-full object-cover ${
                    item.objectPosition || 'object-top'
                  } transition-transform duration-300 group-hover:scale-[1.03]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/85 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#09090b]/80 border border-zinc-700 flex items-center justify-center text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs font-mono text-zinc-500">{item.spec}</p>
                <h3 className="font-display text-lg font-medium text-white mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mt-2 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#111114] border border-zinc-800 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#09090b]">
              <ResilientImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar imagem"
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#09090b]/85 border border-zinc-700 flex items-center justify-center text-white hover:border-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    aria-label="Foto anterior"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#09090b]/85 border border-zinc-700 flex items-center justify-center text-white hover:border-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label="Próxima foto"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#09090b]/85 border border-zinc-700 flex items-center justify-center text-white hover:border-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-800">
              <div>
                <p className="text-xs font-mono text-zinc-500">
                  {activePhoto.spec}
                </p>
                <h3 className="font-display text-xl font-semibold text-white mt-1">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-1">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 tabular-nums shrink-0">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
