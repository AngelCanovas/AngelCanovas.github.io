import type { APIRoute } from 'astro';

import profileImage from '../assets/my-profile-img.webp';
import { cvContent } from '../data/cv';
import { personal } from '../data/site';
import { getContentLastModified } from '../lib/content-date';
import { absoluteUrl } from '../lib/site-url';
import { buildCvPersonSchema } from '../lib/structured-data';

/**
 * Stable machine-readable profile for agents and automation, generated from
 * the online CV source of truth (`src/data/cv.ts`) via the shared schema
 * builder so it stays aligned with the CV page, PDF and plain-text artifacts.
 */
export const GET: APIRoute = () =>
  Response.json(
    {
      ...buildCvPersonSchema({
        lang: 'en',
        url: absoluteUrl('/'),
        image: absoluteUrl(profileImage.src),
      }),
      email: personal.email,
      dateModified: getContentLastModified(),
      workAuthorization: cvContent.en.workModel,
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
        cvMd: {
          en: absoluteUrl('/cv/angel-canovas-cv-en.md'),
          es: absoluteUrl('/cv/angel-canovas-cv-es.md'),
          fr: absoluteUrl('/cv/angel-canovas-cv-fr.md'),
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
