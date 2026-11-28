import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, CheckCircle2, Loader2, Send } from 'lucide-react';
import { CreateContactSchema } from '../lib/validation.ts';

export function ContactoPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = CreateContactSchema.safeParse({
      name,
      email,
      subject,
      message,
    });

    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || 'Verificá los datos del formulario.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();

      if (!response.ok) {
        setErrorMsg(result.error || 'No se pudo enviar el mensaje.');
      } else {
        setSentSuccess({
          name: parsed.data.name,
          email: parsed.data.email,
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Error de red al enviar la consulta. Intentá nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 lg:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Columna Izquierda: Tarjeta Visual de la Casa y Datos Directos */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#121211] dark:text-[#F4F4F0] tracking-tight">
              Contacto
            </h1>
            <p className="mt-2 text-base text-[#52514C] dark:text-[#B8B8B0]">
              Consultas sobre talleres, muestras y visitas guiadas.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#E6E4DD] dark:border-white/10 bg-white dark:bg-[#16161C] shadow-sm">
            <div className="aspect-[16/9] overflow-hidden relative">
              <img
                src="/assets/aistudio/image_9bd6f66c.png"
                alt="Casa de la Cultura de San Gregorio de Polanco"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#6B6A65] dark:text-[#A1A19A]">Dirección</p>
                  <p className="text-sm font-semibold text-[#121211] dark:text-[#F4F4F0]">
                    Av. Gral. Artigas · San Gregorio de Polanco, Tacuarembó
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#6B6A65] dark:text-[#A1A19A]">Horarios</p>
                  <p className="text-sm font-semibold text-[#121211] dark:text-[#F4F4F0]">
                    Lunes a Sábados · 09:00 a 20:00 hs
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#6B6A65] dark:text-[#A1A19A]">Teléfono</p>
                  <p className="text-sm font-semibold text-[#121211] dark:text-[#F4F4F0] tabular-nums">
                    (+598) 4369 4012
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full bg-[#9A3412]/10 dark:bg-[#F59E0B]/15 text-[#9A3412] dark:text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#6B6A65] dark:text-[#A1A19A]">Correo Oficial</p>
                  <p className="text-sm font-semibold text-[#121211] dark:text-[#F4F4F0]">
                    casadelacultura.polanco@tacuarembo.gub.uy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Formulario de Correo Directo */}
        <div className="lg:col-span-7 rounded-3xl border border-[#E6E4DD] dark:border-white/10 bg-white dark:bg-[#16161C] p-6 sm:p-10 lg:p-12 shadow-sm">
          <h2 className="font-serif text-3xl font-semibold text-[#121211] dark:text-[#F4F4F0]">
            Enviar un mensaje directo
          </h2>

          {sentSuccess ? (
            <div className="mt-8 p-8 rounded-2xl bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#E6E5E0] dark:border-white/10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#9A3412] dark:text-[#F59E0B] mx-auto" />
              <h3 className="font-serif text-2xl font-semibold text-[#121211] dark:text-[#F4F4F0]">
                ¡Mensaje Enviado!
              </h3>
              <p className="text-sm text-[#52514C] dark:text-[#B8B8B0]">
                Gracias, <strong className="text-[#121211] dark:text-[#F4F4F0]">{sentSuccess.name}</strong>. Te responderemos a {sentSuccess.email}.
              </p>
              <button
                type="button"
                onClick={() => setSentSuccess(null)}
                className="px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#121211] dark:bg-[#F4F4F0] text-[#FAF9F6] dark:text-[#0B0B0D] cursor-pointer"
              >
                Escribir otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 rounded-xl text-xs font-medium border border-[#9A3412]/30 bg-[#9A3412]/10 text-[#9A3412] dark:text-[#F59E0B]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#121211] dark:text-[#F4F4F0] mb-1.5"
                  >
                    Nombre o Institución
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Martín Silva"
                    className="w-full px-4 py-3.5 rounded-xl text-sm bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#DEDBD2] dark:border-white/15 text-[#121211] dark:text-[#F4F4F0] focus:outline-none focus:border-[#9A3412] dark:focus:border-[#F59E0B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#121211] dark:text-[#F4F4F0] mb-1.5"
                  >
                    Correo Electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="martin@ejemplo.uy"
                    className="w-full px-4 py-3.5 rounded-xl text-sm bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#DEDBD2] dark:border-white/15 text-[#121211] dark:text-[#F4F4F0] focus:outline-none focus:border-[#9A3412] dark:focus:border-[#F59E0B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#121211] dark:text-[#F4F4F0] mb-1.5"
                >
                  Asunto
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ej. Consulta sobre horarios del Taller de Informática"
                  className="w-full px-4 py-3.5 rounded-xl text-sm bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#DEDBD2] dark:border-white/15 text-[#121211] dark:text-[#F4F4F0] focus:outline-none focus:border-[#9A3412] dark:focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#121211] dark:text-[#F4F4F0] mb-1.5"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escribí aquí tu consulta..."
                  className="w-full px-4 py-3.5 rounded-xl text-sm bg-[#FAF9F6] dark:bg-[#0B0B0D] border border-[#DEDBD2] dark:border-white/15 text-[#121211] dark:text-[#F4F4F0] focus:outline-none focus:border-[#9A3412] dark:focus:border-[#F59E0B]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#121211] dark:bg-[#F4F4F0] text-[#FAF9F6] dark:text-[#0B0B0D] hover:bg-[#9A3412] dark:hover:bg-[#F59E0B] dark:hover:text-[#0B0B0D] transition-all inline-flex items-center justify-center gap-2.5 shadow-md cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Enviar Mensaje</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
