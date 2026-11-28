import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="py-32 max-w-[1360px] mx-auto px-6 lg:px-12 text-center">
      <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9A3412] dark:text-[#F59E0B]">
        ERROR 404 · ARCHIVO NO ENCONTRADO
      </p>
      <h1 className="font-serif text-5xl lg:text-7xl font-medium text-[#121211] dark:text-[#F4F4F0] mt-4">
        La sala solicitada no existe
      </h1>
      <p className="mt-4 text-sm text-[#6B6A65] dark:text-[#A1A19A] max-w-md mx-auto">
        Verificá la dirección o regresá a la portada editorial de la Casa de la Cultura de San Gregorio de Polanco.
      </p>
      <div className="mt-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-mono uppercase tracking-widest bg-[#121211] dark:bg-[#F4F4F0] text-[#FAF9F6] dark:text-[#0B0B0D]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Inicio</span>
        </Link>
      </div>
    </div>
  );
}
