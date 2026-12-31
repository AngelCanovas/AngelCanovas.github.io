import { describe, expect, it } from 'vitest';

import { cvContent } from '../data/cv';
import { personal } from '../data/site';
import { buildAtsText } from './ats-text';

const normalise = (text: string) =>
  text
    .replace(/[—–]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

describe('buildAtsText', () => {
  it.each(['en', 'es', 'fr'] as const)(
    'builds a plain-text CV from the CV source with standard headings and section order (%s)',
    (lang) => {
      const text = buildAtsText(lang);
      const c = cvContent[lang];

      expect(text).toContain(personal.fullName.toUpperCase());
      expect(text).toContain(personal.email);
      expect(text).toContain(personal.x);
      expect(text).toContain(c.role);
      expect(text).toContain(c.workModel);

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
      const positions = headings.map((heading) => text.indexOf(heading.toUpperCase()));
      expect(positions.every((position) => position >= 0)).toBe(true);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));

      for (const job of c.experience) {
        for (const project of job.projects) {
          for (const highlight of project.highlights) expect(text).toContain(normalise(highlight));
        }
      }
      for (const group of c.skillGroups) {
        expect(text).toContain(group.title);
        expect(text).toContain(group.skills[0] ?? group.title);
      }
      expect(text).toContain('TPS Stats - OpenCode Desktop');
      expect(text).toContain('https://github.com/AngelCanovas/opencode-tps-stats');
    },
  );

  it('contains no Markdown, tables, tabs or smart dashes', () => {
    for (const lang of ['en', 'es', 'fr'] as const) {
      const text = buildAtsText(lang);
      expect(text).not.toMatch(/^#/m);
      expect(text).not.toMatch(/\|.*\|/);
      expect(text).not.toContain('\t');
      expect(text).not.toMatch(/[—–]/);
      expect(text).not.toMatch(/^\s*[*+]\s/m);
      expect(text).not.toContain(' - .');
    }
  });

  it('keeps every CV experience and project bullet verbatim (normalised punctuation)', () => {
    for (const lang of ['en', 'es', 'fr'] as const) {
      const text = buildAtsText(lang);
      for (const job of cvContent[lang].experience) {
        for (const project of job.projects) {
          for (const highlight of project.highlights) {
            expect(text).toContain(normalise(highlight));
          }
        }
      }
    }
  });

  it('keeps the updated language and professional facts', () => {
    const es = buildAtsText('es');
    expect(es).toContain('Francés: B2');
    expect(es).not.toContain('B1');
    expect(es).toContain('Implementé la mayoría de las correcciones');
    expect(buildAtsText('en')).toContain('French: B2');
    expect(buildAtsText('fr')).toContain('Français: B2');
  });
});
