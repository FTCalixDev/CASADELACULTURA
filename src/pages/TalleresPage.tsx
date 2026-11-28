import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X, CheckCircle2, ArrowUpRight, Loader2, Clock, User } from 'lucide-react';
import type { SeedWorkshop } from '../../prisma/seed.ts';
import {
  CreateInscriptionSchema,
  filterWorkshopsByCategory,
} from '../lib/validation.ts';

const CATEGORIES = ['Todos', 'Informática', 'Artes Visuales', 'Música', 'Danza'] as const;

export function TalleresPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('categoria') || 'Todos';

  const [workshops, setWorkshops] = useState<SeedWorkshop[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    CATEGORIES.includes(initialCat as any) ? initialCat : 'Todos'
  );

  // Drawer / Modal de Preinscripción
  const [activeWorkshop, setActiveWorkshop] = useState<SeedWorkshop | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    workshopTitle: string;
    email: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch('/api/workshops')
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.workshops)) {
          setWorkshops(data.workshops);
        }
      })
      .catch((err) => console.error('Error al cargar talleres:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'Todos') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: cat });
    }
  };

  const openInscriptionDrawer = (workshop: SeedWorkshop) => {
    setActiveWorkshop(workshop);
    setErrorMsg(null);
    setSuccessData(null);
  };

  const closeInscriptionDrawer = () => {
    setActiveWorkshop(null);
    setErrorMsg(null);
    setSuccessData(null);
    setFullName('');
    setEmail('');
    setPhone('');
  };

  const handleInscriptionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeWorkshop) return;

    setErrorMsg(null);
    const parsed = CreateInscriptionSchema.safeParse({
      fullName,
      email,
      phone,
      workshopId: activeWorkshop.id,
    });

    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || 'Verificá los campos ingresados.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();

      if (!response.ok) {
        setErrorMsg(result.error || 'No se pudo procesar la preinscripción.');
      } else {
        setSuccessData({
          workshopTitle: activeWorkshop.title,
          email: parsed.data.email,
        });
      }
    } catch {
      setErrorMsg('Error de conexión. Intentá nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredWorkshops = filterWorkshopsByCategory(workshops, selectedCategory);

  return (
    <div className="py-12 lg:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
      {/* Encabezado Directo y Limpio */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
        <div>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#121211] dark:text-[#F4F4F0] tracking-tight">
            Talleres 2026
          </h1>
          <p className="mt-2 text-base text-[#52514C] dark:text-[#B8B8B0]">
            Elegí tu disciplina y preinscribite en línea en segundos.
          </p>
        </div>

        {/* Filtros Tipo Píldora Táctil */}
        <div
          role="tablist"
          aria-label="Filtrar talleres por categoría"
          className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                  active
                    ? 'bg-[#9A3412] text-white dark:bg-[#F59E0B] dark:text-[#0B0B0D] shadow-md'
                    : 'bg-white dark:bg-[#18181E] text-[#52514C] dark:text-[#A1A19A] border border-[#E2DFD7] dark:border-white/10 hover:border-[#121211] dark:hover:border-white/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grilla Visual de Talleres */}
      {loading ? (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="rounded-3xl h-96 animate-pulse bg-white dark:bg-[#18181E]"
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredWorkshops.map((workshop) => (
            <article
              key={workshop.id}
              className="group rounded-3xl overflow-hidden border border-[#E6E4DD] dark:border-white/10 bg-white dark:bg-[#16161C] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Imagen con Superposición de Categoría */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={workshop.imageUrl}
                    alt={workshop.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                      {workshop.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-white/90">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{workshop.schedule}</span>
                    </span>
                  </div>
                </div>

                {/* Cuerpo Conciso */}
                <div className="p-6 sm:p-8">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#121211] dark:text-[#F4F4F0] leading-snug">
                    {workshop.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#52514C] dark:text-[#B8B8B0] line-clamp-2">
                    {workshop.shortDesc}
                  </p>
                </div>
              </div>

              {/* Pie con Botón Táctil */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-[#F0EEE8] dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs text-[#6B6A65] dark:text-[#A1A19A]">
                  <User className="w-3.5 h-3.5 text-[#9A3412] dark:text-[#F59E0B]" />
                  <span>{workshop.instructor}</span>
                </span>

                <button
                  type="button"
                  onClick={() => openInscriptionDrawer(workshop)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#121211] dark:bg-[#F4F4F0] text-[#FAF9F6] dark:text-[#0B0B0D] hover:bg-[#9A3412] dark:hover:bg-[#F59E0B] dark:hover:text-[#0B0B0D] transition-all shadow-sm cursor-pointer active:scale-95"
                >
                  <span>Preinscribirse</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal / Drawer de Preinscripción Mejorado para Móvil y Escritorio */}
      {activeWorkshop && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-workshop-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-6"
        >
          <div className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#16161C] border border-[#E6E4DD] dark:border-white/15 p-6 sm:p-10 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6E5E0] dark:border-white/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] dark:text-[#F59E0B]">
                  {activeWorkshop.category} · {activeWorkshop.schedule}
                </p>
                <h2
                  id="drawer-workshop-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#121211] dark:text-[#F4F4F0] mt-1"
                >
                  {activeWorkshop.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeInscriptionDrawer}
                aria-label="Cerrar formulario de preinscripción"
                className="w-9 h-9 rounded-full bg-[#F4F2EC] dark:bg-white/10 flex items-center justify-center text-[#121211] dark:text-[#F4F4F0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {successData ? (
              <div className="mt-6 p-6 rounded-2xl bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#E6E5E0] dark:border-white/10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#9A3412] dark:text-[#F59E0B] mx-auto" />
                <h3 className="font-serif text-2xl font-semibold text-[#121211] dark:text-[#F4F4F0]">
                  ¡Preinscripción Confirmada!
                </h3>
                <p className="text-sm text-[#52514C] dark:text-[#B8B8B0]">
                  Enviamos el comprobante a <strong className="text-[#121211] dark:text-[#F4F4F0]">{successData.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={closeInscriptionDrawer}
                  className="w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#121211] dark:bg-[#F4F4F0] text-[#FAF9F6] dark:text-[#0B0B0D] cursor-pointer"
                >
                  Listo
                </button>
              </div>
            ) : (
              <form onSubmit={handleInscriptionSubmit} className="mt-6 space-y-4" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl text-xs font-medium bg-[#9A3412]/10 text-[#9A3412] dark:text-[#F59E0B] border border-[#9A3412]/30"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="ins-fullname"
                    className="block text-xs font-semibold text-[#121211] dark:text-[#F4F4F0] mb-1.5"
                  >
                    Nombre y Apellido
                  </label>
                  <input
                    id="ins-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. Camila Ferreira"
                    className="w-full px-4 py-3.5 rounded-xl text-sm bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#DEDBD2] dark:border-white/15 text-[#121211] dark:text-[#F4F4F0] focus:outline-none focus:border-[#9A3412] dark:focus:border-[#F59E0B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ins-email"
                    className="block text-xs font-semibold text-[#121211] dark:text-[#F4F4F0] mb-1.5"
                  >
                    Correo Electrónico
                  </label>
                  <input
                    id="ins-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="camila@ejemplo.uy"
                    className="w-full px-4 py-3.5 rounded-xl text-sm bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#DEDBD2] dark:border-white/15 text-[#121211] dark:text-[#F4F4F0] focus:outline-none focus:border-[#9A3412] dark:focus:border-[#F59E0B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ins-phone"
                    className="block text-xs font-semibold text-[#121211] dark:text-[#F4F4F0] mb-1.5"
                  >
                    Celular de Contacto
                  </label>
                  <input
                    id="ins-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="099 123 456"
                    className="w-full px-4 py-3.5 rounded-xl text-sm bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#DEDBD2] dark:border-white/15 text-[#121211] dark:text-[#F4F4F0] focus:outline-none focus:border-[#9A3412] dark:focus:border-[#F59E0B]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#9A3412] dark:bg-[#F59E0B] text-white dark:text-[#0B0B0D] hover:opacity-95 transition-opacity flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Confirmando...</span>
                      </>
                    ) : (
                      <span>Confirmar mi Lugar</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
