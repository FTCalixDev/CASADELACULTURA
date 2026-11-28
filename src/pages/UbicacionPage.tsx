import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Compass,
  CheckCircle2,
} from 'lucide-react';

export function UbicacionPage() {
  return (
    <div className="py-10 lg:py-16 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
      {/* Encabezado Claro de Ubicación */}
      <div className="rounded-3xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 p-6 sm:p-10 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#F59E0B]">
          San Gregorio de Polanco · Tacuarembó · Uruguay
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#121211] dark:text-[#F4F4F0] mt-2">
          Ubicación y Horarios
        </h1>
        <p className="mt-2 text-base text-[#52514C] dark:text-[#B8B8B0] max-w-2xl">
          Acercate a conocer la Casa de la Cultura, recorrer nuestras salas o anotarte personalmente en cualquiera de nuestros talleres gratuitos.
        </p>
      </div>

      {/* Grilla Principal: Datos Prácticos + Mapa Interactivo de San Gregorio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Tarjetas de Información de Visita */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="rounded-3xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/10 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-[#121211] dark:text-[#F4F4F0]">
                  Dirección Exacta
                </h2>
                <p className="text-sm text-[#4A4944] dark:text-[#B8B8B0] mt-1">
                  Av. General Artigas · Centro de San Gregorio de Polanco, Departamento de Tacuarembó (Código Postal 45200).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-[#121211] dark:text-[#F4F4F0]">
                  Días y Horarios de Atención
                </h2>
                <p className="text-sm text-[#4A4944] dark:text-[#B8B8B0] mt-1">
                  <strong>Lunes a Viernes:</strong> 09:00 a 20:30 hs
                  <br />
                  <strong>Sábados:</strong> 10:00 a 18:00 hs
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-[#121211] dark:text-[#F4F4F0]">
                  Teléfono de Consultas
                </h2>
                <p className="text-sm text-[#4A4944] dark:text-[#B8B8B0] mt-1 tabular-nums">
                  (+598) 4369 4012 · Municipio de San Gregorio de Polanco
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-[#121211] dark:text-[#F4F4F0]">
                  Correo Institucional
                </h2>
                <p className="text-sm text-[#4A4944] dark:text-[#B8B8B0] mt-1">
                  casadelacultura.polanco@tacuarembo.gub.uy
                </p>
              </div>
            </div>
          </div>

          {/* Cómo inscribirse o visitar */}
          <div className="rounded-3xl bg-[#F3F1EB] dark:bg-[#121216] border border-[#E6E4DD] dark:border-white/10 p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#F59E0B]">
              <Compass className="w-4 h-4" />
              <span>Información Útil para Vecinos y Visitantes</span>
            </div>
            <ul className="space-y-2.5 text-sm text-[#4A4944] dark:text-[#B8B8B0]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0 mt-0.5" />
                <span>La entrada a las muestras y biblioteca es libre y gratuita.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0 mt-0.5" />
                <span>Para anotarte a un taller solo necesitás acercarte con tu cédula en recepción.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#9A3412] dark:text-[#F59E0B] shrink-0 mt-0.5" />
                <span>A pocos pasos del circuito de murales y de la playa sobre el río Negro.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mapa y Vista Exterior */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="rounded-3xl overflow-hidden border border-[#E6E4DD] dark:border-white/10 bg-white dark:bg-[#16161C] shadow-sm flex-1 min-h-[320px] flex flex-col">
            <iframe
              title="Mapa de ubicación en San Gregorio de Polanco"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-55.8500%2C-32.6250%2C-55.8250%2C-32.6080&layer=mapnik&marker=-32.6167%2C-55.8333"
              className="w-full flex-1 min-h-[300px] border-0"
              loading="lazy"
            />
            <div className="p-4 sm:p-5 bg-white dark:bg-[#16161C] border-t border-[#E6E4DD] dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <span className="font-semibold text-[#121211] dark:text-[#F4F4F0]">
                San Gregorio de Polanco · Ruta 43, Departamento de Tacuarembó
              </span>
              <span className="text-[#6B6A65] dark:text-[#A1A19A]">
                Península Dorada
              </span>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#E6E4DD] dark:border-white/10 bg-white dark:bg-[#16161C] shadow-sm grid grid-cols-1 sm:grid-cols-2">
            <img
              src="/assets/aistudio/image_9bd6f66c.png"
              alt="Vista exterior de la Casa de la Cultura"
              referrerPolicy="no-referrer"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A3412] dark:text-[#F59E0B]">
                Referencia Visual
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#121211] dark:text-[#F4F4F0] mt-1">
                Casona blanca de tejas y parque verde
              </h3>
              <p className="text-xs sm:text-sm text-[#52514C] dark:text-[#B8B8B0] mt-1">
                Fácilmente reconocible por sus dos plantas con balcones y el cartel poético de Odacy en su jardín frontal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
