import { describe, expect, it } from 'vitest';

import { cvMarkdownHref, cvPageHref, cvPdfHref, cvTextHref, homeHref, localeTag } from './routes';

describe('localized routes', () => {
  it('maps every language to its page, PDF, text and Markdown paths', () => {
    expect(homeHref('en')).toBe('/');
    expect(homeHref('es')).toBe('/es/');
    expect(cvPageHref('en')).toBe('/cv/');
    expect(cvPageHref('es')).toBe('/cv/es/');
    expect(cvPdfHref('en')).toBe('/cv/angel-canovas-cv-en.pdf');
    expect(cvPdfHref('es')).toBe('/cv/angel-canovas-cv-es.pdf');
    expect(cvTextHref('en')).toBe('/cv/angel-canovas-cv-en.txt');
    expect(cvTextHref('es')).toBe('/cv/angel-canovas-cv-es.txt');
    expect(cvMarkdownHref('en')).toBe('/cv/angel-canovas-cv-en.md');
    expect(cvMarkdownHref('es')).toBe('/cv/angel-canovas-cv-es.md');
    expect(cvMarkdownHref('fr')).toBe('/cv/angel-canovas-cv-fr.md');
  });

  it('maps every language to its number-formatting locale', () => {
    expect(localeTag('en')).toBe('en-US');
    expect(localeTag('es')).toBe('es-ES');
    expect(localeTag('fr')).toBe('fr-FR');
  });
});
