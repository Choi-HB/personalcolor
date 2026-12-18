import React from 'react';
import {
  Sparkles,
  Palette,
  Sun,
  CheckCircle2,
  XCircle,
  BookOpen,
  HelpCircle,
  Layers,
  Crown,
  Scissors,
  Shirt,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { SEASON_PRESETS } from '../data/seasonData';
import { SeasonKey } from '../types/personalColor';

interface PersonalColorGuideSectionProps {
  onNavigateToDrape?: () => void;
  onNavigateToDiagnose?: () => void;
  showTopBanner?: boolean;
}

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

const CORE_PRINCIPLES = [
  {
    title: '1. 온도감 (Temperature: Warm vs Cool)',
    badge: '언더톤 기준',
    description:
      '피부 아래를 흐르는 혈관과 멜라닌·카로틴 색소의 조화로 결정됩니다. 노란빛과 황금빛이 감도는 옐로우 베이스(Warm)와 푸른빛·분홍빛이 감도는 블루 베이스(Cool)로 나뉘며, 웜톤은 아이보리·골드에서, 쿨톤은 퓨어 화이트·실버에서 피부 결이 정돈됩니다.',
  },
  {
    title: '2. 명도 (Value: 고명도 vs 저명도)',
    badge: '밝기 조절',
    description:
      '색상에 흰색이 얼마나 섞였는지(고명도) 혹은 검은색이 얼마나 섞였는지(저명도)를 뜻합니다. 피부가 맑고 가벼운 인상의 라이트 타입은 밝은 파스텔에서 다크서클이 옅어지며, 이목구비 골격이 뚜렷하고 짙은 딥 타입은 어두운 컬러를 입었을 때 얼굴 윤곽이 또렷해집니다.',
  },
  {
    title: '3. 채도 & 청탁도 (Chroma: 클리어 vs 뮤트)',
    badge: '선명함 정도',
    description:
      '원색에 가까울수록 고채도(클리어/브라이트), 회색빛이 섞여 부드러워질수록 저채도(뮤트/소프트)입니다. 맑은 색이 어울리는 브라이트 타입이 탁한 색을 입으면 안색이 흐려 보이고, 반대로 뮤트 타입이 형광빛 원색을 입으면 옷만 동동 뜨고 얼굴이 피곤해 보입니다.',
  },
  {
    title: '4. 대비감 (Contrast: 고대비 vs 저대비)',
    badge: '조화 밸런스',
    description:
      '피부 밝기와 눈동자·눈썹·모발 색상 간의 명도 차이를 의미합니다. 백옥 피부에 새까만 머리카락을 가진 겨울 쿨톤은 흑백 대비(고대비) 배색에서 압도적으로 세련돼 보이며, 피부와 모발 톤이 부드럽게 이어지는 여름·가을 뮤트 톤은 비슷한 톤끼리 매치(저대비 톤온톤)할 때 가장 조화롭습니다.',
  },
];

const BEAUTY_ARTICLES = [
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

const FAQ_ITEMS = [
  {
    q: '퍼스널 컬러는 나이나 계절에 따라 바뀔 수 있나요?',
    a: '피부 본연의 헤모글로빈·카로틴·멜라닌 기반 언더톤(웜/쿨) 자체는 쉽게 바뀌지 않지만, 햇빛 그을림, 피부 수분감, 노화로 인한 명도 변화에 따라 세부 타입(예: 라이트에서 뮤트로 이동)이나 선호 대비감은 조금씩 달라질 수 있습니다.',
  },
  {
    q: '브라운 톤이 안 어울리는 것 같은데, 정말 가을 웜톤일까요?',
    a: '브라운이라고 모두 같은 웜톤이 아닙니다. 회색빛이 섞인 코코아/모브 브라운은 여름 쿨 뮤트에 잘 맞고, 붉은 기가 빠진 황토·카라멜 브라운은 가을 웜톤에 맞습니다. 어떤 브라운에서 피부가 맑아 보이는지 가상 드레이핑으로 비교해 보세요.',
  },
  {
    q: '가을 웜톤인데 블랙(검은색) 옷을 꼭 입고 싶을 땐 어떻게 하나요?',
    a: '얼굴 바로 아래까지 올라오는 목폴라 블랙 대신 브이넥·스퀘어넥처럼 목선이 드러나는 디자인을 고르거나, 얼굴 가까이에 베이지·크림 스카프나 골드 네크리스를 더해 반사광을 따뜻하게 중화하면 깔끔하게 소화할 수 있습니다.',
  },
  {
    q: '셀프 촬영 시 카메라 앱 필터나 보정을 꺼야 하나요?',
    a: '네, 뷰티 카메라의 미백·피부 보정 필터는 피부 본연의 명도와 채도 데이터를 왜곡하므로 일반 기본 카메라로 필터 없이 촬영한 사진이 가장 정확합니다.',
  },
  {
    q: '진단 결과의 추천 화장품과 립 컬러는 어떻게 활용하나요?',
    a: '진단 리포트에서 내 얼굴에서 직접 추출한 4가지 고유 색상(피부·입술·눈동자·모발) HEX 코드를 복사해 두거나, 마음에 드는 K-Beauty 제품을 "내 파우치 담기"로 저장해 쇼핑 시 컬러 비교 기준으로 활용하실 수 있습니다.',
  },
  {
    q: '뉴트럴 톤(Neutral)이 나오면 웜톤과 쿨톤 중 무엇을 따라야 하나요?',
    a: '뉴트럴 톤은 온도의 극단보다 명도와 채도(밝고 맑은지, 차분하고 톤다운됐는지)에 훨씬 크게 반응합니다. 온도감에 얽매이기보다 본인의 베스트 명도·채도 구간(예: 라이트 vs 뮤트)을 우선 맞추고 상황에 따라 웜·쿨 포인트를 유연하게 섞어 보세요.',
  },
  {
    q: 'AI 퍼스널 컬러 진단은 어떤 원리로 동작하나요?',
    a: '사진 속 얼굴 영역을 정렬해 서버의 AI 분석 API로 피부 톤·언더톤·명도·채도·대비감과 눈동자·모발 색상을 분석합니다. 분석 결과를 4계절 12타입 기준으로 매칭하며, AI 분석이 지연되거나 실패하면 4계절 표준 프리셋으로 안내해 진단 흐름이 끊기지 않습니다.',
  },
  {
    q: '진단 기록과 내 사진은 어디에 저장되나요?',
    a: '컬러모어는 별도 회원가입이나 로그인이 없으며, 진단 기록·프로필·내 파우치·커뮤니티 글은 현재 사용 중인 브라우저의 로컬 저장소(localStorage)에 저장됩니다. 브라우저 데이터를 삭제하거나 다른 기기로 옮기면 저장된 기록은 함께 삭제됩니다.',
  },
  {
    q: '컬러모어는 무료인가요? 회원가입이 필요한가요?',
    a: '컬러모어의 AI 퍼스널 컬러 진단, 가상 드레이핑, 컬러 백과, 커뮤니티 기능은 모두 무료이며 회원가입이나 로그인 없이 바로 사용할 수 있습니다.',
  },
  {
    q: '가상 드레이핑은 실제 오프라인 진단과 어떻게 다른가요?',
    a: '가상 드레이핑은 16가지 계절별 대표 색상을 화면에서 얼굴 주변에 합성해 비교하는 시뮬레이션입니다. 모니터 색 보정, 촬영 조명, 카메라 화이트밸런스에 따라 보이는 색이 달라질 수 있으므로 참고용으로 활용하고, 실제 천 드레이핑이나 전문 컨설팅과 함께 보는 것을 권장합니다.',
  },
  {
    q: '추천 화장품 정보는 어떤 기준으로 제공되나요?',
    a: '4계절 12타입별로 널리 알려진 K-Beauty 제품과 컬러 예시를 제시합니다. 가격·재고·실제 발색은 판매처와 개인의 피부·입술 색에 따라 달라질 수 있으므로 구매 전 제품 검색 링크에서 확인하시길 권장합니다.',
  },
  {
    q: '컬러모어의 진단 결과는 의학적 진단인가요?',
    a: '아니요. 컬러모어의 퍼스널 컬러 진단과 가상 드레이핑, 추천 화장품 정보는 옷·메이크업·헤어 컬러를 고르는 데 도움을 주는 뷰티·스타일링 참고용 콘텐츠이며, 피부 질환이나 건강 상태를 확인하는 의학적 진단·치료를 대신하지 않습니다. 피부 고민이 있으신 경우 피부과 전문의와 상담하시기 바랍니다.',
  },
];

export const PersonalColorGuideSection: React.FC<PersonalColorGuideSectionProps> = ({
  onNavigateToDrape,
  onNavigateToDiagnose,
  showTopBanner = false,
}) => {
  return (
    <section
      aria-label="퍼스널 컬러 백과 및 스타일링 가이드"
      className="mt-12 space-y-12 text-stone-800"
    >
      {showTopBanner && (
        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-10 shadow-xs text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>K-Beauty 컬러 백과 & 스타일링 매거진</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            4계절 12타입 퍼스널 컬러 완벽 가이드
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            내 피부 본연의 언더톤과 명도·채도·대비감을 이해하면 실패 없는 인생 립스틱과 파운데이션,
            헤어 컬러, 옷장 코디를 과학적으로 완성할 수 있습니다.
          </p>
          {(onNavigateToDiagnose || onNavigateToDrape) && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {onNavigateToDiagnose && (
                <button
                  type="button"
                  onClick={onNavigateToDiagnose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs sm:text-sm font-bold hover:bg-stone-800 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-rose-300" />
                  <span>내 사진으로 AI 무료 진단하기</span>
                </button>
              )}
              {onNavigateToDrape && (
                <button
                  type="button"
                  onClick={onNavigateToDrape}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs sm:text-sm font-bold hover:bg-rose-100 transition-colors"
                >
                  <Palette className="w-4 h-4 text-rose-500" />
                  <span>가상 드레이핑 천 대보기</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Section 1: 4 Seasons Encyclopedia */}
      <article className="space-y-6">
        <div className="border-b border-stone-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>Personal Color Encyclopedia</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 mt-1">
              4계절 12타입 퍼스널 컬러 특징 & 베스트 팔레트 총정리
            </h2>
          </div>
          <p className="text-xs text-stone-500">
            계절별 피부 톤, 세부 타입, 추천 메이크업 & 스타일링 가이드
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SEASON_ORDER.map((key) => {
            const preset = SEASON_PRESETS[key];
            const subtypes = SEASON_SUBTYPES[key];

            return (
              <div
                key={key}
                className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${preset.badgeBg}`}
                      >
                        {preset.undertone} · {preset.toneCharacteristics.brightness} · {preset.toneCharacteristics.saturation}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-stone-900 mt-2">
                        {preset.name}
                      </h3>
                    </div>
                    <div
                      className="w-9 h-9 rounded-xl border border-black/10 shrink-0 shadow-xs"
                      style={{ backgroundColor: preset.accentColor }}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {preset.summary} {preset.detailedAnalysis}
                  </p>

                  {/* 12-type Breakdown */}
                  <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200/70 space-y-2">
                    <h4 className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-rose-500" />
                      <span>세부 3타입 분류</span>
                    </h4>
                    <ul className="space-y-1.5">
                      {subtypes.map((sub) => (
                        <li key={sub.name} className="text-xs text-stone-700 leading-snug">
                          <span className="font-bold text-stone-900">{sub.name}:</span> {sub.desc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Best Colors Swatches */}
                  <div>
                    <h4 className="text-xs font-bold text-stone-900 flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>얼굴빛을 살리는 베스트 컬러</span>
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {preset.bestPalette.slice(0, 6).map((c) => (
                        <div
                          key={c.hex}
                          className="rounded-lg border border-stone-200 p-1.5 bg-stone-50/50"
                        >
                          <div
                            className="w-full h-6 rounded border border-black/10 mb-1"
                            style={{ backgroundColor: c.hex }}
                          />
                          <p className="text-[11px] font-bold text-stone-800 truncate">{c.name.split(' (')[0]}</p>
                          <p className="text-[10px] font-mono text-stone-500">{c.hex}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Worst Colors Summary */}
                  <div>
                    <h4 className="text-xs font-bold text-stone-900 flex items-center gap-1.5 mb-1.5">
                      <XCircle className="w-3.5 h-3.5 text-rose-500" />
                      <span>피해야 할 워스트 컬러</span>
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {preset.worstPalette.map((w) => w.name.split(' (')[0]).join(', ')} 계열은{' '}
                      {preset.worstPalette[0]?.reason} 등의 영향이 있어 상의·립 메이크업에서는 주의가 필요합니다.
                    </p>
                  </div>

                  {/* Makeup, Hair & Styling Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-stone-100 text-xs">
                    <div className="bg-rose-50/40 border border-rose-100 rounded-xl p-3">
                      <span className="font-bold text-rose-800 block mb-1">추천 K-Beauty 립 & 베이스</span>
                      <p className="text-stone-700 leading-snug">
                        {preset.cosmetics.lip[0]?.brand} {preset.cosmetics.lip[0]?.name} ({preset.cosmetics.lip[0]?.shade}),{' '}
                        베이스 {preset.cosmetics.foundation.shade} ({preset.cosmetics.foundation.finish})
                      </p>
                    </div>
                    <div className="bg-amber-50/40 border border-amber-100 rounded-xl p-3">
                      <span className="font-bold text-amber-900 block mb-1 flex items-center gap-1">
                        <Crown className="w-3 h-3" />
                        <span>헤어 · 주얼리 · 코디</span>
                      </span>
                      <p className="text-stone-700 leading-snug">
                        {preset.stylingGuide.hairColors[0]?.name} 염색, {preset.stylingGuide.jewelry.type}.{' '}
                        {preset.stylingGuide.fashionAdvice[0]}
                      </p>
                    </div>
                  </div>
                </div>

                {onNavigateToDrape && (
                  <button
                    type="button"
                    onClick={onNavigateToDrape}
                    className="w-full py-2.5 px-4 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{preset.name.split(' (')[0]} 드레이프 천 직접 대보기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </article>

      {/* Section 2: 4 Core Color Principles */}
      <article className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
            Color Theory & Diagnostic Criteria
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 mt-1">
            정밀 퍼스널 컬러 진단을 결정하는 4대 핵심 지표
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">
            퍼스널 컬러는 단순히 "피부가 하얗다/어둡다"로 나뉘지 않습니다. 아래 4가지 색채 학문 기준의 조합으로
            가장 조화로운 12가지 세부 타입을 판별합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORE_PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-xl bg-stone-50/80 border border-stone-200/80 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm sm:text-base font-extrabold text-stone-900">{item.title}</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-stone-200 text-stone-600 shrink-0">
                  {item.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </article>

      {/* Section 3: Self Checklist & Practical K-Beauty Columns */}
      <article className="space-y-6">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5" />
            <span>K-Beauty Styling Magazine</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 mt-1">
            실전 뷰티 칼럼 & 셀프 컬러 매칭 노하우
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {BEAUTY_ARTICLES.map((article) => (
            <div
              key={article.title}
              className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100">
                  {article.category}
                </span>
                <span className="text-stone-500">{article.readTime}</span>
              </div>
              <h3 className="text-base font-extrabold text-stone-900 leading-snug">
                {article.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{article.summary}</p>
              <ul className="space-y-2 pt-2 border-t border-stone-100">
                {article.points.map((pt, idx) => (
                  <li key={idx} className="text-xs text-stone-700 flex items-start gap-2 leading-relaxed">
                    <span className="w-4 h-4 rounded-full bg-stone-100 text-stone-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </article>

      {/* Section 4: Styling Quick Comparison Matrix */}
      <article className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Shirt className="w-5 h-5 text-rose-500" />
          <h2 className="text-lg sm:text-xl font-extrabold text-stone-900">
            한눈에 비교하는 웜톤 vs 쿨톤 자가 체크표
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-stone-700">
                <th className="py-3 px-4 font-bold">비교 항목</th>
                <th className="py-3 px-4 font-bold text-amber-800">웜톤 (봄 웜 · 가을 웜)</th>
                <th className="py-3 px-4 font-bold text-indigo-800">쿨톤 (여름 쿨 · 겨울 쿨)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              <tr>
                <td className="py-3 px-4 font-bold text-stone-900">화이트 계열 상의</td>
                <td className="py-3 px-4">아이보리 · 크림 · 에크루 화이트에서 편안함</td>
                <td className="py-3 px-4">형광기 도는 퓨어 화이트 · 스노우 화이트가 깔끔함</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-stone-900">어울리는 주얼리</td>
                <td className="py-3 px-4">옐로우 골드 · 샴페인 골드 · 로즈 골드</td>
                <td className="py-3 px-4">실버 · 화이트 골드 · 플래티넘 · 진주</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-stone-900">립 포인트 컬러</td>
                <td className="py-3 px-4">피치 코랄 · 살구 · 오렌지 레드 · 칠리 브릭</td>
                <td className="py-3 px-4">로즈 핑크 · 베어 모브 · 라즈베리 · 체리 플럼</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-stone-900">자연광 눈동자 & 모발</td>
                <td className="py-3 px-4">따뜻한 갈색 · 황갈색 광택</td>
                <td className="py-3 px-4">붉은기 없는 흑갈색 · 차콜 · 짙은 블랙</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-stone-900 flex items-center gap-1">
                  <Scissors className="w-3.5 h-3.5 text-stone-500" />
                  <span>추천 염색 톤</span>
                </td>
                <td className="py-3 px-4">밀크 브라운 · 허니 베이지 · 초코 브라운</td>
                <td className="py-3 px-4">애쉬 브라운 · 코코아 애쉬 · 블루 블랙</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      {/* Section 5: FAQ */}
      <article className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-rose-500" />
          <h2 className="text-lg sm:text-xl font-extrabold text-stone-900">
            퍼스널 컬러 진단 자주 묻는 질문 (FAQ)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQ_ITEMS.map((faq) => (
            <div
              key={faq.q}
              className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5"
            >
              <h3 className="text-xs sm:text-sm font-bold text-stone-900">Q. {faq.q}</h3>
              <p className="text-xs text-stone-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-stone-500 bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-3 leading-relaxed">
          <strong className="text-stone-700">참고:</strong> 이 페이지의 퍼스널 컬러 정보와 진단 결과는 옷·메이크업·헤어 컬러를 고르는 데 도움을 주는
          뷰티·스타일링 참고용 콘텐츠이며, 피부 질환이나 건강 상태를 확인하는 의학적 진단·치료를 대신하지 않습니다.
        </p>
      </article>
    </section>
  );
};
