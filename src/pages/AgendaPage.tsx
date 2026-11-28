import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowUpRight } from 'lucide-react';
import type { SeedEvent } from '../../prisma/seed.ts';
import { filterEventsByMode } from '../lib/validation.ts';

export function AgendaPage() {
  const [events, setEvents] = useState<SeedEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<'proximos' | 'destacados'>('proximos');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch('/api/events')
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.events)) {
          setEvents(data.events);
        }
      })
      .catch((err) => console.error('Error al cargar agenda:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleEvents = filterEventsByMode(events, mode);

  return (
    <div className="py-12 lg:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
      {/* Encabezado con Selector Segmentado */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10">
        <div>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#121211] dark:text-[#F4F4F0] tracking-tight">
            Agenda Cultural
          </h1>
          <p className="mt-2 text-base text-[#52514C] dark:text-[#B8B8B0]">
            Muestras, conciertos y actividades abiertas en San Gregorio de Polanco.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar eventos"
          className="inline-flex p-1.5 rounded-full bg-white dark:bg-[#18181E] border border-[#E2DFD7] dark:border-white/10 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'proximos'}
            onClick={() => setMode('proximos')}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === 'proximos'
                ? 'bg-[#121211] text-white dark:bg-[#F4F4F0] dark:text-[#0B0B0D] shadow-xs'
                : 'text-[#6B6A65] dark:text-[#A1A19A]'
            }`}
          >
            Todos ({events.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'destacados'}
            onClick={() => setMode('destacados')}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === 'destacados'
                ? 'bg-[#9A3412] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0D] shadow-xs'
                : 'text-[#6B6A65] dark:text-[#A1A19A]'
            }`}
          >
            Destacados ({events.filter((e) => e.featured).length})
          </button>
        </div>
      </div>

      {/* Tarjetas de Eventos Estilo Museo */}
      {loading ? (
        <div className="space-y-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-56 rounded-3xl animate-pulse bg-white dark:bg-[#16161C]" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {visibleEvents.map((ev) => (
            <article
              key={ev.id}
              className="group rounded-3xl overflow-hidden border border-[#E6E4DD] dark:border-white/10 bg-white dark:bg-[#16161C] shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Fotografía */}
              <div className="lg:col-span-4 relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img
                  src={ev.imageUrl}
                  alt={ev.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Contenido y Fecha Grande */}
              <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-3 max-w-xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B6A65] dark:text-[#A1A19A]">
                    <span className="font-semibold text-[#9A3412] dark:text-[#F59E0B]">
                      {ev.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {ev.time}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {ev.location}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#121211] dark:text-[#F4F4F0] leading-tight">
                    {ev.title}
                  </h2>
                </div>

                {/* Bloque de Fecha Display + Acción */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 border-[#F0EEE8] dark:border-white/10 shrink-0">
                  <div className="sm:text-right">
                    <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#121211] dark:text-[#F4F4F0] tabular-nums">
                      {ev.date}
                    </p>
                  </div>

                  <Link
                    to="/contacto"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#F4F2EC] dark:bg-white/10 text-[#121211] dark:text-[#F4F4F0] hover:bg-[#9A3412] hover:text-white dark:hover:bg-[#F59E0B] dark:hover:text-[#0B0B0D] transition-colors"
                  >
                    <span>Reservar Visita</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
