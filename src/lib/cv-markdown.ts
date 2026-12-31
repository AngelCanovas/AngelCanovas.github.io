import { cvContent } from '../data/cv';
import { personal, tpsStats } from '../data/site';
import type { Lang } from './types';
import { siteUrl } from './site-url';

const FULL_CV_TITLES: Record<Lang, string> = {
  en: 'Full CV',
  es: 'CV completo',
  fr: 'CV complet',
};

/**
 * Render the online CV as clean Markdown from `src/data/cv.ts`. Used for the
 * copy-Markdown artifact and for the `llms-full` metadata files so every CV
 * surface shares one source of truth.
 */
export function buildCvMarkdown(lang: Lang = 'en', options: { title?: string } = {}): string {
  const c = cvContent[lang];
  const lines: string[] = [];

  lines.push(`# ${options.title ?? `${personal.fullName} — CV`}`, '');
  lines.push(`> ${c.role} · ${c.workModel} · ${c.location}`, '');
  lines.push(`- Email: ${personal.email}`);
  lines.push(`- LinkedIn: ${personal.linkedin}`);
  lines.push(`- GitHub: ${personal.github}`);
  lines.push(`- X: ${personal.x}`);
  lines.push(`- Website: ${siteUrl}`);
  lines.push('');

  lines.push(`## ${c.summaryTitle}`, '');
  for (const paragraph of c.summary) lines.push(paragraph, '');

  lines.push(`## ${c.highlightsTitle}`, '');
  lines.push(...c.highlights.map((highlight) => `- ${highlight}`), '');

  lines.push(`## ${c.experienceTitle}`, '');
  for (const job of c.experience) {
    lines.push(`### ${job.title} — ${job.company}, ${job.location} — ${job.period}`, '');
    if (job.context) lines.push(job.context, '');
    for (const project of job.projects) {
      lines.push(`#### ${project.title}`, '');
      lines.push(...project.highlights.map((highlight) => `- ${highlight}`), '');
    }
    if (job.stack.length > 0) lines.push(`${c.ui.stack}: ${job.stack.join(', ')}.`, '');
    lines.push('');
  }

  lines.push(`## ${c.projectTitle}`, '');
  lines.push(`### ${tpsStats.title} · OpenCode Desktop`, '');
  lines.push(c.project.summary, '');
  lines.push(`- ${tpsStats.link}`, '');

  lines.push(`## ${c.skillsTitle}`, '');
  for (const group of c.skillGroups) {
    lines.push(`- **${group.title}:** ${group.skills.join(' · ')}`);
  }
  lines.push('');

  lines.push(`## ${c.educationTitle}`, '');
  for (const entry of c.education) {
    const period = entry.period ? ` — ${entry.period}` : '';
    const detail = entry.detail ? ` ${entry.detail}.` : '';
    lines.push(`- ${entry.degree} — ${entry.school}${period}.${detail}`);
  }
  lines.push('');

  lines.push(`## ${c.certificationsTitle}`, '');
  lines.push(...c.certifications.map((certification) => `- ${certification}`), '');

  lines.push(`## ${c.languagesTitle}`, '');
  lines.push(...c.languages.map(({ language, level }) => `- **${language}:** ${level}`), '');

  lines.push(`## ${c.homeLab.title}`, '');
  lines.push(c.homeLab.intro, '');
  lines.push(...c.homeLab.points.map((point) => `- ${point}`), '');

  return `${lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd()}\n`;
}

/** Full CV Markdown used by the `llms-full` metadata files. */
export function buildLlmsFullCvMarkdown(lang: Lang = 'en'): string {
  return buildCvMarkdown(lang, {
    title: `${personal.fullName} — ${FULL_CV_TITLES[lang]}`,
  });
}
