import { cvContent, type CvContent } from '../data/cv';
import { content, siteMeta } from '../data/site';
import type { Lang } from './types';

export type { Lang };
export { isLang, resolveLang } from './types';

/** Full site content (navigation, sections, projects, services…). */
export function getContent(lang: Lang) {
  return content[lang];
}

/** Online CV content and interface copy, independent from the portfolio. */
export function getCvContent(lang: Lang = 'en'): CvContent {
  return cvContent[lang];
}

/** Page-level metadata (title, description, Open Graph locale…). */
export function getSiteMeta(lang: Lang) {
  return siteMeta[lang];
}
