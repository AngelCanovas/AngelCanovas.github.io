import type { APIRoute } from 'astro';

import { buildCvMarkdown } from '../../lib/cv-markdown';

/** Static build artifact: dist/cv/angel-canovas-cv-en.md (clean Markdown copy). */
export const GET: APIRoute = () =>
  new Response(buildCvMarkdown('en'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
