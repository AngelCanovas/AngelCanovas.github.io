import type { APIRoute } from 'astro';

import { buildLlmsFullText } from '../lib/llms';

/** Static build artifact: dist/llms-full-fr.txt, generated from `site.ts`. */
export const GET: APIRoute = () =>
  new Response(buildLlmsFullText('fr'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
