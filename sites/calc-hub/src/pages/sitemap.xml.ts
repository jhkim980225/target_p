import type { APIRoute } from 'astro';
import { locales, localeToSlug, tools } from '../i18n/config';
import { infoPages } from '../i18n/pages';

// 모든 페이지 경로 (홈='' + 도구 + 정보/법무 페이지)
const paths = ['', ...tools.map((t) => t.slug), ...Object.keys(infoPages)];

export const GET: APIRoute = ({ site }) => {
  const SITE = (site?.toString() ?? 'https://calc-hub.example.com').replace(/\/$/, '');
  const url = (loc: (typeof locales)[number], p: string) =>
    `${SITE}/${localeToSlug[loc]}/${p ? p + '/' : ''}`;

  const entries: string[] = [];
  for (const p of paths) {
    // 각 로케일 페이지마다 하나의 <url> + 모든 언어 대체링크(hreflang)
    const alts =
      locales.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l, p)}"/>`).join('') +
      `<xhtml:link rel="alternate" hreflang="x-default" href="${url('en', p)}"/>`;
    for (const loc of locales) {
      entries.push(
        `<url><loc>${url(loc, p)}</loc>${alts}<changefreq>weekly</changefreq><priority>${p === '' ? '1.0' : '0.8'}</priority></url>`
      );
    }
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    entries.join('\n') +
    `\n</urlset>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
