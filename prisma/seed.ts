// prisma/seed.ts
// Datos reales de demostración para la Casa de la Cultura de San Gregorio de Polanco (Tacuarembó, Uruguay)

export interface SeedWorkshop {
  id: string;
  title: string;
  slug: string;
  category: 'Informática' | 'Artes Visuales' | 'Música' | 'Danza';
  shortDesc: string;
  schedule: string;
  instructor: string;
  imageUrl: string;
  featured: boolean;
  createdAt: string;
}

export interface SeedEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  imageUrl: string;
  featured: boolean;
  createdAt: string;
}

export interface SeedInscription {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  workshopId: string;
  workshopTitle: string;
  status: 'PENDIENTE' | 'CONFIRMADA' | 'BAJA';
  createdAt: string;
}

export interface SeedContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export const INITIAL_WORKSHOPS: SeedWorkshop[] = [
  {
    id: 'ws-informatica-web',
    title: 'Arquitectura Web & Cultura Digital',
    slug: 'arquitectura-web-cultura-digital',
    category: 'Informática',
    shortDesc: 'Desarrollo full-stack moderno, diseño de interfaces editoriales y digitalización del patrimonio cultural polanqueño.',
    schedule: 'Martes y Jueves · 18:00 a 20:00 hs',
    instructor: 'Grupo de Informática · Casa de la Cultura',
    imageUrl: '/assets/aistudio/image_a46841e8.png',
    featured: true,
    createdAt: '2026-03-01T18:00:00.000Z',
  },
  {
    id: 'ws-alfabetizacion-digital',
    title: 'Inclusión Digital & Ciudadanía Electrónica',
    slug: 'inclusion-digital-ciudadania',
    category: 'Informática',
    shortDesc: 'Herramientas digitales esenciales, trámites en línea, seguridad informática y comunicación para vecinos de todas las edades.',
    schedule: 'Lunes y Miércoles · 10:00 a 11:30 hs',
    instructor: 'Docentes del Área de Informática',
    imageUrl: '/assets/aistudio/image_b0ca6c98.png',
    featured: true,
    createdAt: '2026-03-02T10:00:00.000Z',
  },
  {
    id: 'ws-muralismo-pintura',
    title: 'Laboratorio de Muralismo & Pintura al Aire Libre',
    slug: 'laboratorio-muralismo-pintura',
    category: 'Artes Visuales',
    shortDesc: 'Composición a gran escala, preparación de muros y técnicas pictóricas inspiradas en el Primer Museo Abierto de Artes Visuales.',
    schedule: 'Viernes · 15:30 a 18:30 hs',
    instructor: 'Colectivo de Artistas Plásticos Locales',
    imageUrl: '/assets/aistudio/image_6f773876.png',
    featured: true,
    createdAt: '2026-03-03T15:30:00.000Z',
  },
  {
    id: 'ws-piano-ensamble',
    title: 'Piano, Guitarra & Ensamble Rioplatense',
    slug: 'piano-guitarra-ensamble-rioplatense',
    category: 'Música',
    shortDesc: 'Interpretación instrumental, lectura musical y repertorio folklórico y contemporáneo del río Negro en la sala del piano histórico.',
    schedule: 'Miércoles y Viernes · 17:00 a 19:00 hs',
    instructor: 'Cátedra de Música Municipal',
    imageUrl: '/assets/aistudio/image_a1b5db4e.png',
    featured: true,
    createdAt: '2026-03-04T17:00:00.000Z',
  },
  {
    id: 'ws-ceramica-escultura',
    title: 'Cerámica Ribereña & Escultura en Arcilla',
    slug: 'ceramica-riberena-escultura',
    category: 'Artes Visuales',
    shortDesc: 'Modelado manual, pigmentos minerales de la costa del río Negro y horneado de piezas escultóricas de raíz local.',
    schedule: 'Jueves · 15:00 a 17:30 hs',
    instructor: 'Taller de Artes Plásticas',
    imageUrl: '/assets/aistudio/image_9bd6f66c.png',
    featured: false,
    createdAt: '2026-03-05T15:00:00.000Z',
  },
  {
    id: 'ws-danza-folklore',
    title: 'Danza Contemporánea & Folklore de Proyección',
    slug: 'danza-contemporanea-folklore',
    category: 'Danza',
    shortDesc: 'Expresión corporal, movimiento escénico y cruce entre danzas tradicionales uruguayas y lenguajes contemporáneos.',
    schedule: 'Martes y Jueves · 19:30 a 21:00 hs',
    instructor: 'Elenco Estable de Danza',
    imageUrl: '/assets/aistudio/image_137cb36a.png',
    featured: false,
    createdAt: '2026-03-06T19:30:00.000Z',
  },
];

