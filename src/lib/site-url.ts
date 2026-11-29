import { withBase } from './base-path';

/** GitHub Pages is the fallback when no deployment origin is configured. */
export const defaultSiteOrigin = 'https://angelcanovas.github.io';

/**
 * Resolve the canonical origin. Astro exposes the `site` configured in
 * `astro.config.mjs`, which reads `SITE_URL` at build time.
 */
export function resolveSiteOrigin(configured?: string): string {
  return new URL(configured?.trim() || defaultSiteOrigin).origin;
}

export const siteOrigin = resolveSiteOrigin(import.meta.env.SITE);
export function absoluteUrl(path: string): string {
  return new URL(withBase(path), siteOrigin).href;
}
export const siteUrl = absoluteUrl('/').replace(/\/$/, '');
export const siteHost = `${new URL(siteOrigin).hostname}${withBase('/')}`;
