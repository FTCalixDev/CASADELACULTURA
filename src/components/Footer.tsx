import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E6E4DD] dark:border-white/10 bg-white dark:bg-[#101014] transition-colors duration-300">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E6E4DD] dark:border-white/10">
          {/* Información Principal */}
          <div className="md:col-span-5 space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#121211] dark:text-[#F4F4F0]">
              Casa de la Cultura · San Gregorio de Polanco
            </h2>
            <p className="text-sm text-[#52514C] dark:text-[#B8B8B0] leading-relaxed">
              Un espacio abierto a toda la comunidad para aprender, compartir arte, música, lectura y tecnología a orillas del río Negro.
            </p>
          </div>

          {/* Enlaces Directos */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#F59E0B]">
              Secciones
            </p>
            <div className="flex flex-col space-y-2 text-sm font-medium">
              <Link to="/" className="hover:text-[#9A3412] dark:hover:text-[#F59E0B]">
                Inicio
              </Link>
              <Link to="/actividades" className="hover:text-[#9A3412] dark:hover:text-[#F59E0B]">
                Actividades y Talleres
              </Link>
              <Link to="/historia" className="hover:text-[#9A3412] dark:hover:text-[#F59E0B]">
                Nuestra Historia
              </Link>
              <Link to="/ubicacion" className="hover:text-[#9A3412] dark:hover:text-[#F59E0B]">
                Ubicación y Horarios
              </Link>
            </div>
          </div>

          {/* Datos Rápidos */}
          <div className="md:col-span-4 space-y-2.5 text-sm text-[#52514C] dark:text-[#B8B8B0]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#F59E0B]">
              Dónde Estamos
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0" />
              <span>Av. Gral. Artigas, San Gregorio de Polanco</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0" />
              <span>Lunes a Sábados de 09:00 a 20:00 hs</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0" />
              <span>(+598) 4369 4012 · Acceso libre y gratuito</span>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6A65] dark:text-[#A1A19A]">
          <p>San Gregorio de Polanco · Tacuarembó, Uruguay</p>
          <p className="font-semibold text-[#121211] dark:text-[#F4F4F0]">
            Página web creada y presentada por el Grupo de Informática
          </p>
        </div>
      </div>
    </footer>
  );
}
