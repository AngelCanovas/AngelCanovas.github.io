import { describe, expect, it } from 'vitest';

import { cvContent } from '../data/cv';
import { personal } from '../data/site';
import { buildLlmsFullText } from './llms';

const en = buildLlmsFullText('en');
const es = buildLlmsFullText('es');
const fr = buildLlmsFullText('fr');

describe('buildLlmsFullText', () => {
  it('starts with the full name as a top-level heading and has tidy Markdown', () => {
    expect(en.startsWith(`# ${personal.fullName} — Full CV`)).toBe(true);
    expect(es.startsWith(`# ${personal.fullName} — CV completo`)).toBe(true);
    expect(fr.startsWith(`# ${personal.fullName} — CV complet`)).toBe(true);
    for (const text of [en, es, fr]) {
      expect(text.endsWith('\n')).toBe(true);
      expect(text).not.toMatch(/\n{3,}/);
      expect(text.endsWith('\n\n')).toBe(false);
    }
  });

  it('includes every experience job, project and bullet from the CV source', () => {
    for (const job of cvContent.en.experience) {
      expect(en).toContain(job.title);
      expect(en).toContain(job.company);
      for (const project of job.projects) {
        expect(en).toContain(project.title);
        for (const highlight of project.highlights) expect(en).toContain(highlight);
      }
    }
  });

  it('includes education, certifications, languages, skill groups and home lab', () => {
    for (const entry of cvContent.en.education) expect(en).toContain(entry.degree);
    for (const certification of cvContent.en.certifications) expect(en).toContain(certification);
    for (const { language } of cvContent.en.languages) expect(en).toContain(language);
    for (const group of cvContent.en.skillGroups) {
      expect(en).toContain(group.title);
      expect(en).toContain(group.skills[0] ?? group.title);
    }
    expect(en).toContain(cvContent.en.homeLab.title);
    expect(en).toContain('TPS Stats');
    expect(en).toContain('French:** B2');
  });

  it('includes contact channels including X, the website and the CV project link', () => {
    expect(en).toContain(personal.email);
    expect(en).toContain(personal.github);
    expect(en).toContain(personal.linkedin);
    expect(en).toContain(personal.x);
    expect(en).toContain('- Website: https://angelcanovas.github.io');
    expect(en).toContain('https://github.com/AngelCanovas/opencode-tps-stats');
  });

  it('renders Spanish and French from their localized CV content', () => {
    expect(es).toContain('## Resumen profesional');
    expect(es).toContain('## Experiencia profesional');
    expect(es).toContain('## Formación');
    expect(es).toContain('**Francés:** B2');
    expect(fr).toContain('## Résumé professionnel');
    expect(fr).toContain('## Expérience professionnelle');
    expect(fr).toContain('## Formation');
    expect(fr).toContain('**Français:** B2');
  });
});
