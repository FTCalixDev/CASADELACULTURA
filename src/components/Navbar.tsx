import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, BookOpen, Clock, MapPin } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle.tsx';

const NAV_LINKS = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/actividades', label: 'Actividades', icon: BookOpen },
  { to: '/historia', label: 'Historia', icon: Clock },
  { to: '/ubicacion', label: 'Ubicación', icon: MapPin },
];

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 lg:px-12 pt-3 pb-2">
      <div className="max-w-[1320px] mx-auto rounded-2xl backdrop-blur-xl bg-white/95 dark:bg-[#141418]/95 border border-[#E2DFD7] dark:border-white/10 shadow-md px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4 transition-colors duration-300">
        {/* Marca Institucional */}
        <Link
          to="/"
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#121211] dark:text-[#F4F4F0] whitespace-nowrap shrink-0 flex items-center gap-2.5"
        >
          <span className="w-3 h-3 rounded-full bg-[#9A3412] dark:bg-[#F59E0B]" />
          <span>Casa de la Cultura</span>
        </Link>

        {/* Navegación Desktop (4 apartados claros e intuitivos) */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full bg-[#F4F2EC] dark:bg-[#0B0B0D]/80 border border-[#E6E4DD] dark:border-white/10"
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-[#9A3412] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0D] shadow-sm'
                    : 'text-[#4A4944] dark:text-[#B8B8B0] hover:text-[#121211] dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Botón Modo Día/Noche + Menú Celular */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 rounded-full flex items-center justify-center border border-[#E2DFD7] dark:border-white/15 bg-[#F4F2EC] dark:bg-[#1E1E24] text-[#121211] dark:text-[#F4F4F0] active:scale-95 transition-transform cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú Celular Súper Claro en 4 Botones Grandes */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menú móvil"
          className="md:hidden mt-2 rounded-2xl border border-[#E2DFD7] dark:border-white/15 bg-white dark:bg-[#16161C] shadow-2xl p-4 grid grid-cols-2 gap-2.5"
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#9A3412] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0D]'
                    : 'bg-[#F4F2EC] dark:bg-white/5 text-[#121211] dark:text-[#F4F4F0]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
