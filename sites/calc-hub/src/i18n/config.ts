// 로케일 정의 — 타겟 시장(en/es-MX/es-ES) + 트래픽 큰 국가 + 한국어
export const locales = ['en', 'es-MX', 'es-ES', 'ko', 'pt-BR', 'hi', 'id', 'ja', 'de', 'fr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

// 로케일 <-> URL 슬러그 (URL은 소문자)
export const localeToSlug: Record<Locale, string> = {
  'en': 'en',
  'es-MX': 'es-mx',
  'es-ES': 'es-es',
  'ko': 'ko',
  'pt-BR': 'pt-br',
  'hi': 'hi',
  'id': 'id',
  'ja': 'ja',
  'de': 'de',
  'fr': 'fr',
};
export const slugToLocale: Record<string, Locale> = Object.fromEntries(
  Object.entries(localeToSlug).map(([loc, slug]) => [slug, loc as Locale])
);
export const slugs = Object.values(localeToSlug);

export function localeOf(slug: string): Locale {
  return slugToLocale[slug] ?? defaultLocale;
}

// 통화/숫자 포맷용 로케일별 통화 코드
export const currencyOf: Record<Locale, string> = {
  'en': 'USD',
  'es-MX': 'MXN',
  'es-ES': 'EUR',
  'ko': 'KRW',
  'pt-BR': 'BRL',
  'hi': 'INR',
  'id': 'IDR',
  'ja': 'JPY',
  'de': 'EUR',
  'fr': 'EUR',
};

// 허브에 포함된 도구 목록 (네비게이션·홈·sitemap 공용 단일 소스)
export const tools = [
  { slug: 'percentage', key: 'percentage' },
  { slug: 'tip', key: 'tip' },
  { slug: 'discount', key: 'discount' },
  { slug: 'unit-converter', key: 'converter' },
  { slug: 'bmi', key: 'bmi' },
  { slug: 'age', key: 'age' },
  { slug: 'cooking', key: 'cooking' },
  { slug: 'loan', key: 'loan' },
] as const;

// [lang] 동적 라우트용 정적 경로
export function langStaticPaths() {
  return locales.map((loc) => ({
    params: { lang: localeToSlug[loc] },
    props: { locale: loc },
  }));
}
