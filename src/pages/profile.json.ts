import type { APIRoute } from 'astro';

import profileImage from '../assets/my-profile-img.webp';
import { content, personal } from '../data/site';
import { getContentLastModified } from '../lib/content-date';
import { absoluteUrl } from '../lib/site-url';
import { buildPersonSchema } from '../lib/structured-data';

/**
 * Stable machine-readable profile for agents and automation, generated from
 * the same content as the website. Kept in sync by construction: everything
 * below derives from `site.ts` via the shared schema builder.
 */
export const GET: APIRoute = () =>
  Response.json(
    {
      ...buildPersonSchema({
        lang: 'en',
        url: absoluteUrl('/'),
        image: absoluteUrl(profileImage.src),
      }),
      email: personal.email,
      dateModified: getContentLastModified(),
      workAuthorization: content.en.about.workModel,
      links: {
        cvHtml: {
          en: absoluteUrl('/cv/'),
          es: absoluteUrl('/cv/es/'),
          fr: absoluteUrl('/cv/fr/'),
        },
        cvPdf: {
          en: absoluteUrl('/cv/angel-canovas-cv-en.pdf'),
          es: absoluteUrl('/cv/angel-canovas-cv-es.pdf'),
          fr: absoluteUrl('/cv/angel-canovas-cv-fr.pdf'),
        },
        cvTxt: {
          en: absoluteUrl('/cv/angel-canovas-cv-en.txt'),
          es: absoluteUrl('/cv/angel-canovas-cv-es.txt'),
          fr: absoluteUrl('/cv/angel-canovas-cv-fr.txt'),
        },
        llmsFull: {
          en: absoluteUrl('/llms-full.txt'),
          es: absoluteUrl('/llms-full-es.txt'),
          fr: absoluteUrl('/llms-full-fr.txt'),
        },
      },
    },
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
