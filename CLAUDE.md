# CLAUDE.md — 프로젝트 가이드 (target_p)

> 이 파일은 세션마다 자동 로드된다. 작업하며 **직접 갱신**한다.
> 모든 보고·문서·대화는 **한국어**. 코드 식별자는 영어, 사이트 노출 문구는 i18n(en/es-MX/es-ES).

## 프로젝트 한 줄 요약
AdSense 수익형 **다국어 툴/콘텐츠 사이트 포트폴리오**. 타겟: 🇵🇭 필리핀 · 🇲🇽 멕시코 · 🇪🇸 스페인 · 🇺🇸 미국. 목표 사이트당 $1/day.

## 디렉토리
- `.claude/agents/` — 에이전트(기획·마케팅·개발·QA)
- `docs/ideas/` — 아이디어 보드(`index.html`·`detail.html`·`data.js`) + 근거(`sources.html`)
- `template/` — 재사용 마스터 템플릿(복제용)
- `sites/<사이트>/` — 사이트별 독립 프로젝트(자기 package.json·빌드·도메인)
  - `sites/calc-hub/` — ★ 1차: 계산기 통합 허브 (Astro)
- `요구사항.md` — 요구사항·구현 현황(직접 갱신)

## 기술 스택 / 명령
- **Astro** 정적 SSG, 계산기는 클라이언트 바닐라 JS(서버·DB 없음).
- 개발: `cd sites/calc-hub && npm install && npm run dev`
- 빌드: `npm run build` (출력 `dist/`)

## 절대 규칙 (전략 근거: docs/ideas/sources.html)
1. **하나로 뭉치기**: 계산기/툴은 사이트 난립이 아니라 **통합 허브 1개**에 페이지로 추가(OmniCalculator 모델).
2. **scaled content abuse 회피**: 자동 스핀·저품질 대량생성 금지. 실제 동작하는 기능·진짜 유용성.
3. **번역 완벽 처리**: `es-MX ≠ es-ES` 구분(예: convertidor[MX]/conversor[ES], monto[MX]/importe[ES]). 한 화면 한 언어.
4. **웨이브 출시**: 🟢1차 검증 후 확장. 30개 동시 금지.
5. **구현 완료 시**: `sources.html`에 "✅ 구현됨" 정리 + 아이디어 보드 목록에 취소선.

## i18n 규약
- 로케일 `en`(기본·미국/필리핀) / `es-MX` / `es-ES`. URL `/en/…` `/es-mx/…` `/es-es/…`.
- 사전: `sites/calc-hub/src/i18n/ui.ts`. 키 누락 금지, 하드코딩 문자열 금지.
- `hreflang` 상호참조 + `<html lang>` 정확. 통화/숫자 `Intl` API.

## AdSense
- `AdSlot` 컴포넌트, CLS 방지 고정 높이. 게시자 ID는 플레이스홀더(`ca-pub-XXXX`).
- 필수 페이지: 개인정보처리방침·이용약관·소개·연락처.

## 현재 상태
- 리서치·아이디어 135개 정리 완료(근거 1차 검증, sources.html).
- ✅ `sites/calc-hub` 1차 구현 완료: 퍼센트(#36)·팁(#8)·할인(#37)·단위환산(#45) + 정보/법무 페이지.
  - Astro + i18n(en/es-MX/es-ES) + hreflang + AdSlot, 빌드 28페이지 성공.
  - 구현된 아이디어는 sources.html "✅ 구현됨" 섹션 + 보드 취소선으로 표기.
- 다음: 도메인·AdSense ID·법무 마무리 → 확장 계산기(#56 요리계량·#6 실수령액·#21 BMI) → sitemap·배포.
