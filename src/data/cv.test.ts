import { describe, expect, it } from 'vitest';

import { cvContent } from './cv';

describe('cvContent', () => {
  it.each(['en', 'es', 'fr'] as const)('has the agreed structure in %s', (lang) => {
    const c = cvContent[lang];
    expect(c.summary).toHaveLength(3);
    expect(c.highlights).toHaveLength(3);
    expect(c.experience).toHaveLength(2);
    expect(c.experience[0].projects).toHaveLength(2);
    expect(c.experience[1].projects).toHaveLength(1);
    expect(c.education).toHaveLength(3);
    expect(c.certifications).toHaveLength(3);
    expect(c.languages).toHaveLength(3);
    expect(c.homeLab.points).toHaveLength(3);
    const skills = c.skillGroups.flatMap((group) => group.skills);
    expect(skills).toHaveLength(25);
    expect(skills).toContain('Linux');
    expect(skills).toContain('PostgreSQL');
    expect(skills).toContain('Docker');
    expect(skills.indexOf('PostgreSQL')).toBeGreaterThan(skills.indexOf('Linux'));
    expect(c.education.some((entry) => /English|Inglés|Anglais/i.test(entry.degree))).toBe(false);
    expect(
      c.languages.find((entry) => /French|Francés|Français/i.test(entry.language))?.level,
    ).toContain('B2');
    expect(
      c.languages.find((entry) => /English|Inglés|Anglais/i.test(entry.language))?.level,
    ).toContain('C1');
  });

  it('keeps the 2027 positioning out of the old multi-role wording', () => {
    const all = JSON.stringify(cvContent);
    expect(all).not.toContain('backend or full-stack');
    expect(all).not.toContain('backend ou full-stack');
    expect(all).not.toContain('Cybersecurity-Trained');
    expect(all).not.toContain('B1');
  });

  it('keeps the security remediation attribution and the LPI figures consistent', () => {
    for (const lang of ['en', 'es', 'fr'] as const) {
      const text = JSON.stringify(cvContent[lang]);
      expect(text).toMatch(/implemented most|Implementé la mayoría|réalisé la majorité/i);
      expect(text).toMatch(/1\.2 million|1,2 M|1,2 million/);
      expect(text).toMatch(/170,000|170\.000|170 000/);
    }
  });

  it('localizes metadata titles and descriptions', () => {
    const titles = new Set((['en', 'es', 'fr'] as const).map((lang) => cvContent[lang].meta.title));
    const descriptions = new Set(
      (['en', 'es', 'fr'] as const).map((lang) => cvContent[lang].meta.description),
    );
    expect(titles.size).toBe(3);
    expect(descriptions.size).toBe(3);
    expect(cvContent.en.meta.title).toContain('Full-Stack Java Engineer');
    expect(cvContent.es.meta.title).toContain('Ingeniero Full-Stack Java');
    expect(cvContent.fr.meta.title).toContain('Ingénieur Full-Stack Java');
  });
});
