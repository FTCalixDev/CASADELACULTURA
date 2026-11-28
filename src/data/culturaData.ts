export interface ActivityItem {
  id: string;
  title: string;
  category: 'Informática' | 'Artes Visuales' | 'Música' | 'Danza y Letras';
  schedule: string;
  audience: string;
  instructor: string;
  location: string;
  shortDesc: string;
  details: string[];
  imageUrl: string;
  featured: boolean;
}

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  imageUrl: string;
}

export const CULTURAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-informatica',
    title: 'Taller de Informática y Tecnología',
    category: 'Informática',
    schedule: 'Martes y Jueves · 18:00 a 20:00 hs',
    audience: 'Jóvenes y adultos (sin requisitos previos)',
    instructor: 'Grupo de Informática · Casa de la Cultura',
    location: 'Sala de Informática · Planta Baja',
    shortDesc:
      'Aprendé computación práctica, creación de páginas web, herramientas de oficina y uso seguro de internet.',
    details: [
      'Manejo de computadora desde cero, documentos y correo electrónico.',
      'Diseño y programación web moderna (proyecto de exposición anual).',
      'Trámites digitales, ciudadanía electrónica y seguridad en línea.',
    ],
    imageUrl: '/assets/aistudio/image_a46841e8.png',
    featured: true,
  },
  {
    id: 'act-muralismo',
    title: 'Taller de Pintura, Dibujo y Muralismo',
    category: 'Artes Visuales',
    schedule: 'Viernes · 15:30 a 18:30 hs',
    audience: 'Niños, jóvenes y adultos',
    instructor: 'Docentes de Artes Plásticas',
    location: 'Taller de Arte y Patio Exterior',
    shortDesc:
      'Técnicas de dibujo, color y pintura mural conectadas con el Museo Abierto de San Gregorio de Polanco.',
    details: [
      'Dibujo al carboncillo, acrílico sobre bastidor y mezcla de colores.',
      'Preparación de bocetos y restauración de murales en la ciudad.',
      'Salidas de observación por el circuito artístico local.',
    ],
    imageUrl: '/assets/aistudio/image_6f773876.png',
    featured: true,
  },
  {
    id: 'act-musica-piano',
    title: 'Clases de Piano, Guitarra y Música',
    category: 'Música',
    schedule: 'Miércoles y Viernes · 17:00 a 19:00 hs',
    audience: 'Todas las edades (nivel inicial e intermedio)',
    instructor: 'Área de Música Municipal',
    location: 'Salón del Piano Histórico',
    shortDesc:
      'Formación musical gratuita en guitarra, piano y canto con ensayos en el salón principal de la casona.',
    details: [
      'Práctica con el piano vertical histórico y guitarras criollas.',
      'Repertorio popular uruguayo, folklore y música contemporánea.',
      'Muestras musicales abiertas a las familias durante el año.',
    ],
    imageUrl: '/assets/aistudio/image_a1b5db4e.png',
    featured: true,
  },
  {
    id: 'act-inclusion-digital',
    title: 'Computación y Celulares para Adultos Mayores',
    category: 'Informática',
    schedule: 'Lunes y Miércoles · 10:00 a 11:30 hs',
    audience: 'Adultos y adultos mayores',
    instructor: 'Docentes del Área de Informática',
    location: 'Sala de Informática',
    shortDesc:
      'Espacio amigable y paso a paso para aprender a usar el celular, comunicarte con tu familia y hacer gestiones.',
    details: [
      'Uso práctico de WhatsApp, videollamadas, fotos y correo.',
      'Lectura de diarios digitales y consultas médicas o bancarias.',
      'Acompañamiento personalizado al ritmo de cada vecino.',
    ],
    imageUrl: '/assets/aistudio/image_b0ca6c98.png',
    featured: false,
  },
  {
    id: 'act-ceramica',
    title: 'Cerámica, Escultura y Artesanías',
    category: 'Artes Visuales',
    schedule: 'Jueves · 15:00 a 17:30 hs',
    audience: 'Jóvenes y adultos',
    instructor: 'Taller de Cerámica Local',
    location: 'Sala Taller · Casa de la Cultura',
    shortDesc:
      'Modelado en arcilla, relieve escultórico y creación de piezas artesanales con identidad ribereña.',
    details: [
      'Modelado manual, texturas y esmaltado artesanal.',
      'Inspiración en la fauna, flora y costa del río Negro.',
      'Exposición anual de piezas creadas por los alumnos.',
    ],
    imageUrl: '/assets/aistudio/image_9bd6f66c.png',
    featured: false,
  },
  {
    id: 'act-danza-biblioteca',
    title: 'Danza Folklórica y Club de Lectura',
    category: 'Danza y Letras',
    schedule: 'Martes y Jueves · 19:00 a 20:30 hs',
    audience: 'Abierto a toda la familia',
    instructor: 'Equipo Cultural Polanqueño',
    location: 'Salón Central y Biblioteca',
    shortDesc:
      'Encuentros de danza tradicional uruguaya y préstamo gratuito de libros en nuestra biblioteca comunitaria.',
    details: [
      'Danzas tradicionales, expresión corporal y peñas culturales.',
      'Biblioteca abierta con autores uruguayos, historia local y estudio.',
      'Participación en fiestas y encuentros de la Península Dorada.',
    ],
    imageUrl: '/assets/aistudio/image_137cb36a.png',
    featured: false,
  },
];

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: 'Orígenes',
    title: 'Una casona blanca frente al río Negro',
    description:
      'Nacida en el corazón de la Península Dorada, la Casa de la Cultura se levantó como el punto de encuentro de los vecinos de San Gregorio de Polanco para resguardar libros, documentos, trofeos y las primeras expresiones artísticas del balneario.',
    imageUrl: '/assets/aistudio/image_137cb36a.png',
  },
  {
    year: '1993',
    title: 'El Primer Museo Abierto de Artes Visuales de América Latina',
    description:
      'En abril de 1993, San Gregorio de Polanco hizo historia al transformar sus casas, muros y plazas en una galería de arte a cielo abierto. La Casa de la Cultura fue y sigue siendo el corazón organizativo donde artistas nacionales e internacionales dejan su huella.',
    imageUrl: '/assets/aistudio/image_6f773876.png',
  },
  {
    year: 'Patrimonio Vivo',
    title: 'El piano histórico, la biblioteca y las letras',
    description:
      'Dentro de sus salas conviven un antiguo piano vertical de madera donde generaciones han aprendido música, esculturas en relieve, una máquina de escribir histórica y una biblioteca abierta con retratos y diplomas que narran la memoria de nuestro pueblo.',
    imageUrl: '/assets/aistudio/image_a46841e8.png',
  },
  {
    year: 'Actualidad',
    title: 'Del papel a la era digital con el Grupo de Informática',
    description:
      'Hoy la Casa de la Cultura une su tradición artística con el futuro: a través del Taller de Informática, jóvenes y adultos aprenden tecnología, programación y diseño digital, presentando esta plataforma web oficial para toda la comunidad.',
    imageUrl: '/assets/aistudio/image_a1b5db4e.png',
  },
];

export function filterActivitiesByCategory(
  activities: ActivityItem[],
  category: string
): ActivityItem[] {
  if (!category || category === 'Todas') {
    return activities;
  }
  return activities.filter((item) => item.category === category);
}

export function searchActivities(
  activities: ActivityItem[],
  query: string
): ActivityItem[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return activities;
  return activities.filter(
    (item) =>
      item.title.toLowerCase().includes(clean) ||
      item.shortDesc.toLowerCase().includes(clean) ||
      item.category.toLowerCase().includes(clean) ||
      item.schedule.toLowerCase().includes(clean)
  );
}
