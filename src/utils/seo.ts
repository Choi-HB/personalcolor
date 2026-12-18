export type SeoTab = 'diagnose' | 'result' | 'drape' | 'guide' | 'community' | 'mypage';
export type InfoPage = 'about' | 'privacy' | 'terms' | 'contact';
export type SeoPage = SeoTab | InfoPage;

export const SITE_URL = 'https://personalcolor-ao0.pages.dev';
export const SITE_NAME = '컬러모어 (Colormore)';

export const PAGE_PATHS: Record<SeoPage, string> = {
  diagnose: '/',
  result: '/result',
  drape: '/drape',
  guide: '/guide',
  community: '/community',
  mypage: '/mypage',
  about: '/about',
  privacy: '/privacy',
  terms: '/terms',
  contact: '/contact',
};

export const INFO_PAGES: InfoPage[] = ['about', 'privacy', 'terms', 'contact'];

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<SeoPage, RouteMeta> = {
  diagnose: {
    title: '컬러모어 - AI 퍼스널 컬러 진단 & 4계절 12타입 가이드',
    description:
      '사진 한 장으로 피부 언더톤·명도·채도·대비감을 분석해 봄 웜톤부터 겨울 쿨톤까지 4계절 12타입 퍼스널 컬러와 맞춤 K-Beauty 화장품, 헤어·주얼리 스타일링을 무료로 추천합니다.',
  },
  result: {
    title: '퍼스널 컬러 진단 리포트 & 맞춤 화장품 - 컬러모어',
    description:
      'AI 퍼스널 컬러 진단 결과 리포트: 베스트·워스트 컬러 10색, 피부·입술·눈동자·모발 HEX 코드, 4계절 타입별 추천 립·블러셔·섀도우·파운데이션과 헤어·주얼리 가이드.',
  },
  drape: {
    title: '가상 컬러 드레이핑(천 대보기) 시뮬레이션 - 컬러모어',
    description:
      '온라인 퍼스널 컬러 드레이핑: 16가지 계절별 대표 천을 얼굴에 대보고 웜톤 vs 쿨톤을 2분할 비교하며 다크서클·혈색 변화를 확인하는 무료 가상 드레이핑 랩.',
  },
  guide: {
    title: '4계절 12타입 퍼스널 컬러 백과 & 스타일링 매거진 - 컬러모어',
    description:
      '봄 웜·여름 쿨·가을 웜·겨울 쿨 4계절 12타입 퍼스널 컬러 특징, 베스트·워스트 컬러, 퍼스널 컬러 진단 원리 4대 지표, 메이크업·헤어·주얼리 가이드와 자주 묻는 질문(FAQ).',
  },
  community: {
    title: '퍼스널 컬러 뷰티 팁 & K-Beauty 커뮤니티 - 컬러모어',
    description:
      '같은 퍼스널 컬러 톤 회원들과 인생 립 발색, 실패 없는 파운데이션 호수, 올리브영 세일 꿀조합 등 K-Beauty 뷰티 팁과 후기를 나누는 커뮤니티.',
  },
  mypage: {
    title: '마이페이지 & 내 파우치 보관함 - 컬러모어',
    description:
      '내 퍼스널 컬러 진단 기록, 추천 화장품 위시리스트(내 파우치), 스크랩한 뷰티 팁을 한눈에 관리하는 컬러모어 마이페이지.',
  },
  about: {
    title: '서비스 소개 - 컬러모어(Colormore)는 어떤 사이트인가요? | 컬러모어',
    description:
      '컬러모어는 사진 한 장으로 4계절 12타입 퍼스널 컬러를 진단하고 K-Beauty 스타일링을 추천하는 무료 웹 서비스입니다. 운영 철학, 콘텐츠의 성격, 데이터 처리 방식을 소개합니다.',
  },
  privacy: {
    title: '개인정보처리방침 | 컬러모어',
    description:
      '컬러모어의 개인정보처리방침: 진단 사진 처리 방식, 브라우저 로컬 저장소(localStorage) 이용, Google AdSense 쿠키 및 맞춤형 광고 거부 방법 안내.',
  },
  terms: {
    title: '이용약관 | 컬러모어',
    description:
      '컬러모어 서비스 이용약관: 서비스 내용, 콘텐츠의 참고용 성격(의학적 진단 아님), 커뮤니티 이용 수칙, 지식재산권과 책임 범위 안내.',
  },
  contact: {
    title: '문의하기 - 서비스 문의·버그 신고·제휴 | 컬러모어',
    description:
      '컬러모어 이용 중 불편한 점, 버그 신고, 기능 제안, 개인정보 및 제휴 문의를 보내는 공식 연락처 안내입니다.',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function getRouteMeta(page: SeoPage): RouteMeta {
  return ROUTE_META[page] || ROUTE_META.diagnose;
}

export function getRouteUrl(page: SeoPage): string {
  return `${SITE_URL}${PAGE_PATHS[page] || '/'}`;
}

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

export function applyRouteSeo(page: SeoPage): void {
  if (typeof document === 'undefined') return;
  const meta = getRouteMeta(page);
  const url = getRouteUrl(page);

  document.title = meta.title;
  document.documentElement.lang = 'ko';

  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large');
  upsertMeta('name', 'author', '컬러모어 (Colormore)');
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:locale', 'ko_KR');
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', url);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:url', url);
  upsertLink('canonical', url);

  // Route-specific structured data (BreadcrumbList) kept separate from static JSON-LD
  let ld = document.getElementById('route-jsonld') as HTMLScriptElement | null;
  if (!ld) {
    ld = document.createElement('script');
    ld.id = 'route-jsonld';
    ld.type = 'application/ld+json';
    document.head.appendChild(ld);
  }
  const items: Array<Record<string, unknown>> = [];
  if (page !== 'diagnose') {
    items.push({
      '@type': 'ListItem',
      position: 1,
      name: BREADCRUMB_NAMES.diagnose,
      item: `${SITE_URL}/`,
    });
  }
  items.push({
    '@type': 'ListItem',
    position: items.length + 1,
    name: page === 'diagnose' ? meta.title : BREADCRUMB_NAMES[page],
    item: url,
  });
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
  ld.textContent = JSON.stringify(breadcrumb);
}

export { ROUTE_META };
