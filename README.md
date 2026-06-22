# target_p

AdSense 수익형 **다국어 콘텐츠 사이트 포트폴리오** 프로젝트.

## 목표
- AdSense 수익형 웹사이트를 ~30개 양산, 사이트당 하루 $1+.
- 타겟 시장: 필리핀(en) · 멕시코(es-MX) · 스페인(es-ES) · 미국(en).
- 1코드베이스 + i18n(로케일 라우팅 + hreflang)으로 양산.

## 운영 에이전트 (`.claude/agents/`)
| 에이전트 | 역할 |
|---|---|
| `planning` | 니치/키워드 발굴, 아이디어 수집·정리, 포트폴리오 로드맵 |
| `marketing` | 다국어 SEO·hreflang, 현지화 카피, AdSense 수익 최적화 |
| `development` | 재사용 사이트 템플릿, i18n 구현, AdSense 통합, 성능 |
| `qa` | 출시 전 품질·정책 게이트(GO/NO-GO) |

## 전략 문서
- [docs/strategy/2026-06-22-adsense-multisite-strategy.md](docs/strategy/2026-06-22-adsense-multisite-strategy.md)

## ⚠️ 핵심 원칙
- Google **scaled content abuse** 정책 준수: 자동 스핀·저품질 대량 콘텐츠 금지, 실제 유용성 우선.
- 30개 동시 X → **3~5개 웨이브 출시 → 검증 → 확장**.
- 사이트별 독립 니치·브랜딩(네트워크 흔적 금지).
