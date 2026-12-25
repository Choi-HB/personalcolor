import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import { SEASON_PRESETS, type SeasonPreset } from './src/data/seasonData';
import { INITIAL_COMMUNITY_POSTS } from './src/data/communityData';
import { PAGE_PATHS, ROUTE_META, SITE_URL, type SeoPage } from './src/utils/seo';
import type { SeasonKey } from './src/types/personalColor';

/**
 * 컬러모어 정적 라우트 프리렌더 플러그인
 *
 * 기존에는 모든 경로(/privacy, /about, /guide …)가 같은 dist/index.html(홈과 같은 title·description,
 * canonical "/" )을 반환해 검색엔진이 9개 경로를 홈의 중복 문서로 처리했습니다.
 * 이 플러그인은 `vite build` 직후 dist/ 안에 경로별 고유 HTML(고유 title·description·canonical·
 * OG/Twitter·JSON-LD + JavaScript 없이도 읽히는 실제 본문)을 생성합니다.
 *
 * - Cloudflare Pages는 /about.html 파일을 /about (확장자 없는 URL) 로 서빙하므로
 *   사이트맵의 URL(/about)과 canonical이 그대로 일치합니다. (끝 슬래시 없음 유지)
 * - 각 파일에는 기존과 같은 해시된 JS 번들이 그대로 들어 있어, 방문자가 열면 React 앱이
 *   기존처럼 상호작용 화면으로 마운트됩니다.(createRoot가 정적 폴백을 교체)
 * - ads.txt·인증 파일·AdSense 코드는 건드리지 않습니다.
 */

const SITE_NAME = '컬러모어 (Colormore)';
const OG_IMAGE =
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=630&auto=format&fit=crop&q=80';
const OG_IMAGE_ALT = '컬러모어 AI 퍼스널 컬러 진단 대표 이미지';

const SEASON_ORDER: SeasonKey[] = ['spring', 'summer', 'autumn', 'winter'];

const SEASON_SUBTYPES: Record<SeasonKey, Array<{ name: string; desc: string }>> = {
  spring: [
    { name: '봄 웜 라이트 (Spring Light)', desc: '파스텔 피치·버터 옐로우 등 맑고 밝은 고명도 컬러가 가장 잘 어울립니다.' },
    { name: '봄 웜 트루 (Spring True)', desc: '따뜻한 골드·코랄·애플 민트 등 생기 넘치는 정석 웜톤 스펙트럼이 베스트입니다.' },
    { name: '봄 웜 브라이트 (Spring Bright)', desc: '선명한 워터멜론·비비드 코랄처럼 채도가 높고 맑은 색상이 이목구비를 살려줍니다.' },
  ],
  summer: [
    { name: '여름 쿨 라이트 (Summer Light)', desc: '베이비 핑크·스카이 블루·라일락처럼 투명하고 가벼운 파스텔 쿨톤이 잘 맞습니다.' },
    { name: '여름 쿨 트루 (Summer True)', desc: '라벤더·로즈 핑크·소프트 블루 등 붉은 기가 맑게 어우러지는 쿨톤이 안정적입니다.' },
    { name: '여름 쿨 뮤트 (Summer Mute)', desc: '포그 그레이·더스티 로즈·모브처럼 회색빛이 살짝 감도는 차분한 저채도가 세련됩니다.' },
  ],
  autumn: [
    { name: '가을 웜 뮤트 (Autumn Mute)', desc: '오트밀 베이지·밀크티·진저처럼 부드럽고 차분한 톤온톤 배색이 고급스럽습니다.' },
    { name: '가을 웜 트루 (Autumn True)', desc: '머스타드·테라코타·올리브 카키 등 자연의 단풍을 닮은 깊은 웜 컬러가 조화롭습니다.' },
    { name: '가을 웜 딥 (Autumn Deep)', desc: '브릭 칠리·다크 에스프레소·버건디 브라운처럼 무게감 있고 고혹적인 컬러가 베스트입니다.' },
  ],
  winter: [
    { name: '겨울 쿨 트루 (Winter True)', desc: '코발트 블루·퓨어 화이트·제트 블랙 등 차갑고 선명한 정석 쿨 대비감이 돋보입니다.' },
    { name: '겨울 쿨 브라이트 (Winter Bright)', desc: '비비드 마젠타·핫 핑크·아이스 블루처럼 강렬하고 맑은 고채도 포인트가 찰떡입니다.' },
    { name: '겨울 쿨 딥 (Winter Deep)', desc: '루비 레드·딥 플럼·다크 네이비 등 깊고 카리스마 있는 어두운 한색 계열이 잘 어울립니다.' },
  ],
};

