import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Los archivos viven en una carpeta por idioma:
 *   src/content/proyectos/es/euroverse.md  →  /proyectos/euroverse
 *   src/content/proyectos/en/euroverse.md  →  /en/projects/euroverse (futuro)
 */

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Naturaleza del proyecto: se muestra como etiqueta.
    type: z.enum(['personal', 'academico', 'conceptual', 'profesional']),
    // Estado opcional: si no se indica, no se muestra.
    status: z.enum(['en-curso', 'en-desarrollo', 'finalizado']).optional(),
    year: z.string().optional(),
    role: z.string().optional(),
    // IDs de src/data/habilidades.json
    skills: z.array(z.string()).default([]),
    // Áreas que abarca el proyecto
    scope: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    challenge: z.string().optional(),
    process: z
      .array(z.object({ title: z.string(), text: z.string() }))
      .default([]),
    // Solo resultados reales. Si está vacío, la sección no aparece.
    results: z.array(z.string()).default([]),
    learnings: z.string().optional(),
    // Imagen de portada (ruta en /uploads). Si no hay, se genera una portada tipográfica.
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    tone: z.enum(['navy', 'paper', 'violet', 'ink', 'lavender']).default('navy'),
    gallery: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }))
      .default([]),
    link: z.string().optional(),
    // ID(s) de cuentas de src/data/redes.json, separados por comas, para mostrar en el caso
    social: z.string().optional(),
    // Usuario de X (sin @) para mostrar sus últimas publicaciones
    x: z.string().optional(),
    // Enlaces a vídeos de TikTok para mostrar en el caso
    tiktoks: z.array(z.string()).default([]),
    // Diapositivas propias del carrusel (imagen o vídeo vertical + texto). Se añaden a las automáticas.
    slides: z
      .array(z.object({ title: z.string().optional(), text: z.string().optional(), media: z.string().optional(), alt: z.string().optional() }))
      .default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    draft: z.boolean().default(false),
    seoDescription: z.string().optional(),
  }),
});

const ideas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ideas' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/**
 * Páginas privadas para agencias: /para/<nombre>.
 * No aparecen en el menú, ni en Google, ni en el sitemap. Solo las ve quien tiene el enlace.
 */
const agencias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/agencias' }),
  schema: z.object({
    agency: z.string(),
    contact: z.string().optional(),
    intro: z.string(),
    why: z.string(),
    ideas: z.array(z.object({ title: z.string(), text: z.string(), format: z.string().optional() })).default([]),
    projects: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/**
 * Recursos: plantillas, guías y demás para descargar (gratis) o comprar (enlace externo de pago).
 */
const recursos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recursos' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.string().default('Plantilla'),
    format: z.string().optional(),
    // 0 = gratis. Si tiene precio, `url` debe ser el enlace de pago (Lemon Squeezy, Gumroad, Stripe…).
    price: z.number().default(0),
    // Archivo descargable en /uploads/recursos (para los gratis).
    file: z.string().optional(),
    // Enlace externo: plantilla de Notion/Canva para duplicar o página de pago.
    url: z.string().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    includes: z.array(z.string()).default([]),
    status: z.enum(['disponible', 'proximamente']).default('disponible'),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { proyectos, ideas, agencias, recursos };
