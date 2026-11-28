import { z } from 'zod';

export const WorkshopCategoryEnum = z.enum([
  'Informática',
  'Artes Visuales',
  'Música',
  'Danza',
]);

export type WorkshopCategory = z.infer<typeof WorkshopCategoryEnum>;

export const CreateInscriptionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Ingresá tu nombre y apellido completo (mínimo 3 caracteres).')
    .max(100, 'El nombre no puede superar los 100 caracteres.'),
  email: z
    .string()
    .trim()
    .email('Ingresá un correo electrónico válido.')
    .max(120, 'El correo no puede superar los 120 caracteres.'),
  phone: z
    .string()
    .trim()
    .min(6, 'Ingresá un teléfono o celular de contacto válido.')
    .max(30, 'El teléfono no puede superar los 30 caracteres.'),
  workshopId: z
    .string()
    .trim()
    .min(1, 'Seleccioná un taller válido.')
    .max(128)
    .regex(/^[a-zA-Z0-9_\-]+$/, 'Identificador de taller inválido.'),
});

export type CreateInscriptionInput = z.infer<typeof CreateInscriptionSchema>;

export const CreateContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Ingresá tu nombre o institución (mínimo 2 caracteres).')
    .max(100, 'El nombre no puede superar los 100 caracteres.'),
  email: z
    .string()
    .trim()
    .email('Ingresá un correo electrónico válido para poder responderte.')
    .max(120, 'El correo no puede superar los 120 caracteres.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Indicá un asunto breve para tu consulta.')
    .max(140, 'El asunto no puede superar los 140 caracteres.'),
  message: z
    .string()
    .trim()
    .min(10, 'Escribí un mensaje de al menos 10 caracteres.')
    .max(1500, 'El mensaje no puede superar los 1500 caracteres.'),
});

export type CreateContactInput = z.infer<typeof CreateContactSchema>;

export const CreateWorkshopSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'El título del taller debe tener al menos 3 caracteres.')
    .max(120, 'El título no puede superar los 120 caracteres.'),
  category: WorkshopCategoryEnum,
  shortDesc: z
    .string()
    .trim()
    .min(10, 'La descripción breve debe tener entre 10 y 280 caracteres.')
    .max(280, 'La descripción breve no puede superar los 280 caracteres.'),
  schedule: z
    .string()
    .trim()
    .min(4, 'Indicá los días y horarios del taller.')
    .max(100, 'El horario no puede superar los 100 caracteres.'),
  instructor: z
    .string()
    .trim()
    .min(3, 'Indicá el docente o equipo a cargo.')
    .max(100, 'El docente no puede superar los 100 caracteres.'),
  imageUrl: z
    .string()
    .trim()
    .min(4, 'Indicá una ruta o URL de imagen válida.')
    .max(400),
  featured: z.boolean().default(false),
});

export type CreateWorkshopInput = z.infer<typeof CreateWorkshopSchema>;

export const CreateEventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'El título del evento debe tener al menos 3 caracteres.')
    .max(140, 'El título no puede superar los 140 caracteres.'),
  date: z
    .string()
    .trim()
    .min(4, 'Indicá la fecha (ej. 18 DIC 2026).')
    .max(40),
  time: z
    .string()
    .trim()
    .min(4, 'Indicá el horario (ej. 19:30 hs).')
    .max(40),
  location: z
    .string()
    .trim()
    .min(3, 'Indicá la sala o lugar del evento.')
    .max(120),
  category: z
    .string()
    .trim()
    .min(3, 'Indicá la disciplina o categoría.')
    .max(60),
  imageUrl: z
    .string()
    .trim()
    .min(4, 'Indicá una ruta o URL de imagen válida.')
    .max(400),
  featured: z.boolean().default(true),
});

export type CreateEventInput = z.infer<typeof CreateEventSchema>;

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}

export function filterWorkshopsByCategory<T extends { category: string }>(
  workshops: T[],
  selectedCategory: string
): T[] {
  if (!selectedCategory || selectedCategory === 'Todos') {
    return workshops;
  }
  return workshops.filter((w) => w.category === selectedCategory);
}

export function filterEventsByMode<T extends { featured: boolean }>(
  events: T[],
  mode: 'proximos' | 'destacados'
): T[] {
  if (mode === 'destacados') {
    return events.filter((e) => e.featured);
  }
  return events;
}
