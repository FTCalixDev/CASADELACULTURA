import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Clock,
  MapPin,
  Monitor,
  Palette,
  Music,
  Users,
} from 'lucide-react';
import { CULTURAL_ACTIVITIES } from '../data/culturaData.ts';

export function HomePage() {
  const featuredActivities = CULTURAL_ACTIVITIES.slice(0, 3);

  return (
    <div className="w-full">
      {/* 1. PORTADA DE BIENVENIDA: CLARA, CÁLIDA Y FÁCIL DE ENTENDER */}
      <section className="pt-6 pb-14 lg:py-16 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="rounded-3xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Texto de Bienvenida */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#F59E0B]">
                <MapPin className="w-4 h-4" />
                <span>San Gregorio de Polanco · Tacuarembó</span>
              </div>

              <h1
                className="font-serif font-bold text-[#121211] dark:text-[#F4F4F0] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.85rem)' }}
              >
                Bienvenidos a la Casa de la Cultura
              </h1>

              <p className="text-base sm:text-lg text-[#4A4944] dark:text-[#B8B8B0] leading-relaxed">
                El punto de encuentro de nuestra comunidad: talleres gratuitos de informática, música, pintura, biblioteca abierta y exposiciones durante todo el año.
              </p>

              {/* Botones Principales Intuitivos */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to="/actividades"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl text-sm font-bold bg-[#9A3412] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0D] shadow-md hover:opacity-95 transition-all active:scale-98"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Ver Actividades y Horarios</span>
                </Link>

                <Link
                  to="/ubicacion"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl text-sm font-bold border border-[#DEDBD2] dark:border-white/15 bg-[#FAF9F6] dark:bg-[#1E1E26] text-[#121211] dark:text-[#F4F4F0] hover:border-[#9A3412] transition-all active:scale-98"
                >
                  <MapPin className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B]" />
                  <span>Cómo Llegar</span>
                </Link>
              </div>
            </div>

            {/* Imagen Principal de la Casa de la Cultura */}
            <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[380px]">
              <img
                src="/assets/aistudio/image_137cb36a.png"
                alt="Edificio de la Casa de la Cultura de San Gregorio de Polanco"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                <p className="text-white text-sm font-medium">
                  Nuestra sede frente a la explanada verde de San Gregorio de Polanco
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ¿QUÉ ES LA CASA DE LA CULTURA? (EXPLICADO PARA CUALQUIER PERSONA) */}
      <section className="py-12 lg:py-16 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#F59E0B]">
            Un Espacio de Todos
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#121211] dark:text-[#F4F4F0] mt-2">
            ¿Qué podés encontrar en la Casa?
          </h2>
          <p className="mt-3 text-base text-[#52514C] dark:text-[#B8B8B0]">
            Todas nuestras actividades son abiertas y pensadas para niños, jóvenes, adultos y adultos mayores.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center">
              <Monitor className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#121211] dark:text-[#F4F4F0]">
              Informática
            </h3>
            <p className="text-sm text-[#52514C] dark:text-[#B8B8B0] leading-relaxed">
              Clases de computación, internet, diseño web y uso de celulares para todas las edades.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center">
              <Palette className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#121211] dark:text-[#F4F4F0]">
              Arte y Murales
            </h3>
            <p className="text-sm text-[#52514C] dark:text-[#B8B8B0] leading-relaxed">
              Dibujo, pintura, cerámica y recorridos por el Primer Museo Abierto de Artes Visuales.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center">
              <Music className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#121211] dark:text-[#F4F4F0]">
              Música y Danza
            </h3>
            <p className="text-sm text-[#52514C] dark:text-[#B8B8B0] leading-relaxed">
              Aprendé piano, guitarra, canto y danzas folklóricas en nuestro salón principal.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#121211] dark:text-[#F4F4F0]">
              Biblioteca y Archivo
            </h3>
            <p className="text-sm text-[#52514C] dark:text-[#B8B8B0] leading-relaxed">
              Sala de lectura silenciosa, préstamo de libros y archivo histórico de San Gregorio.
            </p>
          </div>
        </div>
      </section>

      {/* 3. VISTAZO A NUESTRAS ACTIVIDADES PRINCIPALES */}
      <section className="py-14 lg:py-20 bg-[#F3F1EB] dark:bg-[#121216] border-y border-[#E6E4DD] dark:border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#F59E0B]">
                Talleres Abiertos
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#121211] dark:text-[#F4F4F0] mt-1">
                Principales Actividades
              </h2>
            </div>

            <Link
              to="/actividades"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[#121211] text-white dark:bg-[#F4F4F0] dark:text-[#0B0B0D] hover:bg-[#9A3412] dark:hover:bg-[#F59E0B] transition-colors self-start sm:self-auto"
            >
              <span>Ver todas las actividades</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredActivities.map((act) => (
              <article
                key={act.id}
                className="rounded-3xl overflow-hidden bg-white dark:bg-[#18181E] border border-[#E6E4DD] dark:border-white/10 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={act.imageUrl}
                      alt={act.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#F59E0B]">
                      {act.category}
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-[#121211] dark:text-[#F4F4F0]">
                      {act.title}
                    </h3>
                    <p className="text-sm text-[#52514C] dark:text-[#B8B8B0]">
                      {act.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#F0EEE8] dark:border-white/5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52514C] dark:text-[#B8B8B0]">
                    <Clock className="w-3.5 h-3.5 text-[#9A3412] dark:text-[#F59E0B]" />
                    <span>{act.schedule}</span>
                  </span>
                  <Link
                    to="/actividades"
                    className="text-xs font-bold text-[#9A3412] dark:text-[#F59E0B] hover:underline whitespace-nowrap"
                  >
                    Más info →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ACCESOS RÁPIDOS A HISTORIA Y UBICACIÓN */}
      <section className="py-14 lg:py-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tarjeta Historia */}
          <Link
            to="/historia"
            className="group relative rounded-3xl overflow-hidden min-h-[260px] p-7 sm:p-10 flex flex-col justify-end shadow-md border border-black/5 dark:border-white/10"
          >
            <img
              src="/assets/aistudio/image_6f773876.png"
              alt="Historia de la Casa de la Cultura y los murales"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
            <div className="relative z-10 space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                Conocé Nuestras Raíces
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Nuestra Historia y Patrimonio
              </h3>
              <p className="text-sm text-white/85 max-w-md">
                Descubrí cómo nació la Casa de la Cultura, el Museo Abierto de Murales y el archivo histórico del pueblo.
              </p>
              <span className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                <span>Leer la historia</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>

          {/* Tarjeta Ubicación */}
          <Link
            to="/ubicacion"
            className="group relative rounded-3xl overflow-hidden min-h-[260px] p-7 sm:p-10 flex flex-col justify-end shadow-md border border-black/5 dark:border-white/10"
          >
            <img
              src="/assets/aistudio/image_9bd6f66c.png"
              alt="Ubicación y jardines de la Casa de la Cultura"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
            <div className="relative z-10 space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                Visitanos Hoy
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Ubicación, Mapa y Horarios
              </h3>
              <p className="text-sm text-white/85 max-w-md">
                Mirá dónde estamos en San Gregorio de Polanco, nuestros horarios de atención y cómo acercarte a participar.
              </p>
              <span className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                <span>Ver dirección y horarios</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
