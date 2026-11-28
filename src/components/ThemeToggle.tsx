import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider.tsx';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === 'light'
          ? 'Cambiar a modo oscuro editorial'
          : 'Cambiar a modo claro galería'
      }
      className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide border border-[#E2DFD7] dark:border-white/15 bg-white/90 dark:bg-[#18181C]/90 text-[#121211] dark:text-[#F4F4F0] shadow-xs hover:shadow-md hover:border-[#9A3412]/40 dark:hover:border-[#F59E0B]/40 transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
    >
      {theme === 'light' ? (
        <>
          <span className="w-6 h-6 rounded-full bg-[#9A3412]/10 flex items-center justify-center text-[#9A3412] group-hover:rotate-12 transition-transform">
            <Moon className="w-3.5 h-3.5" />
          </span>
          <span>Noche</span>
        </>
      ) : (
        <>
          <span className="w-6 h-6 rounded-full bg-[#F59E0B]/15 flex items-center justify-center text-[#F59E0B] group-hover:rotate-45 transition-transform">
            <Sun className="w-3.5 h-3.5" />
          </span>
          <span>Día</span>
        </>
      )}
    </button>
  );
}
