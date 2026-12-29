import { expect, test } from '@playwright/test';
import { JSDOM } from 'jsdom';
import { personal } from '../src/data/site';
import { getContent, getSiteMeta, type Lang } from '../src/lib/i18n';
import { withBase } from '../src/lib/base-path';

const siteUrl = 'https://angelcanovas.github.io';
const absoluteUrl = (path: string) => new URL(withBase(path, '/'), siteUrl).href;
const ogImageFor = (lang: string) =>
  absoluteUrl(
    lang === 'es' ? '/og-image-es.jpg' : lang === 'fr' ? '/og-image-fr.jpg' : '/og-image.jpg',
  );

type SchemaNode = Record<string, unknown>;

function schemaObjects(value: unknown): SchemaNode[] {
  if (Array.isArray(value)) return value.flatMap(schemaObjects);
  if (value === null || typeof value !== 'object') return [];
  return [value as SchemaNode, ...Object.values(value).flatMap(schemaObjects)];
}

function hasSchemaType(node: SchemaNode, type: string): boolean {
  const types = [node['@type']].flat();
  return types.includes(type);
}

const routes = [
  {
    path: '/',
    lang: 'en',
    ...getSiteMeta('en'),
    alternateEn: '/',
    alternateEs: '/es/',
    alternateFr: '/fr/',
    types: ['ProfilePage', 'WebSite'],
    profiles: 1,
    robots: 'index, follow',
  },
  {
    path: '/es/',
    lang: 'es',
    ...getSiteMeta('es'),
    alternateEn: '/',
    alternateEs: '/es/',
    alternateFr: '/fr/',
    types: ['ProfilePage', 'WebSite'],
    profiles: 1,
    robots: 'index, follow',
  },
  {
    path: '/fr/',
    lang: 'fr',
    ...getSiteMeta('fr'),
    alternateEn: '/',
    alternateEs: '/es/',
    alternateFr: '/fr/',
    types: ['ProfilePage', 'WebSite'],
    profiles: 1,
    robots: 'index, follow',
  },
  {
    path: '/cv/',
    lang: 'en',
    title: 'Angel Cánovas Mula — Full-Stack Java Engineer (Online CV)',
    description:
      'CV of Angel Cánovas Mula, Full-Stack Java Engineer: Spring Boot, Angular and secure development. 5+ years at Capgemini. Open to remote (EU) or hybrid (Spain).',
    alternateEn: '/cv/',
    alternateEs: '/cv/es/',
    alternateFr: '/cv/fr/',
    types: ['ProfilePage'],
    profiles: 1,
    robots: 'index, follow',
  },
  {
    path: '/cv/es/',
    lang: 'es',
    title: 'Angel Cánovas Mula — Ingeniero Full-Stack Java (CV online)',
    description:
      'CV de Angel Cánovas Mula, ingeniero Full-Stack Java: Spring Boot, Angular y desarrollo seguro. Más de 5 años en Capgemini. Remoto (UE) o híbrido (España).',
    alternateEn: '/cv/',
    alternateEs: '/cv/es/',
    alternateFr: '/cv/fr/',
    types: ['ProfilePage'],
    profiles: 1,
    robots: 'index, follow',
  },
  {
    path: '/cv/fr/',
    lang: 'fr',
    title: 'Angel Cánovas Mula — Ingénieur Full-Stack Java (CV en ligne)',
    description:
      "CV d'Angel Cánovas Mula, ingénieur Full-Stack Java : Spring Boot, Angular et développement sécurisé. Plus de 5 ans chez Capgemini. Télétravail (UE) ou hybride (Espagne).",
    alternateEn: '/cv/',
    alternateEs: '/cv/es/',
    alternateFr: '/cv/fr/',
    types: ['ProfilePage'],
    profiles: 1,
    robots: 'index, follow',
  },
  {
    path: '/404.html',
    lang: 'en',
    title: '404 — Angel Cánovas Mula',
    description:
      "Page not found. La página que buscas no existe o se ha movido. La page que vous recherchez n'existe pas ou a été déplacée.",
    alternateEn: '/',
    alternateEs: '/es/',
    alternateFr: '/fr/',
    types: [],
    profiles: 0,
    robots: 'noindex, follow',
  },
] satisfies {
  path: string;
  lang: Lang;
  title: string;
  description: string;
  alternateEn: string;
  alternateEs: string;
  alternateFr: string;
  types: string[];
  profiles: number;
  robots: string;
}[];

