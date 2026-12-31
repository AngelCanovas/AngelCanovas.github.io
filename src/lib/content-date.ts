import { execFileSync } from 'node:child_process';

/**
 * Calendar date (YYYY-MM-DD) of the last commit that touched the CV content
 * (`site.ts` or the online CV source `cv.ts`). Used for the sitemap `lastmod`,
 * the llms "Last updated" line, the profile JSON `dateModified` and the CV
 * footer, so freshness signals track real content changes instead of a
 * hand-edited date. Falls back to today when git history is unavailable (for
 * example in a shallow CI checkout).
 */
export function getContentLastModified(now: Date = new Date()): string {
  try {
    const out = execFileSync(
      'git',
      ['log', '-1', '--format=%cI', '--', 'src/data/site.ts', 'src/data/cv.ts'],
      {
        encoding: 'utf8',
        timeout: 2_000,
      },
    ).trim();
    const day = out.slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(day)) return day;
  } catch {
    /* git unavailable: fall through to today */
  }
  return now.toISOString().slice(0, 10);
}
