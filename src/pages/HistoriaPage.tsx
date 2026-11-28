import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MapPin } from 'lucide-react';
import { HISTORY_MILESTONES } from '../data/culturaData.ts';

export function HistoriaPage() {
  return (
    <div className="py-10 lg:py-16 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
      {/* Encabezado de Historia */}
      <div className="rounded-3xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 p-6 sm:p-10 lg:p-12 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#F59E0B]">
          Identidad y Memoria de San Gregorio de Polanco
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#121211] dark:text-[#F4F4F0] mt-2">
          Nuestra Historia
        </h1>
        <p className="mt-3 text-base sm:text-lg text-[#4A4944] dark:text-[#B8B8B0] max-w-3xl leading-relaxed">
          Conocé el recorrido de la Casa de la Cultura: desde sus primeros pasos como biblioteca y archivo del balneario hasta convertirse en el corazón del Primer Museo Abierto de Artes Visuales de América Latina.
        </p>
      </div>

      {/* Capítulos Históricos Ilustrados con Fotos Reales */}
      <div className="space-y-8">
        {HISTORY_MILESTONES.map((item, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <article
              key={item.year}
              className="rounded-3xl overflow-hidden bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              <div
                className={`lg:col-span-6 aspect-[16/10] w-full h-full overflow-hidden ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className={`lg:col-span-6 p-6 sm:p-10 lg:p-12 space-y-4 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#F59E0B]">
                  Etapa {idx + 1} · {item.year}
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#121211] dark:text-[#F4F4F0] leading-tight">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4A4944] dark:text-[#B8B8B0] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Galería Fotográfica del Patrimonio */}
      <section className="rounded-3xl bg-[#F3F1EB] dark:bg-[#121216] border border-[#E6E4DD] dark:border-white/10 p-6 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#F59E0B]">
            Postales de la Casa
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#121211] dark:text-[#F4F4F0] mt-1">
            Nuestras Salas y Entorno
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#18181E] border border-[#E6E4DD] dark:border-white/10">
            <img
              src="/assets/aistudio/image_b0ca6c98.png"
              alt="Frente oficial de la Casa de la Cultura"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-4">
              <p className="font-serif text-lg font-bold text-[#121211] dark:text-[#F4F4F0]">
                Frente Institucional y Pinos
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#18181E] border border-[#E6E4DD] dark:border-white/10">
            <img
              src="/assets/aistudio/image_a46841e8.png"
              alt="Biblioteca, retratos y máquina de escribir antigua"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-4">
              <p className="font-serif text-lg font-bold text-[#121211] dark:text-[#F4F4F0]">
                Rincón de Lectura y Archivo
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#18181E] border border-[#E6E4DD] dark:border-white/10">
            <img
              src="/assets/aistudio/image_a1b5db4e.png"
              alt="Salón del piano histórico"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-4">
              <p className="font-serif text-lg font-bold text-[#121211] dark:text-[#F4F4F0]">
                Salón del Piano y Escultura
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap items-center gap-3">
          <Link
            to="/actividades"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-[#9A3412] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0D]"
          >
            <BookOpen className="w-4 h-4" />
            <span>Ver Actividades Actuales</span>
          </Link>
          <Link
            to="/ubicacion"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-white dark:bg-[#1C1C22] text-[#121211] dark:text-[#F4F4F0] border border-[#DEDBD2] dark:border-white/15"
          >
            <MapPin className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B]" />
            <span>Visitar la Casa</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
