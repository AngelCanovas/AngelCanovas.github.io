import template from '../data/llms.txt?raw';
import { getContentLastModified } from '../lib/content-date';
import { siteUrl } from '../lib/site-url';

export function GET() {
  return new Response(
    template
      .replaceAll('{{SITE_URL}}', siteUrl)
      .replaceAll('{{LAST_UPDATED}}', getContentLastModified()),
    {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    },
  );
}