export const INITIAL_EVENTS: SeedEvent[] = [
  {
    id: 'ev-expo-informatica-2026',
    title: 'Exposición Oficial: Plataforma Digital de la Casa de la Cultura',
    date: '04 DIC 2026',
    time: '19:00 hs',
    location: 'Sala Principal · Casa de la Cultura',
    category: 'Exposición & Tecnología',
    imageUrl: '/assets/aistudio/image_137cb36a.png',
    featured: true,
    createdAt: '2026-11-15T19:00:00.000Z',
  },
  {
    id: 'ev-recorrido-murales-odacy',
    title: 'Recorrido Curatorial: 33 Años del Museo Abierto y Poesía en Muros',
    date: '12 DIC 2026',
    time: '17:30 hs',
    location: 'Explanada Casa de la Cultura · Circuito Centro',
    category: 'Artes Visuales',
    imageUrl: '/assets/aistudio/image_6f773876.png',
    featured: true,
    createdAt: '2026-11-18T17:30:00.000Z',
  },
  {
    id: 'ev-concierto-piano-historico',
    title: 'Velada Acústica de Fin de Cursos: Piano y Cuerdas al Atardecer',
    date: '19 DIC 2026',
    time: '20:30 hs',
    location: 'Salón del Piano · Casa de la Cultura',
    category: 'Música en Vivo',
    imageUrl: '/assets/aistudio/image_a1b5db4e.png',
    featured: true,
    createdAt: '2026-11-20T20:30:00.000Z',
  },
  {
    id: 'ev-archivo-memoria-polanco',
    title: 'Muestra Documental: Letras, Máquinas de Escribir y Memoria Local',
    date: '09 ENE 2027',
    time: '18:00 hs',
    location: 'Sala de Lectura y Archivo Histórico',
    category: 'Patrimonio',
    imageUrl: '/assets/aistudio/image_a46841e8.png',
    featured: false,
    createdAt: '2026-11-22T18:00:00.000Z',
  },
  {
    id: 'ev-encuentro-danza-balneario',
    title: 'Encuentro Coreográfico de Verano en la Península Dorada',
    date: '23 ENE 2027',
    time: '20:00 hs',
    location: 'Patio Abierto · Casa de la Cultura',
    category: 'Danza & Escena',
    imageUrl: '/assets/aistudio/image_9bd6f66c.png',
    featured: false,
    createdAt: '2026-11-25T20:00:00.000Z',
  },
];

export const INITIAL_INSCRIPTIONS: SeedInscription[] = [
  {
    id: 'ins-demo-01',
    fullName: 'Valentina Rodríguez',
    email: 'valentina.rodriguez@ejemplo.uy',
    phone: '099 412 883',
    workshopId: 'ws-informatica-web',
    workshopTitle: 'Arquitectura Web & Cultura Digital',
    status: 'CONFIRMADA',
    createdAt: '2026-11-26T14:20:00.000Z',
  },
  {
    id: 'ins-demo-02',
    fullName: 'Matías Bentancor',
    email: 'mbentancor.polanco@ejemplo.uy',
    phone: '098 731 204',
    workshopId: 'ws-muralismo-pintura',
    workshopTitle: 'Laboratorio de Muralismo & Pintura al Aire Libre',
    status: 'PENDIENTE',
    createdAt: '2026-11-27T18:45:00.000Z',
  },
];

export const INITIAL_CONTACTS: SeedContactMessage[] = [
  {
    id: 'msg-demo-01',
    name: 'Liceo de San Gregorio de Polanco',
    email: 'direccion.liceopolanco@ejemplo.edu.uy',
    subject: 'Visita guiada de estudiantes a la exposición de Informática',
    message: 'Estimado equipo de la Casa de la Cultura: queríamos coordinar una visita con los grupos de bachillerato para conocer la nueva plataforma web desarrollada por el Grupo de Informática y recorrer la muestra de archivo.',
    read: false,
    createdAt: '2026-11-27T11:15:00.000Z',
  },
];
