# 컬러모어 (Colormore) — SEO · GEO 개선 및 Google AdSense 심사 점검 요약 (한국어 전용)

- 라이브 사이트: https://personalcolor-ao0.pages.dev/
- 저장소: `Choi-HB/personalcolor` (default branch `main`)
- 개선일: 2026-12-19
- 언어: **한국어 단일 언어** (이전 작업에서 추가했던 `ko/en/ja/zh` 언어 스위처·번역 사전·`?lang=` URL·hreflang 대체 URL 제거)

## 1. 한국어 전용 정리

- `src/i18n/` 디렉터리(`index.tsx`, `dict-*.json`) 삭제, `src/main.tsx`에서 `I18nProvider` 제거
- `Header.tsx` 언어 스위처 제거, 모든 컴포넌트의 원문을 원래 한국어 문구로 복원
- `src/utils/seo.ts`: 4개 언어 × 라우트 메타 구조 → 한국어 단일 `ROUTE_META`로 단순화, `hreflang` 대체 링크 제거
- `index.html`: `hreflang` en/ja/zh-CN 대체 링크·`og:locale:alternate` 제거, JSON-LD `inLanguage`를 `"ko"`로 정리
- `public/sitemap.xml`: `?lang=` URL과 `xhtml:link` 대체 URL 제거, 한국어 URL만 수록
- `public/llms.txt`, `metadata.json`, `SEO-GEO-README.md`: 4개 언어 안내 제거
- `server.ts`: AI 분석 API의 `options.lang` 다국어 지시 제거(기존 한국어 응답 유지)
- 이미지 파일은 새로 추가하지 않았습니다(기존 외부 Unsplash URL 그대로).

## 2. SEO · 메타데이터 · 구조화 데이터

- `index.html`
  - `<title>`, `<meta name="description">`, `robots(index, follow, max-image-preview:large)`, `author`, `theme-color`, `application-name` 정비
  - `canonical` 추가: `https://personalcolor-ao0.pages.dev/`
  - Open Graph(`og:site_name`, `og:locale=ko_KR`, `og:type`, `og:url`, `og:title`, `og:description`, `og:image` 1200×630, `og:image:alt`) 및 Twitter/X 카드(`summary_large_image`)
  - 인라인 SVG favicon
  - JSON-LD 5종: `WebSite`, `Organization`(공식 문의 이메일 포함), `WebApplication`, `FAQPage`(12문항), `HowTo`(AI 진단 4단계)
  - `#root` 안에 **정적 폴백 본문** 추가(아래 4번) + `<noscript>` 요약
- 라우트별 동적 SEO (`src/utils/seo.ts`, `src/App.tsx`)
  - `/`, `/result`, `/drape`, `/guide`, `/community`, `/mypage`, `/about`, `/privacy`, `/terms`, `/contact` 10개 라우트의 한국어 타이틀·설명·canonical·OG/Twitter·`BreadcrumbList` 갱신
- 기존 **AdSense 코드·`ads.txt`·Google/Naver/Bing 인증 파일은 원본 그대로 보존**
  - `ca-pub-8987431890843095`, `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8987431890843095`
  - `public/ads.txt` = `google.com, pub-8987431890843095, DIRECT, f08c47fec0942fa0`
  - `public/google488ff891c0ae2975.html`, `public/naverc00c6d8578ec91e28705fa74e26db3bf.html`, `public/BingSiteAuth.xml` 및 `public/assets/aistudio/*` 원본 유지

## 3. 크롤링 · GEO

- `public/robots.txt`: `*`, `Yeti`, `Mediapartners-Google` 허용 유지 + AI 검색 크롤러(`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`) 허용 + `Sitemap:` 절대 URL
- `public/sitemap.xml`: 절대 URL 10개(`/`, `/guide`, `/drape`, `/community`, `/about`, `/mypage`, `/result`, `/contact`, `/privacy`, `/terms`), 전 항목 `<lastmod>2026-12-19</lastmod>`
- `public/llms.txt`: 사이트·요금·페이지 10개 안내, 4계절 12타입 요약, 진단 4대 지표, FAQ 12문항, English Summary(한국어 서비스 명시), 인용 안내
- `server.ts`: `/robots.txt`, `/sitemap.xml` 라우트를 동일 내용으로 갱신, `/llms.txt` 라우트 추가

