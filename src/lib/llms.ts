import { buildLlmsFullCvMarkdown } from './cv-markdown';
import type { Lang } from './types';

/**
 * Render the full CV as plain Markdown (per llmstxt.org) from `src/data/cv.ts`.
 * Emitted as a static file during the build by `src/pages/llms-full.txt.ts`.
 */
export function buildLlmsFullText(lang: Lang = 'en'): string {
  return buildLlmsFullCvMarkdown(lang);
}