const BEAUTY_ARTICLES: Array<{
  category: string;
  title: string;
  readTime: string;
  summary: string;
  points: string[];
}> = [
  {
    category: '베이스 메이크업',
    title: '파운데이션 21호·23호 실패 없이 고르는 W(웜) vs C(쿨) 구별 공식',
    readTime: '3분 가이드',
    summary:
      '얼굴의 붉은 홍조를 가리려다 노란 베이스를 쓰면 시간이 지날수록 얼굴이 잿빛으로 칙칙해지는 다크닝이 발생합니다.',
    points: [
      '손등이 아닌 턱선과 목이 만나는 경계선에 W(옐로우)와 C(핑크) 베이스를 나란히 펴 바르고 5분 뒤 자연광에서 확인하세요.',
      '목과 경계선 없이 스며드는 색상이 진짜 내 언더톤이며, 홍조 커버는 전체 베이스가 아닌 그린·옐로우 코렉터로 국소 부위만 보정하는 것이 정석입니다.',
      '봄·여름 라이트 타입은 세미 글로우나 워터리 피니시로 투명감을 살리고, 가을·겨울 딥 타입은 세미 매트·벨벳 텍스처로 윤곽을 정돈하면 완성도가 높아집니다.',
    ],
  },
  {
    category: '드레이핑 활용법',
    title: '퍼스널 컬러 천 대보기(드레이핑) 볼 때 반드시 체크해야 할 4가지 반응',
    readTime: '4분 가이드',
    summary:
      '단순히 "좋아하는 색"이 아니라 천의 반사광이 턱선과 눈 밑에 어떤 그림자를 만드는지 객관적으로 관찰해야 합니다.',
    points: [
      '베스트 컬러를 대면 턱선 아래 그림자가 걷히면서 얼굴 윤곽이 리프팅되어 보이고, 입술과 볼에 자연스러운 혈색이 살아납니다.',
      '워스트 컬러를 대면 다크서클과 팔자주름이 깊어 보이거나, 피부 요철·잡티가 도드라지고 얼굴 전체가 누렇거나 창백하게 뜹니다.',
      '상의(니트·셔츠·아우터)는 얼굴과 가장 가까워 반사광 영향이 80% 이상을 차지하므로, 워스트 컬러는 하의나 가방·신발로 활용하는 것이 현명합니다.',
    ],
  },
  {
    category: '촬영 & 조명 가이드',
    title: '형광등·백열등 아래 찍은 사진이 퍼스널 컬러 진단을 흔드는 이유',
    readTime: '2분 가이드',
    summary:
      '조명의 색온도(Kelvin)에 따라 카메라 화이트밸런스가 바뀌면 쿨톤 피부가 웜톤처럼 노랗게 찍히거나 반대로 왜곡될 수 있습니다.',
    points: [
      '가장 정확한 기준 광원은 오전 10시~오후 3시 사이 직사광선을 피한 창가 자연광(약 5500K)입니다.',
      '노란 백열등(3000K 이하)에서는 피부에 옐로우 캐스트가 강하게 들어가므로, AI 진단 시 조명 옵션을 정확히 선택해 보정해야 오차를 줄일 수 있습니다.',
      '컬러 렌즈와 과한 립·블러셔는 본연의 홍채와 입술 혈색을 가리므로 가능한 생얼 또는 가벼운 기초 케어 상태에서 정면 촬영하는 것을 권장합니다.',
    ],
  },
  {
    category: '패션 & 헤어 코디',
    title: '계절별 실패 없는 헤어 염색 컬러와 주얼리 메탈 매칭 기준',
    readTime: '3분 가이드',
    summary:
      '얼굴을 감싸는 머리카락과 귓가·목선에 닿는 액세서리 금속 톤만 바꿔도 인상과 피부 투명도가 즉각적으로 달라집니다.',
    points: [
      '봄 웜톤은 밀크 브라운·허니 골드와 옐로우/로즈 골드 주얼리가, 가을 웜톤은 초코 브라운·올리브 애쉬와 무광 브론즈·앤티크 골드가 잘 어울립니다.',
      '여름 쿨톤은 애쉬 브라운·라벤더 애쉬와 얇고 화사한 실버·화이트 골드(진주 포함)가 청초한 느낌을 극대화합니다.',
      '겨울 쿨톤은 붉은 기 없는 블루블랙·내추럴 블랙 헤어에 광택감 있는 플래티넘·실버·다이아몬드 포인트 액세서리가 가장 세련되게 매치됩니다.',
    ],
  },
];