for (const route of routes) {
  test(`${route.path} serves coherent metadata and only its authorized profile schema`, async ({
    request,
  }) => {
    const response = await request.get(route.path);
    expect(response.ok()).toBe(true);
    const dom = new JSDOM(await response.text());

    try {
      const document = dom.window.document as Document;
      const canonical = absoluteUrl(route.path);
      const meta = getSiteMeta(route.lang);
      const attribute = (selector: string, name: string) => {
        const elements = document.head.querySelectorAll(selector);
        expect(elements.length, selector).toBe(1);
        return elements[0].getAttribute(name);
      };
      const content = (selector: string) => attribute(selector, 'content');

      expect(document.documentElement.lang).toBe(meta.htmlLang);
      expect(document.head.querySelectorAll('title').length).toBe(1);
      expect(document.title).toBe(route.title);
      expect(content('meta[name="description"]')).toBe(route.description);
      expect(content('meta[name="robots"]')).toBe(route.robots);
      expect(attribute('link[rel="canonical"]', 'href')).toBe(canonical);
      expect(document.head.querySelectorAll('link[hreflang]').length).toBe(4);
      for (const [lang, path] of [
        ['en', route.alternateEn],
        ['es', route.alternateEs],
        ['fr', route.alternateFr],
        ['x-default', route.alternateEn],
      ]) {
        expect(attribute(`link[rel="alternate"][hreflang="${lang}"]`, 'href')).toBe(
          absoluteUrl(path),
        );
      }

      expect(content('meta[property="og:title"]')).toBe(route.title);
      expect(content('meta[property="og:description"]')).toBe(route.description);
      expect(content('meta[property="og:url"]')).toBe(canonical);
      expect(content('meta[property="og:locale"]')).toBe(meta.ogLocale);
      expect(content('meta[property="og:image"]')).toBe(ogImageFor(route.lang));
      expect(content('meta[property="og:image:type"]')).toBe('image/jpeg');
      expect(attribute('link[type="application/json"]', 'href')).toBe(absoluteUrl('/profile.json'));
      expect(content('meta[name="twitter:image:alt"]')).toBeTruthy();
      expect(content('meta[property="og:image:width"]')).toBe('1200');
      expect(content('meta[property="og:image:height"]')).toBe('630');
      expect(content('meta[name="twitter:card"]')).toBe('summary_large_image');
      expect(content('meta[name="twitter:title"]')).toBe(route.title);
      expect(content('meta[name="twitter:description"]')).toBe(route.description);
      expect(content('meta[name="twitter:image"]')).toBe(ogImageFor(route.lang));

      const schemas = Array.from(
        document.querySelectorAll('script[type="application/ld+json"]'),
      ).map((script) => JSON.parse(script.textContent ?? '') as SchemaNode);
      const nodes = schemaObjects(schemas);
      const profiles = schemas.filter((schema) => schema['@type'] === 'ProfilePage');
      expect(profiles.length).toBe(route.profiles);
      expect(schemas.map((schema) => schema['@type']).sort()).toEqual([...route.types].sort());
      expect(nodes.filter((node) => hasSchemaType(node, 'ProfilePage')).length).toBe(
        route.profiles,
      );
      expect(nodes.filter((node) => hasSchemaType(node, 'Person')).length).toBe(route.profiles);

      for (const profile of profiles) {
        expect(profile['@context']).toBe('https://schema.org');
        expect(profile['@id']).toBe(`${canonical}#profile`);
        expect(profile.url).toBe(canonical);
        expect(profile.inLanguage).toBe(route.lang);
        const person = profile.mainEntity as SchemaNode;
        expect(person['@type']).toBe('Person');
        expect(person['@context']).toBeUndefined();
        expect(person['@id']).toBe(`${siteUrl}/#person`);
        expect(person.url).toBe(`${siteUrl}/`);
        expect(person.name).toBe(personal.fullName);
        expect(person.jobTitle).toBe(getContent(route.lang).about.role);
        expect(person.image).toMatch(/\/_astro\/my-profile-img\.[^/]+\.webp$/);
      }

      for (const website of schemas.filter((schema) => schema['@type'] === 'WebSite')) {
        expect(website['@context']).toBe('https://schema.org');
        expect(website.url).toBe(`${siteUrl}/`);
        expect(website.name).toBe(personal.fullName);
        expect(website.inLanguage).toEqual(['en', 'es', 'fr']);
      }

      for (const key of [
        'experienceRequirements',
        'monthsOfExperience',
        'telephone',
        'birthDate',
      ]) {
        expect(nodes.filter((node) => Object.hasOwn(node, key)).length, key).toBe(0);
      }
    } finally {
      dom.window.close();
    }
  });
}
