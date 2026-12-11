import FlowiPanel from '../assets/projects/flowi-panel.webp'
import FlowiGanancias from '../assets/projects/flowi-ganancias.webp'
import FlowiMetricas from '../assets/projects/flowi-metricas.webp'
import DumaxLitePanel from '../assets/projects/dumax-lite-panel.webp'
import DumaxLiteMenu from '../assets/projects/dumax-lite-menu.webp'
import DumaxWeb from '../assets/projects/dumax-web.webp'
import Tecnocity from '../assets/projects/tecnocity.webp'
import WifiTicket from '../assets/projects/wifiticket.webp'
import SistemaVentas from '../assets/projects/sistema-ventas.webp'

// Todo el contenido del sitio vive aquí: edita este archivo para actualizar textos,
// enlaces, proyectos o experiencia sin tocar los componentes.

export const profile = {
  name: 'Anderson Delgado',
  alias: 'Neor4D',
  role: 'Ingeniero en Sistemas · Desarrollador Fullstack',
  company: 'CodingCloud',
  location: 'Venezuela',
  contactUrl: 'https://wa.link/p9jrqj',
  githubUrl: 'https://github.com/neor4d',
  // Coloca tu CV en /public/cv.pdf y cambia esto a `${import.meta.env.BASE_URL}cv.pdf`.
  // Mientras sea null, el botón de descarga no se muestra.
  cvUrl: null,
}

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'acerca', label: 'Sobre mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'trabajos', label: 'Trabajos' },
  { id: 'servicios', label: 'Servicios' },
]

export const stack = [
  'React + Vite',
  'TypeScript',
  'Firebase',
  'Next.js',
  'Node.js',
  'React Native',
  'Tailwind CSS',
  'Redis',
  'PHP',
  'MySQL',
]

export const about = {
  paragraphs: [
    'Soy Ingeniero en Sistemas y trabajo como programador fullstack en CodingCloud, donde desarrollo plataformas web y móviles para clientes, de la arquitectura del backend a la interfaz.',
    'Mi día a día es React con Vite y TypeScript en el frontend, y Firebase, Node.js y Firestore en el backend. He construido sistemas en tiempo real, aplicaciones móviles con React Native y sitios corporativos con Next.js. Antes de eso trabajé varios años con PHP y MySQL.',
  ],
  facts: [
    { label: 'Formación', value: 'Ingeniero en Sistemas' },
    { label: 'Actualmente', value: 'Programador Fullstack en CodingCloud' },
    { label: 'Especialidad', value: 'Plataformas en tiempo real · Frontend en React · Firebase' },
  ],
}

export const experience = [
  {
    period: '2025 — Actualidad',
    role: 'Programador Fullstack',
    company: 'CodingCloud',
    description:
      'Desarrollo de plataformas para clientes. Para DUMAX Smart Tracking he trabajado en la plataforma de gestión de flotas, el backend de rastreo GPS en tiempo real, la app móvil y el sitio corporativo.',
    tech: ['React', 'Vite', 'TypeScript', 'Firebase', 'Node.js', 'Redis', 'React Native', 'Next.js'],
  },
]

export const services = [
  {
    title: 'Plataformas web',
    description: 'Aplicaciones a medida con paneles de gestión, usuarios, roles y datos en tiempo real.',
  },
  {
    title: 'Aplicaciones móviles',
    description: 'Apps multiplataforma con React Native y Expo, conectadas al mismo backend que tu web.',
  },
  {
    title: 'Backends y APIs',
    description: 'APIs con Node.js y Firebase, integraciones con servicios externos y procesamiento en tiempo real.',
  },
  {
    title: 'Sitios corporativos',
    description: 'Presencia profesional para empresas con Next.js: rápidos, bien estructurados y con buen SEO base.',
  },
  {
    title: 'Landing pages',
    description: 'Páginas enfocadas en conversión, ligeras y adaptadas a cualquier dispositivo.',
  },
]