const DRAPE_COLORS: Array<{
  name: string;
  season: SeasonKey;
  hex: string;
  tone: 'Warm' | 'Cool';
  description: string;
}> = [
  { name: '피치 코랄 (Peach)', season: 'spring', hex: '#FF7F50', tone: 'Warm', description: '봄 웜톤의 생기와 혈색을 주는 대표 컬러' },
  { name: '파스텔 살구 (Apricot)', season: 'spring', hex: '#FFB3BA', tone: 'Warm', description: '부드럽고 맑은 피부 톤을 연출' },
  { name: '버터 옐로우 (Butter)', season: 'spring', hex: '#FFD166', tone: 'Warm', description: '따뜻한 광채를 부여하는 화사한 노랑' },
  { name: '애플 민트 (Mint)', season: 'spring', hex: '#70D6BC', tone: 'Warm', description: '경쾌하고 상쾌한 인상을 만들어줌' },
  { name: '베이비 핑크 (Baby Pink)', season: 'summer', hex: '#F472B6', tone: 'Cool', description: '여름 쿨톤의 뽀얀 백옥 피부를 강조' },
  { name: '소프트 라벤더 (Lavender)', season: 'summer', hex: '#C084FC', tone: 'Cool', description: '노란기를 중화하고 청초함을 살려줌' },
  { name: '소라빛 스카이 (Sky Blue)', season: 'summer', hex: '#7DD3FC', tone: 'Cool', description: '시원하고 맑은 깨끗한 인상 부여' },
  { name: '포그 그레이 (Fog Grey)', season: 'summer', hex: '#CBD5E1', tone: 'Cool', description: '부드러운 음영과 차분함을 주는 쿨 그레이' },
  { name: '브릭 칠리 (Brick Chili)', season: 'autumn', hex: '#B91C1C', tone: 'Warm', description: '가을 웜톤 특유의 고혹적인 분위기' },
  { name: '카라멜 머스타드 (Mustard)', season: 'autumn', hex: '#D97706', tone: 'Warm', description: '깊이 있고 성숙한 따뜻함 연출' },
  { name: '올리브 카키 (Olive Khaki)', season: 'autumn', hex: '#A16207', tone: 'Warm', description: '차분하고 고급스러운 세련미' },
  { name: '딥 에스프레소 (Espresso)', season: 'autumn', hex: '#78350F', tone: 'Warm', description: '이목구비 음영을 선명하게 잡아줌' },
  { name: '루비 레드 (Ruby Red)', season: 'winter', hex: '#BE123C', tone: 'Cool', description: '겨울 쿨톤의 카리스마와 화려함 극대화' },
  { name: '코발트 블루 (Cobalt Blue)', season: 'winter', hex: '#1D4ED8', tone: 'Cool', description: '극명한 대비감으로 피부를 하얗게 돋보이게 함' },
  { name: '비비드 마젠타 (Magenta)', season: 'winter', hex: '#C026D3', tone: 'Cool', description: '시선을 사로잡는 선명한 쿨 포인트' },
  { name: '제트 블랙 (Jet Black)', season: 'winter', hex: '#111827', tone: 'Cool', description: '선명한 흑백 대비를 살리는 정석 블랙' },
];

const SEASON_LABEL_KO: Record<SeasonKey, string> = {
  spring: '봄 웜',
  summer: '여름 쿨',
  autumn: '가을 웜',
  winter: '겨울 쿨',
};

