/**
 * Datos por idioma. El español es la fuente principal (src/data/*.json, editable desde Pages CMS).
 * La versión inglesa vive en src/data/en/: si cambias algo en español, actualízalo también allí.
 */
import perfilEs from '../data/perfil.json';
import perfilEn from '../data/en/perfil.json';
import trayEs from '../data/trayectoria.json';
import trayEn from '../data/en/trayectoria.json';
import habEs from '../data/habilidades.json';
import habEn from '../data/en/habilidades.json';
import herrEs from '../data/herramientas.json';
import herrEn from '../data/en/herramientas.json';
import type { Lang } from '../i18n/ui';

export const getPerfil = (lang: Lang = 'es') =>
  (lang === 'en' ? { ...perfilEs, ...perfilEn, about: { ...perfilEs.about, ...perfilEn.about } } : perfilEs) as typeof perfilEs;
export const getTrayectoria = (lang: Lang = 'es') => (lang === 'en' ? trayEn : trayEs) as typeof trayEs;
export const getHabilidades = (lang: Lang = 'es') => (lang === 'en' ? habEn : habEs) as typeof habEs;
export const getHerramientas = (lang: Lang = 'es') => (lang === 'en' ? herrEn : herrEs) as typeof herrEs;
