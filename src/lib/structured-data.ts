import { personal } from '../data/site';
import { splitPeriod } from './format';
import { getContent } from './i18n';
import type { Lang } from './types';

export interface PersonSchemaInput {
  lang: Lang;
  url: string;
  /** Absolute URL of the profile image. */
  image: string;
}

interface ProfilePageSchemaInput extends PersonSchemaInput {
  personUrl: string;
  dateModified?: string;
}

interface PersonLanguage {
  '@type': 'Language';
  name: string;
  alternateName: string;
  description: string;
}

const MAX_SKILLS = 14;
/** Balanced picks across skill groups, so security/tooling are not crowded out. */
const PREFERRED_SKILLS = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'JPA/Hibernate',
  'REST APIs',
  'Angular',
  'SQL',
  'IBM DB2',
  'Thymeleaf',
  'Liquibase',
  'SAML2',
  'Docker',
  'Linux',
  'Scrum',
] as const;

function selectSkills(allSkills: readonly string[]): string[] {
  const picked: string[] = PREFERRED_SKILLS.filter((skill) => allSkills.includes(skill));
  for (const skill of allSkills) {
    if (picked.length >= MAX_SKILLS) break;
    if (!picked.includes(skill)) picked.push(skill);
  }
  return picked.slice(0, MAX_SKILLS);
}
const CREDENTIAL_SEPARATOR = ' — ';

const LANGUAGE_CODES: Record<string, string> = {
  Spanish: 'es',
  Español: 'es',
  Espagnol: 'es',
  English: 'en',
  Inglés: 'en',
  Anglais: 'en',
  French: 'fr',
  Francés: 'fr',
  Français: 'fr',
};

/**
 * The current employer is the job with an open-ended period ("present",
 * "actualidad" or "aujourd'hui"), not simply the first entry: reordering the
 * CV must not declare a past employer.
 */
export function currentEmployer(
  experience: ReadonlyArray<{ readonly company: string; readonly period: string }>,
): { '@type': 'Organization'; name: string; url?: string } | undefined {
  const job = experience.find((entry) =>
    /present|actual|aujourd/i.test(splitPeriod(entry.period).end),
  );
  if (!job) return undefined;
  const url = personal.companyUrls[job.company as keyof typeof personal.companyUrls];
  return {
    '@type': 'Organization',
    name: job.company,
    ...(url ? { url } : {}),
  };
}

export function buildPersonSchema({ lang, url, image }: PersonSchemaInput) {
  const content = getContent(lang);
  const { about, resume, skills } = content;

  const allSkills = [...new Set(skills.groups.flatMap((group) => group.skills))];
  const pickedSkills = selectSkills(allSkills);
  const schools = [...new Set(resume.education.map((entry) => entry.school))];

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#person`,
    name: personal.fullName,
    alternateName: personal.name,
    url,
    image,
    email: personal.email,
    description: about.summary,
    jobTitle: about.role,
    address: {
      '@type': 'PostalAddress',
      addressLocality: personal.address.locality,
      addressRegion: personal.address.region,
      addressCountry: personal.address.country,
    },
    knowsLanguage: resume.languages.map((entry): PersonLanguage => ({
      '@type': 'Language',
      name: entry.language,
      alternateName: LANGUAGE_CODES[entry.language] ?? '',
      description: entry.level.split(CREDENTIAL_SEPARATOR)[0] ?? entry.level,
    })),
    worksFor: currentEmployer(resume.experience),
    hasOccupation: {
      '@type': 'Occupation',
      name: about.role,
      occupationalCategory: 'Software and applications developers and analysts (ISCO-08 2512)',
      skills: pickedSkills,
    },
    alumniOf: schools.map((name) => ({ '@type': 'EducationalOrganization', name })),
    hasCredential: resume.certifications.map((certification) => {
      const [name = certification, issuer = ''] = certification.split(CREDENTIAL_SEPARATOR);
      return {
        '@type': 'EducationalOccupationalCredential',
        name,
        ...(issuer ? { recognizedBy: { '@type': 'Organization', name: issuer } } : {}),
      };
    }),
    sameAs: [personal.github, personal.linkedin],
    knowsAbout: pickedSkills,
  } as const;
}

export function buildProfilePageSchema({
  lang,
  url,
  personUrl,
  image,
  dateModified,
}: ProfilePageSchemaInput) {
  const { '@context': context, ...person } = buildPersonSchema({ lang, url: personUrl, image });
  return {
    '@context': context,
    '@type': 'ProfilePage',
    '@id': `${url}#profile`,
    url,
    inLanguage: lang,
    ...(dateModified ? { dateModified } : {}),
    mainEntity: person,
  } as const;
}

/** `schema.org/WebSite` node for the home page, declared in both site languages. */
export function buildWebSiteSchema({ url, name }: { url: string; name: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url,
    inLanguage: ['en', 'es', 'fr'],
  } as const;
}
