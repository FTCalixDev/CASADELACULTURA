import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Users,
  MapPin,
  UserCheck,
  CheckCircle2,
  Search,
} from 'lucide-react';
import {
  CULTURAL_ACTIVITIES,
  filterActivitiesByCategory,
  searchActivities,
} from '../data/culturaData.ts';

const CATEGORIES = [
  'Todas',
  'Informática',
  'Artes Visuales',
  'Música',
  'Danza y Letras',
] as const;

export function ActividadesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const byCategory = filterActivitiesByCategory(
    CULTURAL_ACTIVITIES,
    selectedCategory
  );
  const visibleActivities = searchActivities(byCategory, searchQuery);

  return (
    <div className="py-10 lg:py-16 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
      {/* Encabezado Claro */}
      <div className="rounded-3xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 p-6 sm:p-10 shadow-sm mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#F59E0B]">
          Cursos y Espacios Gratuitos
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#121211] dark:text-[#F4F4F0] mt-2">
          Actividades y Talleres
        </h1>
        <p className="mt-2 text-base text-[#52514C] dark:text-[#B8B8B0] max-w-2xl">
          Conocé toda la información de cada taller: qué se aprende, en qué días y horarios funciona y a quiénes está dirigido.
        </p>

        {/* Barra de Filtros y Buscador Fácil de Usar */}
        <div className="mt-6 pt-6 border-t border-[#F0EEE8] dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrar actividades"
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#9A3412] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0D] shadow-sm'
                      : 'bg-[#F4F2EC] dark:bg-white/5 text-[#4A4944] dark:text-[#B8B8B0] hover:text-[#121211] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#6B6A65] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar taller (ej. piano, web)..."
              aria-label="Buscar taller o actividad"
              className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#DEDBD2] dark:border-white/15 text-[#121211] dark:text-[#F4F4F0] focus:outline-none focus:border-[#9A3412]"
            />
          </div>
        </div>
      </div>

      {/* Lista Completa de Actividades con Toda su Información Visible */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {visibleActivities.map((act) => (
          <article
            key={act.id}
            className="rounded-3xl overflow-hidden bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              {/* Fotografía y Categoría */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={act.imageUrl}
                  alt={act.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                    {act.category}
                  </span>
                </div>
              </div>

              {/* Información Completa y Fácil de Leer */}
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#121211] dark:text-[#F4F4F0]">
                    {act.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#4A4944] dark:text-[#B8B8B0] leading-relaxed">
                    {act.shortDesc}
                  </p>
                </div>

                {/* ¿Qué vas a aprender / hacer? */}
                <div className="rounded-2xl bg-[#FAF9F6] dark:bg-[#101014] p-4 sm:p-5 space-y-2.5 border border-[#ECEAE3] dark:border-white/5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#F59E0B]">
                    ¿Qué incluye esta actividad?
                  </p>
                  <ul className="space-y-2 text-sm text-[#4A4944] dark:text-[#B8B8B0]">
                    {act.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Datos Prácticos (Días, Público, Salón, Docente) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2.5 text-[#4A4944] dark:text-[#B8B8B0]">
                    <Clock className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0" />
                    <span>
                      <strong className="text-[#121211] dark:text-[#F4F4F0]">Horario:</strong>{' '}
                      {act.schedule}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 text-[#4A4944] dark:text-[#B8B8B0]">
                    <Users className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0" />
                    <span>
                      <strong className="text-[#121211] dark:text-[#F4F4F0]">Edades:</strong>{' '}
                      {act.audience}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 text-[#4A4944] dark:text-[#B8B8B0]">
                    <MapPin className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0" />
                    <span>
                      <strong className="text-[#121211] dark:text-[#F4F4F0]">Lugar:</strong>{' '}
                      {act.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 text-[#4A4944] dark:text-[#B8B8B0]">
                    <UserCheck className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0" />
                    <span>
                      <strong className="text-[#121211] dark:text-[#F4F4F0]">A cargo:</strong>{' '}
                      {act.instructor}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Aviso de Inscripción Presencial Simple */}
            <div className="px-6 sm:px-8 py-4 bg-[#F4F2EC] dark:bg-white/5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-[#121211] dark:text-[#F4F4F0]">
                Actividad Gratuita · Inscripciones abiertas todo el año
              </span>
              <Link
                to="/ubicacion"
                className="text-xs font-bold text-[#9A3412] dark:text-[#F59E0B] hover:underline"
              >
                Ver dónde anotarse →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