const BREADCRUMB_NAMES: Record<SeoPage, string> = {
  diagnose: '홈',
  result: '진단 리포트',
  drape: '가상 드레이핑',
  guide: '컬러 백과',
  community: '커뮤니티',
  mypage: '마이페이지',
  about: '서비스 소개',
  privacy: '개인정보처리방침',
  terms: '이용약관',
  contact: '문의하기',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function breadcrumb(page: SeoPage): string {
  if (page === 'diagnose') return '';
  return `<nav aria-label="breadcrumb" style="font-size:13px;color:#78716c;margin:0 0 14px;"><a href="/" style="color:#e11d48;text-decoration:none;">홈</a> &gt; <span>${escapeHtml(
    BREADCRUMB_NAMES[page]
  )}</span></nav>`;
}

function swatch(hex: string): string {
  return `<span style="display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid #d6d3d1;background:${escapeHtml(
    hex
  )};vertical-align:middle;margin-right:6px;"></span>`;
}

function renderSeasonSection(preset: SeasonPreset): string {
  const subtypes = SEASON_SUBTYPES[preset.key]
    .map((item) => `<li><strong>${escapeHtml(item.name)}</strong>: ${escapeHtml(item.desc)}</li>`)
    .join('\n            ');
  const best = preset.bestPalette
    .map(
      (color) =>
        `<li>${swatch(color.hex)}<strong>${escapeHtml(color.name)}</strong> (${escapeHtml(color.hex)}) — ${escapeHtml(
          color.description
        )}</li>`
    )
    .join('\n            ');
  const worst = preset.worstPalette
    .map(
      (color) =>
        `<li>${swatch(color.hex)}<strong>${escapeHtml(color.name)}</strong> (${escapeHtml(color.hex)}) — ${escapeHtml(
          color.reason
        )}</li>`
    )
    .join('\n            ');
  const hair = preset.stylingGuide.hairColors
    .map((item) => `<li>${swatch(item.hex)}<strong>${escapeHtml(item.name)}</strong>: ${escapeHtml(item.tip)}</li>`)
    .join('\n            ');
  const fashion = preset.stylingGuide.fashionAdvice.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('\n            ');

  return `
          <section style="margin-top:32px;padding-top:20px;border-top:1px solid #e7e5e4;">
            <h2 style="font-size:21px;line-height:1.4;margin:0 0 8px;color:#1c1917;">${escapeHtml(preset.name)} 퍼스널 컬러 가이드</h2>
            <p style="font-size:15px;color:#44403c;">${escapeHtml(preset.summary)}</p>
            <p style="color:#57534e;"><strong>키워드:</strong> ${escapeHtml(preset.keywords.join(' · '))}</p>
            <p style="color:#57534e;"><strong>톤 특성:</strong> 명도 ${escapeHtml(preset.toneCharacteristics.brightness)} · 채도 ${escapeHtml(
    preset.toneCharacteristics.saturation
  )} · 온도 ${escapeHtml(preset.toneCharacteristics.temperature)} · 대비 ${escapeHtml(preset.toneCharacteristics.contrast)}</p>
            <h3 style="font-size:16px;margin:16px 0 6px;color:#1c1917;">세부 3타입</h3>
            <ul style="padding-left:20px;color:#44403c;">
            ${subtypes}
            </ul>
            <h3 style="font-size:16px;margin:16px 0 6px;color:#1c1917;">베스트 컬러</h3>
            <ul style="padding-left:20px;color:#44403c;">
            ${best}
            </ul>
            <h3 style="font-size:16px;margin:16px 0 6px;color:#1c1917;">피하면 좋은 워스트 컬러</h3>
            <ul style="padding-left:20px;color:#44403c;">
            ${worst}
            </ul>
            <h3 style="font-size:16px;margin:16px 0 6px;color:#1c1917;">헤어 · 주얼리 · 패션 스타일링</h3>
            <ul style="padding-left:20px;color:#44403c;">
            ${hair}
            </ul>
            <p style="color:#44403c;"><strong>주얼리:</strong> ${escapeHtml(preset.stylingGuide.jewelry.type)} — ${escapeHtml(
    preset.stylingGuide.jewelry.reason
  )}</p>
            <ul style="padding-left:20px;color:#44403c;">
            ${fashion}
            </ul>
            <p style="color:#44403c;">${escapeHtml(preset.stylingGuide.stylingSummary)}</p>
            <p style="color:#44403c;">${escapeHtml(preset.detailedAnalysis)}</p>
          </section>`;
}

function renderGuideBody(templateMain: string): string {
  const seasonSummaryStart = templateMain.indexOf('<h2 style="font-size:20px;margin:28px 0 8px;color:#1c1917;">4계절 퍼스널 컬러 요약</h2>');
  const principlesStart = templateMain.indexOf('<h2 style="font-size:20px;margin:28px 0 8px;color:#1c1917;">퍼스널 컬러 진단 4대 핵심 지표</h2>');
  const featuresStart = templateMain.indexOf('<h2 style="font-size:20px;margin:28px 0 8px;color:#1c1917;">무료로 제공되는 기능</h2>');
  const faqStart = templateMain.indexOf('<h2 style="font-size:20px;margin:28px 0 8px;color:#1c1917;">자주 묻는 질문 (FAQ)</h2>');
  const faqEnd = templateMain.indexOf('</dl>', faqStart) + '</dl>'.length;

  const summaryBlock = seasonSummaryStart >= 0 && principlesStart > seasonSummaryStart
    ? templateMain.slice(seasonSummaryStart, principlesStart)
    : '';
  const principlesBlock = principlesStart >= 0 && featuresStart > principlesStart
    ? templateMain.slice(principlesStart, featuresStart)
    : '';
  const faqBlock = faqStart >= 0 && faqEnd > faqStart ? templateMain.slice(faqStart, faqEnd) : '';

  const articles = BEAUTY_ARTICLES.map(
    (article) => `
          <article style="margin-top:18px;padding:16px 18px;border:1px solid #e7e5e4;border-radius:12px;background:#fafaf9;">
            <p style="font-size:12px;color:#e11d48;font-weight:700;margin:0 0 4px;">${escapeHtml(article.category)} · ${escapeHtml(article.readTime)}</p>
            <h3 style="font-size:17px;margin:0 0 6px;color:#1c1917;">${escapeHtml(article.title)}</h3>
            <p style="margin:0 0 8px;color:#44403c;">${escapeHtml(article.summary)}</p>
            <ul style="padding-left:20px;color:#44403c;">
              ${article.points.map((point) => `<li>${escapeHtml(point)}</li>`).join('\n              ')}
            </ul>
          </article>`
  ).join('');

  return `
          ${breadcrumb('guide')}
          <h1 style="font-size:26px;line-height:1.35;margin:0 0 10px;color:#1c1917;">4계절 12타입 퍼스널 컬러 백과 &amp; 스타일링 매거진</h1>
          <p style="font-size:15px;color:#44403c;">봄 웜·여름 쿨·가을 웜·겨울 쿨 4계절과 12가지 세부 타입의 특징, 베스트·워스트 컬러 팔레트, 진단 4대 핵심 지표, 베이스 메이크업·드레이핑·촬영 조명·헤어/주얼리 스타일링 가이드, 자주 묻는 질문을 한 곳에 정리했습니다.</p>
${summaryBlock}${principlesBlock}
          <h2 style="font-size:20px;margin:28px 0 8px;color:#1c1917;">4계절 퍼스널 컬러 상세 가이드</h2>
          <p style="color:#44403c;">아래 내용은 컬러모어 컬러 백과가 4계절 12타입 분류에 맞춰 정리한 계절별 추천 팔레트와 스타일링 안내입니다.</p>
${SEASON_ORDER.map((key) => renderSeasonSection(SEASON_PRESETS[key])).join('')}

          <section style="margin-top:32px;padding-top:20px;border-top:1px solid #e7e5e4;">
            <h2 style="font-size:21px;margin:0 0 8px;color:#1c1917;">퍼스널 컬러 스타일링 매거진</h2>
            <p style="color:#44403c;">메이크업과 스타일링에 바로 적용할 수 있는 실전 칼럼입니다.</p>
${articles}
          </section>

          <section style="margin-top:32px;padding-top:20px;border-top:1px solid #e7e5e4;">
          ${faqBlock}
          </section>

          <p style="margin-top:24px;"><a href="/" style="color:#e11d48;font-weight:700;">AI 퍼스널 컬러 진단 시작하기 →</a> · <a href="/drape" style="color:#e11d48;font-weight:700;">가상 드레이핑 체험하기 →</a></p>`;
}

function renderDrapeBody(): string {
  const rows = SEASON_ORDER.map((key) => {
    const colors = DRAPE_COLORS.map((color, index) => ({ color, index })).filter((item) => item.color.season === key);
    const items = colors
      .map(
        ({ color }) =>
          `<li>${swatch(color.hex)}<strong>${escapeHtml(color.name)}</strong> (${escapeHtml(color.hex)}, ${escapeHtml(
            color.tone
          )}톤) — ${escapeHtml(color.description)}</li>`
      )
      .join('\n              ');
    return `
            <h3 style="font-size:16px;margin:18px 0 6px;color:#1c1917;">${escapeHtml(SEASON_PRESETS[key].name)} 대표 천 색상</h3>
            <ul style="padding-left:20px;color:#44403c;">
              ${items}
            </ul>`;
  }).join('');

  return `
          ${breadcrumb('drape')}
          <h1 style="font-size:26px;line-height:1.35;margin:0 0 10px;color:#1c1917;">가상 컬러 드레이핑(천 대보기) 랩</h1>
          <p style="font-size:15px;color:#44403c;">오프라인 진단실에서 천을 턱 아래 대보는 것처럼, 다양한 계절별 색상을 얼굴 주변에 입혀 피부 톤과 혈색, 다크서클이 어떻게 반응하는지 직접 비교해보세요. 사진을 올리거나 준비된 체험 모델을 골라 16가지 계절별 대표 천 색상을 얼굴에 합성해 볼 수 있습니다.</p>
          <h2 style="font-size:20px;margin:26px 0 8px;color:#1c1917;">이용 방법</h2>
          <ol style="padding-left:22px;color:#44403c;">
            <li>얼굴이 잘 드러난 사진을 업로드하거나 체험 모델 사진을 선택합니다.</li>
            <li>16가지 계절별 대표 천 색상 중 비교할 색을 고르면 얼굴 주변에 천이 합성됩니다.</li>
            <li>웜톤 vs 쿨톤 2분할 비교 모드에서 좌우에 웜·쿨 천을 동시에 띄워 피부 반응 차이를 확인합니다.</li>
            <li>가상 립 컬러 프리뷰로 립 색상 변화도 함께 살펴봅니다.</li>
          </ol>
          <h2 style="font-size:20px;margin:26px 0 8px;color:#1c1917;">16가지 대표 천 색상 팔레트</h2>${rows}
          <p style="margin-top:18px;padding:12px 14px;background:#fffbeb;border:1px solid #fde68a;border-radius:12px;color:#57534e;"><strong>안내:</strong> 가상 드레이핑은 모니터 색 보정, 촬영 조명, 카메라 화이트밸런스에 따라 보이는 색이 달라질 수 있는 시뮬레이션입니다. 참고용으로 활용하고 실제 천 드레이핑이나 전문 컨설팅과 함께 보시길 권장합니다.</p>
          <p style="margin-top:20px;"><a href="/" style="color:#e11d48;font-weight:700;">AI 퍼스널 컬러 진단 받으러 가기 →</a> · <a href="/guide" style="color:#e11d48;font-weight:700;">4계절 12타입 컬러 백과 보기 →</a></p>`;
}

function renderCommunityBody(): string {
  const posts = INITIAL_COMMUNITY_POSTS.map((post) => {
    const excerpt = post.content.replace(/\s+/g, ' ').slice(0, 180);
    const cosmetics = (post.cosmeticsMentioned ?? [])
      .map((item) => `${item.brand} ${item.name} (${item.shade})`)
      .join(', ');
    const seasonLabel =
      post.seasonCategory === 'all' ? '전체' : SEASON_LABEL_KO[post.seasonCategory as SeasonKey] || '';
    return `
          <article style="margin-top:18px;padding:16px 18px;border:1px solid #e7e5e4;border-radius:12px;background:#fafaf9;">
            <p style="font-size:12px;color:#e11d48;font-weight:700;margin:0 0 4px;">${escapeHtml(seasonLabel)} · ${escapeHtml(
      post.author.personalColor
    )} · ${escapeHtml(post.author.skinType)}</p>
            <h3 style="font-size:17px;margin:0 0 6px;color:#1c1917;">${escapeHtml(post.title)}</h3>
            <p style="margin:0 0 8px;color:#44403c;">${escapeHtml(excerpt)}…</p>
            <p style="font-size:13px;color:#57534e;margin:0 0 4px;"><strong>작성자:</strong> ${escapeHtml(post.author.name)} · 좋아요 ${
      post.likes
    } · 댓글 ${post.commentsCount} · 스크랩 ${post.bookmarksCount}</p>
            ${cosmetics ? `<p style="font-size:13px;color:#57534e;margin:0 0 4px;"><strong>언급 제품:</strong> ${escapeHtml(cosmetics)}</p>` : ''}
            <p style="font-size:13px;color:#78716c;margin:0;">태그: ${escapeHtml(post.tags.map((tag) => '#' + tag).join(' '))}</p>
          </article>`;
  }).join('');

  return `
          ${breadcrumb('community')}
          <h1 style="font-size:26px;line-height:1.35;margin:0 0 10px;color:#1c1917;">퍼스널 컬러 뷰티 팁 &amp; K-Beauty 커뮤니티</h1>
          <p style="font-size:15px;color:#44403c;">같은 퍼스널 컬러 톤 사용자들과 인생 립 발색, 실패 없는 파운데이션 호수, 올리브영 세일 꿀조합 등 K-Beauty 뷰티 팁과 후기를 나누는 공간입니다. 봄 웜·여름 쿨·가을 웜·겨울 쿨 시즌별로 글을 모아 볼 수 있고, 내가 쓴 글과 스크랩한 팁은 현재 브라우저의 로컬 저장소(localStorage)에 저장됩니다.</p>
          <h2 style="font-size:20px;margin:26px 0 8px;color:#1c1917;">커뮤니티 인기 글</h2>${posts}
          <p style="margin-top:20px;"><a href="/" style="color:#e11d48;font-weight:700;">내 퍼스널 컬러 진단하고 커뮤니티에 참여하기 →</a></p>`;
}

function renderMyPageBody(): string {
  return `
          ${breadcrumb('mypage')}
          <h1 style="font-size:26px;line-height:1.35;margin:0 0 10px;color:#1c1917;">마이페이지 &amp; 내 파우치 보관함</h1>
          <p style="font-size:15px;color:#44403c;">컬러모어의 진단 기록, 저장한 추천 화장품 위시리스트(내 파우치), 스크랩한 뷰티 팁, 프로필을 한눈에 관리하는 페이지입니다. 회원가입이나 로그인이 없으며, 모든 기록은 현재 사용 중인 브라우저의 로컬 저장소(localStorage)에만 저장됩니다.</p>
          <h2 style="font-size:20px;margin:26px 0 8px;color:#1c1917;">마이페이지에서 할 수 있는 일</h2>
          <ul style="padding-left:20px;color:#44403c;">
            <li><strong>진단 기록:</strong> 지금까지 받은 AI 퍼스널 컬러 진단 결과를 다시 열어 보고, 필요 없는 기록은 삭제합니다.</li>
            <li><strong>내 파우치:</strong> 진단 리포트에서 추천받은 K-Beauty 립·블러셔·섀도우·파운데이션 중 마음에 드는 제품을 저장해 쇼핑할 때 컬러 비교 기준으로 활용합니다.</li>
            <li><strong>스크랩한 팁:</strong> 커뮤니티에서 저장한 뷰티 팁을 모아 봅니다.</li>
            <li><strong>프로필:</strong> 닉네임, 피부 타입, 평소 베이스 호수, 자기소개를 수정합니다.</li>
          </ul>
          <p style="margin-top:18px;padding:12px 14px;background:#fafaf9;border:1px solid #e7e5e4;border-radius:12px;color:#57534e;">브라우저 데이터를 삭제하거나 다른 기기·브라우저로 옮기면 저장된 기록은 함께 사라집니다.</p>
          <p style="margin-top:20px;"><a href="/" style="color:#e11d48;font-weight:700;">AI 퍼스널 컬러 진단 시작하기 →</a></p>`;
}

function renderResultBody(): string {
  return `
          ${breadcrumb('result')}
          <h1 style="font-size:26px;line-height:1.35;margin:0 0 10px;color:#1c1917;">퍼스널 컬러 진단 리포트</h1>
          <p style="font-size:15px;color:#44403c;">최근 AI 퍼스널 컬러 진단 결과를 정리해 보여주는 리포트 페이지입니다. 진단을 마치면 이 페이지에 베스트·워스트 컬러와 맞춤 K-Beauty 추천, 스타일링 가이드가 표시됩니다.</p>
          <h2 style="font-size:20px;margin:26px 0 8px;color:#1c1917;">진단 리포트에 담기는 내용</h2>
          <ul style="padding-left:20px;color:#44403c;">
            <li><strong>추출 색상:</strong> 피부·입술·눈동자·모발에서 추출한 4가지 HEX 색상 코드</li>
            <li><strong>진단 지표:</strong> 온도감(웜/쿨)·명도·채도·대비감 4가지 지표 해석</li>
            <li><strong>컬러 팔레트:</strong> 베스트 컬러 6색과 워스트 컬러 4색, HEX 코드와 활용 포인트</li>
            <li><strong>K-Beauty 추천:</strong> 립·블러셔·섀도우·파운데이션 추천과 내 파우치 담기</li>
            <li><strong>스타일링 가이드:</strong> 헤어 컬러, 주얼리 메탈, 패션 코디 조언</li>
          </ul>
          <p style="margin-top:18px;padding:12px 14px;background:#fffbeb;border:1px solid #fde68a;border-radius:12px;color:#57534e;"><strong>안내:</strong> 진단 결과는 최근 진단 기록이 현재 브라우저에 저장되어 있을 때만 표시되며, 기록이 없으면 AI 퍼스널 컬러 진단 화면으로 이동합니다. 컬러모어의 진단과 추천 정보는 뷰티·스타일링 참고용 콘텐츠이며 의학적 진단·치료를 대신하지 않습니다.</p>
          <p style="margin-top:20px;"><a href="/" style="color:#e11d48;font-weight:700;">내 얼굴로 AI 퍼스널 컬러 진단 받기 →</a></p>`;
}

function stripSectionStyle(sectionHtml: string, id: string): string {
  return sectionHtml.replace(new RegExp(`^<section id="${id}"[^>]*>`), `<section id="${id}">`);
}

function renderInfoBody(templateMain: string, page: 'about' | 'privacy' | 'terms' | 'contact'): string {
  const start = templateMain.indexOf(`<section id="${page}"`);
  const end = templateMain.indexOf('</section>', start);
  if (start < 0 || end < 0) return '';
  let section = stripSectionStyle(templateMain.slice(start, end + '</section>'.length), page);
  // 섹션 제목(h2)을 페이지 대표 제목(h1)으로 승격
  section = section.replace(
    /<h2 style="font-size:21px;color:#1c1917;">([\s\S]*?)<\/h2>/,
    (_match, heading: string) =>
      `<h1 style="font-size:24px;line-height:1.35;margin:0 0 14px;color:#1c1917;">${heading}</h1>`
  );
  // 자기 자신을 가리키는 '자세히 보기' 링크 문단 제거
  section = section.replace(new RegExp(`<p><a href="/${page}"[^>]*>[^<]*</a></p>`, 'g'), '');
  return `${breadcrumb(page)}\n          ${section.trim()}`;
}

function removeLdBlock(html: string, id: string): string {
  const pattern = new RegExp(`\\s*<script\\b[^>]*\\bid=["']${id}["'][^>]*>[\\s\\S]*?<\\/script>`, 'i');
  return html.replace(pattern, '');
}

function upsertHeadTag(html: string, pattern: RegExp, tag: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace('</head>', () => `    ${tag}\n  </head>`);
}

function applyHead(
  templateHtml: string,
  page: SeoPage,
  options: { keepFaq: boolean; keepHowTo: boolean; keepWebApp: boolean }
): string {
  const meta = ROUTE_META[page];
  const route = PAGE_PATHS[page];
  const url = `${SITE_URL}${route === '/' ? '/' : route}`;

  const descriptionTag = `<meta name="description" content="${escapeHtml(meta.description)}" />`;
  const canonicalTag = `<link rel="canonical" href="${url}" />`;
  const ogTitleTag = `<meta property="og:title" content="${escapeHtml(meta.title)}" />`;
  const ogDescriptionTag = `<meta property="og:description" content="${escapeHtml(meta.description)}" />`;
  const ogUrlTag = `<meta property="og:url" content="${url}" />`;
  const twitterTitleTag = `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`;
  const twitterDescriptionTag = `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`;
  const twitterUrlTag = `<meta name="twitter:url" content="${url}" />`;

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(meta.title)}</title>`);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']description["'][^>]*>/i, descriptionTag);
  html = upsertHeadTag(html, /<link\b[^>]*\brel=["']canonical["'][^>]*>/i, canonicalTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:title["'][^>]*>/i, ogTitleTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:description["'][^>]*>/i, ogDescriptionTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:url["'][^>]*>/i, ogUrlTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']twitter:title["'][^>]*>/i, twitterTitleTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']twitter:description["'][^>]*>/i, twitterDescriptionTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']twitter:url["'][^>]*>/i, twitterUrlTag);

  if (!options.keepWebApp) html = removeLdBlock(html, 'ld-webapp');
  if (!options.keepFaq) html = removeLdBlock(html, 'ld-faq');
  if (!options.keepHowTo) html = removeLdBlock(html, 'ld-howto');

  // 경로별 페이지에는 이미 본문 h1이 있으므로, <noscript> 안의 홈 제목 h1은 일반 문단으로 낮춰 h1을 하나만 둡니다.
  if (page !== 'diagnose') {
    html = html.replace(
      /(<noscript>[\s\S]*?)<h1>[\s\S]*?<\/h1>/,
      (_match, pre: string) =>
        `${pre}<p style="font-size:18px;font-weight:700;margin:0 0 8px;">컬러모어 (Colormore) — AI 퍼스널 컬러 진단</p>`
    );
  }

  // 경로별 WebPage + BreadcrumbList JSON-LD (기존 route-jsonld 스타일과 동일한 id 사용)
  html = html.replace(/\s*<script\b[^>]*\bid=["']route-jsonld["'][^>]*>[\s\S]*?<\/script>/gi, '');
  const items: Array<Record<string, unknown>> = [];
  if (page !== 'diagnose') {
    items.push({ '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_URL}/` });
  }
  items.push({
    '@type': 'ListItem',
    position: items.length + 1,
    name: page === 'diagnose' ? meta.title : BREADCRUMB_NAMES[page],
    item: url,
  });
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: 'ko',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#webapp` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: items,
    },
  ];
  const routeLdJson = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  const routeLdScript = `<script type="application/ld+json" id="route-jsonld">${routeLdJson}</script>`;
  html = html.replace('</head>', () => `    ${routeLdScript}\n  </head>`);

  return html;
}

