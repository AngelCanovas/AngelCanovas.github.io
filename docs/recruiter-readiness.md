# Recruiter readiness

This document records why the site publishes a plain-text CV and how it stays in
sync with the portfolio. It is the implementation note for the changes derived
from the job-search research summarised in `~/cv/GUIA-ALIFEAFTERLAYOFF.md`.

## Plain-text CV for ATS

Applicant tracking systems (ATS) parse PDFs with varying success. Recruiters and
candidates still need a clean, copy-pasteable version for application forms and
for keyword matching. The site therefore emits:

- `/cv/angel-canovas-cv-en.txt`
- `/cv/angel-canovas-cv-es.txt`
- `/cv/angel-canovas-cv-fr.txt`

All three are generated at build time from the same `src/data/site.ts` content used
by the HTML CV and the PDF. `src/lib/ats-text.ts` renders a single-column
document with standard section headings (`PROFESSIONAL SUMMARY`, `SKILLS`,
`EXPERIENCE`, `EDUCATION`, `CERTIFICATIONS`, `LANGUAGES`, `ADDITIONAL`), no
tables, no Markdown, no tabs, no smart dashes, and no contact details hidden
behind scripts. Every experience bullet is copied verbatim; only typographic
characters are normalised.

The Astro endpoints live in `src/pages/cv/angel-canovas-cv-{en,es,fr}.txt.ts`.
`src/lib/routes.ts` exposes `cvTextHref(lang)` so other surfaces can link to the
files without hard-coding the base path.

## Title metadata

The document titles name the target role instead of a generic suffix:
`Angel Cánovas Mula - Full-Stack Java Engineer (Online CV)` (EN),
`... - Ingeniero Full-Stack Java (CV online)` (ES) and
`... - Ingénieur Full-Stack Java (CV en ligne)` (FR). The same titles become
the PDF document titles when the canonical PDFs are rendered.

## Recruiter content pass

The CV content was tightened using the channel's recruiter guidance without adding
new facts:

- summary front-loads role, years, domain and stack; em dashes removed from the
  prose to avoid a common AI-writing tell;
- experience bullets now lead with an action and a result, and the security
  bullet states that most of the remediation was implemented by Angel as part of
  the team (SAML2, role-based access control, secure cookies/sessions,
  cryptographic PIN generation);
- the LPI bullet explains what the platform does and who it serves;
- the DB2 bullet states the concrete contribution (schema changes, Liquibase
  changesets, data migration and production incidents);
- the `Also used` skills block keeps the technologies Angel uses at work or in
  his cybersecurity training (Laravel, JSP, JBoss, Tomcat, Elasticsearch,
  Node.js, Python, Bash); education years were removed to reduce age bias;
- the downloadable PDFs were rendered from the updated HTML CV and remain two pages (the render
  script now asserts the page count).

The full research guide and the 543 video cards stay outside this repository, in
`~/cv/` and in the job-search knowledge base. This repository keeps only the
changes derived from them.

## Job-search pass (December 2026)

- Availability reads remote (EU) or hybrid (Spain) everywhere: hero, CV, contact,
  `.txt`, `llms.txt`.
- 1.2M LPI records is the total as of September 2026; PHP is listed as basic and
  Oracle Cloud as limited personal use.
- LPI figures appear once in the CV summary area (Selected highlights) and once in
  the experience bullet, and the word "livrets" is explained outside French.
- Case studies state the same contribution as the CV: part of the team on the DB2
  migration, author of most of the security fixes.
- The operations card covers the home lab, AWS Academy and this repository's GitHub
  Actions pipeline; it does not claim DevOps work for clients.
- PDFs are tagged and print the LinkedIn address as text. Print sizes derive from one
  body size (9.6pt; 9.2pt in French).

## Verification

```sh
npm test                                  # includes ats-text and route tests
npm run build                             # emits dist/cv/*.txt
head -20 dist/cv/angel-canovas-cv-en.txt
```

The plain-text output is intentionally not linked from the visual CV page: the
PDF remains the primary download, and the `.txt` files are for ATS forms and
copy/paste. Keeping them out of the navigation also keeps the visual regression
references stable.

## Maintenance rule

`src/data/site.ts` is the single source of truth. When experience, skills or
contact details change, the `.txt` files change automatically on the next build;
do not edit files under `public/cv/` or `dist/` by hand. If a new section is
added to the CV, add it to `buildAtsText` and to `src/lib/ats-text.test.ts`.
