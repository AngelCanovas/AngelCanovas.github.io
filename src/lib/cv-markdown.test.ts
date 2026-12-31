import { describe, expect, it } from 'vitest';

import { cvContent } from '../data/cv';
import { personal } from '../data/site';
import { buildCvMarkdown, buildLlmsFullCvMarkdown } from './cv-markdown';

describe('buildCvMarkdown', () => {
  it.each(['en', 'es', 'fr'] as const)(
    'renders the complete CV as Markdown in section order (%s)',
    (lang) => {
      const text = buildCvMarkdown(lang);
      const c = cvContent[lang];

      expect(text.startsWith(`# ${personal.fullName} — CV`)).toBe(true);
      expect(text).toContain(c.role);
      expect(text).toContain(personal.x);
      const headings = [
        c.summaryTitle,
        c.highlightsTitle,
        c.experienceTitle,
        c.projectTitle,
        c.skillsTitle,
        c.educationTitle,
        c.certificationsTitle,
        c.languagesTitle,
        c.homeLab.title,
      ];
      const positions = headings.map((heading) => text.indexOf(`## ${heading}`));
      expect(positions.every((position) => position >= 0)).toBe(true);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
      expect(text).toContain('TPS Stats · OpenCode Desktop');
      expect(text).toContain('https://github.com/AngelCanovas/opencode-tps-stats');
      expect(text).not.toMatch(/<[a-z][\s\S]*>/i);
    },
  );

  it('adds the full-CV heading for the llms metadata files', () => {
    expect(buildLlmsFullCvMarkdown('en').startsWith(`# ${personal.fullName} — Full CV`)).toBe(true);
    expect(buildLlmsFullCvMarkdown('es').startsWith(`# ${personal.fullName} — CV completo`)).toBe(
      true,
    );
    expect(buildLlmsFullCvMarkdown('fr').startsWith(`# ${personal.fullName} — CV complet`)).toBe(
      true,
    );
  });

  it('keeps the French B2 update and the project claims in the Markdown copy', () => {
    const en = buildCvMarkdown('en');
    expect(en).toContain('French:** B2');
    expect(en).toContain('59 tests on Node.js 22 and 24');
    const es = buildCvMarkdown('es');
    expect(es).toContain('Francés:** B2');
    expect(es).toContain('59 pruebas en Node.js 22 y 24');
  });
});