function applyBody(
  html: string,
  bodyHtml: string,
  template: { prefix: string; suffix: string }
): string {
  const rootInner = `${template.prefix}\n        <main>\n          ${bodyHtml.trim()}\n        </main>${template.suffix}`;
  return html.replace(
    /<div id="root">[\s\S]*?(?=<noscript>)/,
    () => `<div id="root">${rootInner}\n    `
  );
}

export function personalColorSeoPrerenderPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'personalcolor-seo-prerender',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDir);
      const indexPath = path.join(distRoot, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const templateHtml = fs.readFileSync(indexPath, 'utf-8');

      // 템플릿(dist/index.html)의 정적 폴백 영역에서 머리말/꼬리말과 각 정책 섹션, FAQ를 추출합니다.
      const fallbackStart = templateHtml.indexOf('<div data-static-fallback="true"');
      const mainOpen = templateHtml.indexOf('<main>', fallbackStart);
      const mainClose = templateHtml.indexOf('</main>', mainOpen);
      const noscriptStart = templateHtml.indexOf('<noscript>', mainClose);
      if (fallbackStart < 0 || mainOpen < 0 || mainClose < 0 || noscriptStart < 0) {
        console.warn('[personalcolor-seo-prerender] 정적 폴백 블록을 찾지 못해 프리렌더를 건너뜁니다.');
        return;
      }
      const templateMain = templateHtml.slice(mainOpen + '<main>'.length, mainClose);
      const template = {
        prefix: templateHtml.slice(fallbackStart, mainOpen),
        suffix: templateHtml.slice(mainClose + '</main>'.length, noscriptStart),
      };

      const routePages: SeoPage[] = ['result', 'drape', 'guide', 'community', 'mypage', 'about', 'contact', 'privacy', 'terms'];

      for (const page of routePages) {
        let bodyHtml = '';
        let keepFaq = false;
        let keepHowTo = false;
        let keepWebApp = false;

        if (page === 'about' || page === 'privacy' || page === 'terms' || page === 'contact') {
          bodyHtml = renderInfoBody(templateMain, page);
        } else if (page === 'guide') {
          bodyHtml = renderGuideBody(templateMain);
          keepFaq = true;
        } else if (page === 'drape') {
          bodyHtml = renderDrapeBody();
        } else if (page === 'community') {
          bodyHtml = renderCommunityBody();
        } else if (page === 'mypage') {
          bodyHtml = renderMyPageBody();
        } else if (page === 'result') {
          bodyHtml = renderResultBody();
        }
        if (!bodyHtml) continue;

        const headApplied = applyHead(templateHtml, page, { keepFaq, keepHowTo, keepWebApp });
        const rendered = applyBody(headApplied, bodyHtml, template);
        const route = PAGE_PATHS[page];
        const cleanRoute = route.replace(/^\/+/, '').replace(/\/+$/, '');
        const targetPath = path.join(distRoot, `${cleanRoute}.html`);
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, rendered, 'utf-8');
      }
    },
  };
}