// Ordenados del más reciente al más antiguo.
// `image` es opcional: sin imagen se muestra `diagram` (una lista de pasos del sistema).
export const projects = [
  {
    title: 'Flowi',
    client: 'Proyecto personal',
    category: 'SaaS para negocios',
    period: '2026',
    status: 'En desarrollo',
    image: FlowiPanel,
    gallery: [FlowiGanancias, FlowiMetricas],
    description:
      'Plataforma para pequeños negocios: cada tienda tiene su catálogo público con enlace propio y un panel para gestionar pedidos, pagos, fiados, agenda de citas, inventario y ganancias, con notificaciones push, por correo y WhatsApp.',
    tech: ['React 19', 'Vite', 'Tailwind v4', 'PocketBase', 'Node.js', 'Web Push', 'i18next'],
    url: null,
    urlNote: 'Próximamente',
  },
  {
    title: 'DUMAX Lite',
    client: 'DUMAX Smart Tracking',
    category: 'Plataforma de gestión de flotas',
    period: '2025 — 2026',
    image: DumaxLitePanel,
    gallery: [DumaxLiteMenu],
    description:
      'Plataforma web para monitorear flotas en tiempo real: mapa de unidades, telemetría, alertas, reportes, administración de flotilla y módulos multiempresa.',
    tech: ['React 19', 'Vite', 'TypeScript', 'Tailwind', 'Zustand', 'Firebase', 'Google Maps'],
    url: null,
    urlNote: 'Plataforma privada para clientes',
  },
  {
    title: 'Motor de rastreo en tiempo real',
    client: 'DUMAX Smart Tracking',
    category: 'Backend · Microservicios',
    period: '2025 — 2026',
    image: null,
    diagram: ['Dispositivos GPS', 'Parsers TCP/UDP', 'API de ingesta', 'Redis', 'Socket.IO', 'Firestore'],
    description:
      'Servicios que reciben posiciones y eventos de miles de dispositivos GPS de distintos fabricantes, los procesan en tiempo real (geocercas, comandos, notificaciones) y los transmiten a las aplicaciones por WebSockets.',
    tech: ['Node.js', 'Express', 'Redis', 'Socket.IO', 'Firestore', 'Docker'],
    url: null,
    urlNote: 'Infraestructura interna',
  },
  {
    title: 'DUMAX Tracking App',
    client: 'DUMAX Smart Tracking',
    category: 'Aplicación móvil',
    period: '2025 — 2026',
    image: null,
    diagram: ['Inicio de sesión', 'Mapa en vivo', 'Alertas push', 'Comandos remotos'],
    description:
      'Aplicación móvil para Android e iOS que permite a los clientes seguir sus unidades, recibir notificaciones y operar su flota desde el teléfono.',
    tech: ['React Native', 'Expo', 'Firebase Auth', 'Cloud Messaging'],
    url: null,
    urlNote: 'Disponible para clientes',
  },
  {
    title: 'Sitio corporativo DUMAX',
    client: 'DUMAX Smart Tracking',
    category: 'Sitio corporativo',
    period: '2026',
    image: DumaxWeb,
    description:
      'Sitio institucional de la empresa con catálogo de soluciones, plataforma, hardware e industrias, construido para ser rápido y fácil de desplegar sin dependencias externas.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind v4'],
    url: 'https://dumaxst.com',
  },
  {
    title: 'Tecnocity',
    category: 'E-commerce',
    period: '2023 — 2024',
    image: Tecnocity,
    description: 'Tienda en línea desarrollada en PHP nativo, de la base de datos a la interfaz.',
    tech: ['PHP', 'MySQL', 'Bootstrap', 'CSS'],
    url: null,
    urlNote: 'Proyecto fuera de línea',
  },
  {
    title: 'Sistema de ventas',
    category: 'Sistema web',
    period: '2023',
    image: SistemaVentas,
    description:
      'Sistema para gestionar ventas pensado para pequeños comercios: inventario, registro de ventas y control de usuarios.',
    tech: ['PHP', 'MySQL', 'Tailwind', 'JavaScript'],
    url: 'https://sistemaventas.alwaysdata.net/',
    demo: { user: 'usuario_prueba@gmail.com', pass: 'Usuario' },
  },
  {
    title: 'WiFi Ticket',
    category: 'Landing page',
    period: '2023',
    image: WifiTicket,
    description: 'Landing page comercial para un servicio de venta de tickets de conexión WiFi.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    url: 'https://www.wifitiket.com/',
  },
]
