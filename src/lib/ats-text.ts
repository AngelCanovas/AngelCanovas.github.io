import { cvContent } from '../data/cv';
import { personal, tpsStats } from '../data/site';
import type { Lang } from './types';

/**
 * Render the CV as plain text for applicant tracking systems (ATS) and for
 * pasting into application forms. It is built from the same `cv.ts` content
 * as the website, follows the HTML section order, uses standard section
 * headings, contains no tables, columns, icons or Markdown, and keeps every
 * experience bullet verbatim.
 *
 * Emitted as a static file by `src/pages/cv/angel-canovas-cv-<lang>.txt.ts`.
 */
export function buildAtsText(lang: Lang = 'en'): string {
  const c = cvContent[lang];
  const lines: string[] = [];

  lines.push(personal.fullName.toUpperCase());
  lines.push(clean(c.role));
  lines.push(`${clean(c.workModel)} - ${clean(c.location)}`);
  lines.push(`Email: ${personal.email}`);
  lines.push(`LinkedIn: ${personal.linkedin}`);
  lines.push(`GitHub: ${personal.github}`);
  lines.push(`X: ${personal.x}`);
  lines.push('');

  lines.push(clean(c.summaryTitle).toUpperCase());
  for (const paragraph of c.summary) lines.push(clean(paragraph));
  lines.push('');

  lines.push(clean(c.highlightsTitle).toUpperCase());
  for (const highlight of c.highlights) lines.push(`- ${clean(highlight)}`);
  lines.push('');

  lines.push(clean(c.experienceTitle).toUpperCase());
  for (const job of c.experience) {
    lines.push(
      `${clean(job.title)} - ${clean(job.company)}, ${clean(job.location)} - ${clean(job.period)}`,
    );
    if (job.context) lines.push(clean(job.context));
    for (const project of job.projects) {
      lines.push(clean(project.title));
      for (const highlight of project.highlights) lines.push(`- ${clean(highlight)}`);
    }
    if (job.stack.length > 0) {
      lines.push(`${clean(c.ui.stack)}: ${job.stack.join(', ')}`);
    }
    lines.push('');
  }

  lines.push(clean(c.projectTitle).toUpperCase());
  lines.push(`${tpsStats.title} - OpenCode Desktop`);
  lines.push(clean(c.project.summary));
  lines.push(tpsStats.link);
  lines.push('');

  lines.push(clean(c.skillsTitle).toUpperCase());
  for (const group of c.skillGroups) {
    lines.push(`${clean(group.title)}: ${group.skills.join(', ')}`);
  }
  lines.push('');

  lines.push(clean(c.educationTitle).toUpperCase());
  for (const entry of c.education) {
    const detail = entry.detail ? ` ${clean(entry.detail)}.` : '';
    const period = entry.period ? ` - ${clean(entry.period)}` : '';
    lines.push(`- ${clean(entry.degree)} - ${clean(entry.school)}${period}.${detail}`);
  }
  lines.push('');

  lines.push(clean(c.certificationsTitle).toUpperCase());
  for (const certification of c.certifications) lines.push(`- ${clean(certification)}`);
  lines.push('');

  lines.push(clean(c.languagesTitle).toUpperCase());
  for (const { language, level } of c.languages) {
    lines.push(`- ${clean(language)}: ${clean(level)}`);
  }
  lines.push('');

  lines.push(clean(c.homeLab.title).toUpperCase());
  lines.push(clean(c.homeLab.intro));
  for (const point of c.homeLab.points) lines.push(`- ${clean(point)}`);
  lines.push('');

  const text = lines.join('\n').replace(/[—–]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
  return `${text.replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;
}

/** Normalise prose for plain-text ATS output: no smart dashes or typographic marks. */
function clean(text: string): string {
  return text
    .replace(/[—–]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}
