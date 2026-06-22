---
name: site-factory
description: target_p에서 통합 계산기 허브(sites/calc-hub)에 새 계산기/도구 페이지를 추가하거나 새 사이트를 양산할 때 사용. i18n(en/es-MX/es-ES)·hreflang·AdSlot·정책 준수를 표준 절차로 보장.
---

# 사이트 양산 스킬 (한글)

target_p 포트폴리오에서 **새 도구를 빠르고 일관되게** 추가하기 위한 절차. 모든 산출물은 한국어 보고, 사이트 노출 문구는 i18n.

## 절대 원칙 (CLAUDE.md·요구사항.md 참조)
1. **하나로 뭉치기**: 계산기/툴은 사이트 난립이 아니라 `sites/calc-hub`에 **페이지로 추가**. 성격이 완전히 다른 군(예: K-콘텐츠)만 새 사이트.
2. **scaled content abuse 회피**: 실제 동작하는 기능·진짜 유용성. 자동 스핀 금지.
3. **번역 완벽**: `es-MX ≠ es-ES` (convertidor/conversor, monto/importe 등). 한 화면 한 언어.
4. **구현 완료 시**: `docs/ideas/sources.html`의 "✅ 구현됨"에 추가 + 아이디어 보드(`data.js`)에 `done:1` 달아 취소선 표시.

## 새 계산기 추가 절차 (calc-hub)
1. `src/i18n/config.ts`의 `tools` 배열에 `{ slug, key }` 추가.
2. `src/i18n/ui.ts`의 3개 로케일 사전에 키 추가 — **en 먼저 작성 → es-MX → es-ES**(차이 반영).
3. `src/pages/[lang]/<slug>.astro` 생성: `Base` 레이아웃 + `AdSlot` + 클라이언트 바닐라 JS(계산 로직). 통화/숫자는 `Intl` 사용.
4. `npm run build`로 검증 → 산출물에서 hreflang·`<html lang>`·로케일 문구 확인.
5. 아이디어 보드/sources.html에 구현 표시 갱신.

## 새 사이트(다른 도메인) 양산 절차
1. `sites/calc-hub`를 `sites/<새이름>`으로 복제 → `package.json` name·`astro.config.mjs` site(도메인) 교체.
2. 테마/브랜딩 변경(네트워크 흔적 회피: 색·로고·푸터 달리).
3. 사이트끼리 상호링크 금지. 독립 도메인·독립 배포.

## 체크리스트 (출시 전 = QA 에이전트 게이트)
- [ ] 번역 누락·하드코딩 문자열 없음, es-MX/es-ES 구분
- [ ] hreflang 상호참조 + canonical 정확
- [ ] 필수 페이지(개인정보·약관·소개·연락처) 존재
- [ ] AdSense 배치 정책 준수, 게시자 ID 실제값 교체
- [ ] Core Web Vitals 양호, 모바일 정상
