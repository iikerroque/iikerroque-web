# Portfolio de Iker Roque

Web personal hecha con [Astro](https://astro.build). Gratis, sin anuncios y con la identidad visual completa.
Dirección prevista: **https://ikerroque.pages.dev** (Cloudflare Pages).

## Publicar la web (una sola vez, unos 5 minutos)

1. Crea una cuenta gratuita en <https://dash.cloudflare.com/sign-up>.
2. En el menú: **Workers & Pages → Create → Pages → Connect to Git**.
3. Conecta tu cuenta de GitHub y elige el repositorio **iikerroque-web**.
4. Configuración:
   - **Project name:** `ikerroque` (de aquí sale la dirección `ikerroque.pages.dev`; si está cogido, elige otro y avísame para actualizarlo en la web)
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. **Save and Deploy**. En 1–2 minutos la web está en `https://ikerroque.pages.dev`.

A partir de ahí, cada cambio (tuyo desde Pages CMS o de Claude Code) se publica solo en 1–2 minutos.

## Editar sin código (Pages CMS)

Entra en <https://app.pagescms.org> con GitHub y abre **iikerroque-web**:

| Sección | Qué puedes hacer |
|---|---|
| **Proyectos** | Textos, portada, galería y **diapositivas del carrusel** (imágenes o vídeos verticales 4:5, unos 1080 × 1350 px) |
| **Ideas (blog)** | Escribir artículos. Desmarca *Borrador* para publicarlos |
| **Perfil y enlaces** | Email, redes, foto y **vídeo de presentación** (MP4 vertical, corto, < 10 MB) |
| **Experiencia y formación** | El CV digital |
| **Habilidades** | Áreas y herramientas |
| **Páginas para agencias** | Páginas privadas personalizadas (ver abajo) |

Lo que aparece en la web resaltado en violeta está **pendiente de completar**: es texto entre `[corchetes]`.

## Novedades del portfolio

- **Casos en carrusel.** Cada proyecto se cuenta como un carrusel de redes: portada, reto, qué hice, proceso, tus diapositivas y un cierre. En móvil se pasa con el dedo.
- **«Pon a prueba mis ideas»** (`/reto`). Quien visita la web te propone una marca y tú le envías 3 ideas en 48 h. El formulario abre su correo con el mensaje ya escrito para ti (no necesita servidor).
- **Caso «Marca personal».** Tu identidad como caso de estudio.
- **Vídeo de presentación.** Aparece en la portada en cuanto lo subas en *Perfil*.
- **Páginas privadas para agencias** (`/para/nombre-agencia`). No salen en el menú, ni en Google, ni en el sitemap.

### Cómo crear una página para una agencia
1. En Pages CMS → **Páginas para agencias → Añadir** (o duplica `src/content/agencias/ejemplo.md`).
2. Rellena el nombre de la agencia, un saludo, por qué te interesa y 2–3 ideas para ellos o para uno de sus clientes.
3. Desmarca **Borrador** y guarda.
4. Envía el enlace `https://ikerroque.pages.dev/para/nombre-del-archivo` en tu correo o mensaje de LinkedIn.

## Estructura

```
src/content/proyectos/es/   ← un archivo por proyecto = una página y un carrusel
src/content/ideas/es/       ← artículos del blog
src/content/agencias/       ← páginas privadas para agencias
src/data/                   ← perfil, trayectoria (CV) y habilidades
src/pages/                  ← páginas de la web (reto, para/[agencia]…)
public/uploads/             ← imágenes y vídeos subidos
docs/identidad/             ← manual de identidad visual
wordpress/                  ← versión alternativa para WordPress.com (no se usa en esta web)
```

## Desarrollo local (Claude Code)

```bash
npm install
npm run dev       # http://localhost:4321  (muestra también los borradores)
npm run build     # genera /dist
```

## Dominio propio (opcional, más adelante)

Si compras un dominio (p. ej. `ikerroque.com`, ~10 €/año), se conecta en Cloudflare Pages → **Custom domains**. Después cambia `site` en `astro.config.mjs` y la URL de `public/robots.txt`.

## Copias de seguridad

Todo el contenido vive en este repositorio de GitHub, con el historial de cada cambio.
