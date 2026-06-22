// @ts-check
import { defineConfig } from 'astro/config';

// 배포 전 실제 도메인으로 교체 (hreflang·canonical·sitemap 기준 URL)
// 사이트맵은 src/pages/sitemap.xml.ts 에서 직접 생성(hreflang 포함).
export default defineConfig({
  site: 'https://calc-hub.example.com',
  build: { format: 'directory' },
  trailingSlash: 'always',
});
