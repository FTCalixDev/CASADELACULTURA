import React, { useEffect, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export interface GalleryArchiveItem {
  id: string;
  title: string;
  category: string;
  location: string;
  imageUrl: string;
  description: string;
  spanClass: string;
}

// ARCHIVO VISUAL DE LA CASA DE LA CULTURA DE SAN GREGORIO DE POLANCO
// Nota: Fotografías reales de la institución. Podés agregar más imágenes en /public/assets/aistudio/
const GALLERY_ARCHIVE: GalleryArchiveItem[] = [
  {
    id: 'gal-01',
    title: 'Fachada Principal y Patio Cultural',
    category: 'Arquitectura',
    location: 'San Gregorio de Polanco',
    imageUrl: '/assets/aistudio/image_137cb36a.png',
    description:
      'Edificio histórico de muros blancos y techos de tejas que alberga las salas de arte, biblioteca y el Taller de Informática.',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'gal-02',
    title: 'Biblioteca, Retratos y Máquina de Escribir',
    category: 'Archivo & Letras',
    location: 'Sala de Lectura',
    imageUrl: '/assets/aistudio/image_a46841e8.png',
    description:
      'Rincón patrimonial con máquina de escribir histórica, biblioteca comunitaria y retratos de personalidades locales.',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'gal-03',
    title: 'Salón del Piano Histórico',
    category: 'Música & Escultura',
    location: 'Sala Central',
    imageUrl: '/assets/aistudio/image_a1b5db4e.png',
    description:
      'Piano vertical antiguo de madera junto a una escultura en relieve iluminada por los ventanales de la casona.',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'gal-04',
    title: 'Poesía Mural de Odacy: "Ciudad mía San Gregorio"',
    category: 'Museo Abierto',
    location: 'Explanada Exterior',
    imageUrl: '/assets/aistudio/image_6f773876.png',
    description:
      'Cartel poético firmado por Odacy frente a los muros blancos de la institución, símbolo del espíritu ribereño.',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'gal-05',
    title: 'Jardines y Volumetría al Sol',
    category: 'Entorno Natural',
    location: 'Península Dorada',
    imageUrl: '/assets/aistudio/image_9bd6f66c.png',
    description:
      'Vista abierta del complejo arquitectónico y su parque verde para encuentros culturales al aire libre.',
    spanClass: 'md:col-span-6',
  },
  {
    id: 'gal-06',
    title: 'Portal Institucional y Bosque de Pinos',
    category: 'Patrimonio',
    location: 'Tacuarembó',
    imageUrl: '/assets/aistudio/image_b0ca6c98.png',
    description:
      'Frente oficial de la Casa de la Cultura rodeado por los pinos característicos del balneario.',
    spanClass: 'md:col-span-6',
  },
];

export function GaleriaPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ARCHIVE.length) % GALLERY_ARCHIVE.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ARCHIVE.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ARCHIVE[selectedIndex] : null;

  return (
    <div className="py-12 lg:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
      <div className="pb-10">
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#121211] dark:text-[#F4F4F0] tracking-tight">
          Galería Fotográfica
        </h1>
        <p className="mt-2 text-base text-[#52514C] dark:text-[#B8B8B0]">
          Tocá cualquier imagen para abrirla a pantalla completa.
        </p>
      </div>

      {/* Grilla Asimétrica Inmersiva (Las fotos son protagonistas al 100%) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
        {GALLERY_ARCHIVE.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            aria-label={`Ver en pantalla completa: ${item.title}`}
            className={`${item.spanClass} group relative rounded-3xl overflow-hidden aspect-[16/11] text-left shadow-md hover:shadow-2xl border border-black/5 dark:border-white/10 cursor-pointer block`}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-between p-5 sm:p-7">
              <div className="flex justify-end">
                <span className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#F59E0B] group-hover:text-black transition-colors">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                  {item.category} · {item.location}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-1">
                  {item.title}
                </h2>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox a Pantalla Completa */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada: ${activeItem.title}`}
          className="fixed inset-0 z-50 bg-[#0B0B0D]/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 lg:p-12 text-[#F4F4F0]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
              {activeItem.category} · {(selectedIndex ?? 0) + 1} de {GALLERY_ARCHIVE.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Cerrar vista a pantalla completa"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <span>Cerrar</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="my-auto py-4 flex flex-col items-center justify-center max-w-5xl mx-auto w-full text-center space-y-5">
            <img
              src={activeItem.imageUrl}
              alt={activeItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[62vh] w-auto object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-white">
                {activeItem.title}
              </h2>
              <p className="mt-2 text-sm text-white/75">
                {activeItem.description}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Fotografía anterior"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Fotografía siguiente"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
