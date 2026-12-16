/**
 * Textos de interfaz y rutas por idioma.
 * Inglés: textos aquí y en src/data/en/, proyectos en src/content/proyectos/en/ y páginas en src/pages/en/
 * (cada una reutiliza la página española, que adapta sus textos según el idioma de la URL).
 */
export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const routes = {
  es: {
    home: '/',
    about: '/sobre-mi',
    projects: '/proyectos',
    skills: '/habilidades',
    cv: '/trayectoria',
    ideas: '/ideas',
    resources: '/recursos',
    contact: '/contacto',
    challenge: '/reto',
    mediakit: '/generador-media-kit',
  },
  en: {
    home: '/en',
    about: '/en/about',
    projects: '/en/projects',
    skills: '/en/skills',
    cv: '/en/experience',
    ideas: '/en/ideas',
    resources: '/en/resources',
    contact: '/en/contact',
    challenge: '/en/challenge',
    mediakit: '/en/media-kit-generator',
  },
} as const;

export const ui = {
  es: {
    'nav.about': 'Sobre mí',
    'nav.projects': 'Proyectos',
    'nav.skills': 'Habilidades',
    'nav.cv': 'Trayectoria',
    'nav.ideas': 'Ideas',
    'nav.resources': 'Recursos',
    'nav.contact': 'Contacto',
    'nav.menu': 'Menú',
    'nav.close': 'Cerrar',
    'skip': 'Saltar al contenido',
    'type.personal': 'Proyecto personal',
    'type.academico': 'Proyecto académico',
    'type.conceptual': 'Proyecto conceptual',
    'type.profesional': 'Proyecto profesional',
    'status.en-curso': 'En curso',
    'status.en-desarrollo': 'En desarrollo',
    'status.finalizado': 'Finalizado',
    'project.view': 'Ver proyecto',
    'project.all': 'Todos los proyectos',
    'project.next': 'Siguiente proyecto',
    'project.role': 'Rol',
    'project.year': 'Año',
    'project.type': 'Tipo',
    'project.tools': 'Herramientas',
    'project.scope': 'Alcance',
    'project.challenge': 'El reto',
    'project.process': 'Proceso',
    'project.results': 'Resultados',
    'project.learnings': 'Aprendizajes',
    'project.skills': 'Habilidades aplicadas',
    'project.link': 'Visitar proyecto',
    'filter.all': 'Todos',
    'footer.cta': '¿Hablamos?',
    'footer.lead': '',
    'footer.rights': 'Todos los derechos reservados.',
    'contact.copy': 'Copiar email',
    'contact.copied': 'Copiado',
    'ideas.read': 'Leer',
    'ideas.empty': 'Las primeras ideas están en camino.',
    'cv.print': 'Descargar como PDF',
  },
  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.cv': 'Experience',
    'nav.ideas': 'Ideas',
    'nav.resources': 'Resources',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'skip': 'Skip to content',
    'type.personal': 'Personal project',
    'type.academico': 'Academic project',
    'type.conceptual': 'Concept project',
    'type.profesional': 'Professional project',
    'status.en-curso': 'Ongoing',
    'status.en-desarrollo': 'In progress',
    'status.finalizado': 'Completed',
    'project.view': 'View project',
    'project.all': 'All projects',
    'project.next': 'Next project',
    'project.role': 'Role',
    'project.year': 'Year',
    'project.type': 'Type',
    'project.tools': 'Tools',
    'project.scope': 'Scope',
    'project.challenge': 'The challenge',
    'project.process': 'Process',
    'project.results': 'Results',
    'project.learnings': 'Learnings',
    'project.skills': 'Skills applied',
    'project.link': 'Visit project',
    'filter.all': 'All',
    'footer.cta': "Let's talk",
    'footer.lead': '',
    'footer.rights': 'All rights reserved.',
    'contact.copy': 'Copy email',
    'contact.copied': 'Copied',
    'ideas.read': 'Read',
    'ideas.empty': 'First ideas coming soon.',
    'cv.print': 'Download as PDF',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

export function useTranslations(lang: Lang = defaultLang) {
  return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first in languages ? (first as Lang) : defaultLang;
}

/** Página equivalente en el otro idioma (si no existe, la portada). */
export function altPath(pathname: string, to: Lang): string {
  const path = pathname.replace(/\/$/, '') || '/';
  const from: Lang = to === 'es' ? 'en' : 'es';
  const keys = ['about', 'projects', 'skills', 'cv', 'contact', 'challenge', 'mediakit'] as const;
  if (path === routes[from].home) return routes[to].home;
  for (const k of keys) {
    const base = routes[from][k];
    if (path === base) return routes[to][k];
    if (k === 'projects' && path.startsWith(base + '/')) return routes[to][k] + path.slice(base.length);
  }
  return routes[to].home;
}