## 4. Google AdSense 심사 준비 (점검 결과 및 보완)

점검 결과 **없어서 심사 반려 위험이 있던 항목**과 보완 내용:

| 항목 | 점검 전 | 보완 후 |
|---|---|---|
| 개인정보처리방침 | 없음 | `/privacy` 신규 — 사진 처리(Google Gemini API 전송·서버 미저장), localStorage 저장 항목, Google AdSense 쿠키·맞춤형 광고 거부(Google Ads Settings, aboutads.info), 외부 서비스, 파기, 아동, 책임자·문의처 |
| 이용약관 | 없음 | `/terms` 신규 — 서비스 내용, 콘텐츠의 참고용 성격(의학적 진단 아님), 커뮤니티 수칙, 지식재산권, 광고, 변경·중단, 책임 제한, 준거법 |
| 서비스 소개 | 없음 | `/about` 신규 — 운영 원칙, 진단 동작 원리, 콘텐츠의 성격과 한계 |
| 문의하기 | 없음 | `/contact` 신규 — 공식 이메일 `bakbifrom@gmail.net`, GitHub 공개 저장소 이슈, 답변 안내 |
| 푸터 | 없음 | `src/components/SiteFooter.tsx` — 모든 페이지 하단에 소개·개인정보처리방침·이용약관·문의하기 링크 + 면책 안내 + 문의 이메일 |
| 크롤러 노출 본문 | `#root`가 비어 있고 `<noscript>` 요약만 존재 → AdSense 크롤러가 빈 SPA 셸을 볼 위험 | `index.html`의 `#root` 안에 정적 시맨틱 본문(4계절 요약, 12타입, 4대 지표, 기능, FAQ 12문항, 소개·개인정보처리방침·이용약관·문의 요약, 푸터 링크)을 인라인 스타일로 추가 — React 마운트 시 교체됨 |
| 의학·진단 표현 | 의학적 치료·질환 관련 표현은 없으나 "정밀 분석" 등 강조 문구만 있고 면책 없음 | 홈 히어로·진단 리포트·컬러 백과 FAQ·푸터·정책 페이지·FAQ 12번 문항에 "뷰티·스타일링 참고용, 의학적 진단·치료 아님" 명시. `FAQPage` JSON-LD·`llms.txt`·화면 FAQ 12문항 동일 내용 |
| `ads.txt` | 정상 (`google.com, pub-8987431890843095, DIRECT, f08c47fec0942fa0`) | 변경 없음 |
| AdSense 스크립트·메타 | 정상 (`ca-pub-8987431890843095`, `google-adsense-account`, `adsbygoogle.js` async) | 태그 원문 그대로 보존 |
| 원본 콘텐츠 | 4계절 12타입 백과·4대 지표·뷰티 칼럼·자가 체크표·FAQ | 유지 및 FAQ 11→12문항(의학적 진단 아님 문항 추가) |

## 5. 검증

- `npx tsc --noEmit` 오류 0
- `npm run build` (Vite 8) 성공
- jsdom 6-route 스모크 테스트(/, /guide, /drape, /community, /mypage, /result) → 런타임 JS 오류 0
- 추가 라우트(/about, /privacy, /terms, /contact) 렌더 및 SEO 메타 갱신 확인
- AdSense 태그·`ads.txt`·Google/Naver/Bing 인증 파일 SHA-256 원본과 동일
- sitemap.xml(10 URL, 한국어 전용, `?lang=` 없음) XML 파싱 확인

## 6. 배포 참고

- GitHub에 수정 파일을 덮어쓴 뒤 Cloudflare Pages가 `npm run build` → `dist`를 배포합니다. `public/` 파일(`robots.txt`, `sitemap.xml`, `llms.txt`, `ads.txt`, 인증 파일)은 빌드 시 `dist/` 루트로 복사됩니다.
- 배포 후 Google Search Console / Naver Search Advisor / Bing Webmaster에서 `sitemap.xml`을 다시 제출해 주세요.
- AdSense 심사 재요청 전, 사이트가 Cloudflare Pages에 정상 배포되었는지(`/privacy`, `/terms`, `/about`, `/contact`, `/llms.txt` 200 응답) 확인하면 좋습니다.
