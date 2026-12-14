import template from '../data/sitemap.xml?raw';
import { getContentLastModified } from '../lib/content-date';
import { siteUrl } from '../lib/site-url';

export function GET() {
  return new Response(
    template
      .replaceAll('{{SITE_URL}}', siteUrl)
      .replaceAll('{{LASTMOD}}', getContentLastModified()),
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
}
