import { PersonalColorResult, RecommendedCosmetic, SeasonKey } from '../types/personalColor';

export interface SeasonPreset {
  key: SeasonKey;
  name: string;
  nameEn: string;
  subType: string;
  badgeBg: string;
  badgeTextColor: string;
  accentColor: string;
  summary: string;
  keywords: string[];
  undertone: 'Warm' | 'Cool' | 'Neutral-Warm' | 'Neutral-Cool';
  drapePalette: string[];
  bestPalette: Array<{ hex: string; name: string; description: string }>;
  worstPalette: Array<{ hex: string; name: string; reason: string }>;
  features: {
    skinTone: { hex: string; name: string; label: string };
    lipTone: { hex: string; name: string; label: string };
    eyeColor: { hex: string; name: string; label: string };
    hairColor: { hex: string; name: string; label: string };
  };
  metrics: {
    warmthScore: number;
    brightnessScore: number;
    clarityScore: number;
    contrastScore: number;
  };
  toneCharacteristics: {
    brightness: '고명도' | '중명도' | '저명도';
    saturation: '고채도' | '중채도' | '저채도';
    temperature: '웜 (Warm)' | '쿨 (Cool)' | '뉴트럴 (Neutral)';
    contrast: '고대비' | '중대비' | '저대비';
  };
  cosmetics: {
    lip: RecommendedCosmetic[];
    blush: RecommendedCosmetic[];
    eyeshadow: RecommendedCosmetic[];
    foundation: {
      shade: string;
      undertone: string;
      finish: string;
      tip: string;
    };
  };
  stylingGuide: {
    hairColors: Array<{ name: string; hex: string; tip: string }>;
    jewelry: { type: string; reason: string };
    fashionAdvice: string[];
    stylingSummary: string;
  };
  detailedAnalysis: string;
}

export const SEASON_PRESETS: Record<SeasonKey, SeasonPreset> = {
  spring: {
    key: 'spring',
    name: '봄 웜톤 (Spring Warm)',
    nameEn: 'Spring Warm',
    subType: '봄 웜 라이트 / 브라이트 (Spring Light & Bright)',
    badgeBg: 'bg-amber-50 border-amber-200 text-amber-800',
    badgeTextColor: 'text-amber-800',
    accentColor: '#F97316',
    summary: '햇살처럼 화사하고 생기 넘치는 노란 베이스의 밝고 맑은 컬러가 어울리는 타입입니다.',
    keywords: ['화사함', '생기', '클리어', '피치코랄', '고명도/중고채도'],
    undertone: 'Warm',
    drapePalette: ['#FED7AA', '#FDBA74', '#F472B6', '#FDE047', '#86EFAC', '#BAE6FD'],
    bestPalette: [
      { hex: '#FF7F50', name: '피치 코랄 (Peach Coral)', description: '얼굴에 즉각적으로 혈색을 불어넣는 대표 베스트' },
      { hex: '#FFB3BA', name: '파스텔 살구 (Pastel Apricot)', description: '맑고 투명한 피부 표현에 완벽한 연출' },
      { hex: '#FFD166', name: '버터 옐로우 (Butter Yellow)', description: '노란 기가 도는 피부를 더욱 화사하게 밝힘' },
      { hex: '#70D6BC', name: '민트 애플 (Mint Apple)', description: '경쾌하고 발랄한 분위기를 주는 포인트 컬러' },
      { hex: '#FF6B6B', name: '소프트 워터멜론 (Soft Watermelon)', description: '브라이트 타입의 선명한 립 포인트 컬러' },
      { hex: '#FFF2CC', name: '아이보리 크림 (Ivory Cream)', description: '얼굴을 칙칙함 없이 정돈해주는 기본 화이트 대체' },
    ],
    worstPalette: [
      { hex: '#1C1917', name: '차콜 블랙 (Charcoal Black)', reason: '이목구비의 생기를 빼앗고 피부 톤이 칙칙해 보임' },
      { hex: '#881337', name: '딥 버건디 (Deep Burgundy)', reason: '봄의 맑은 혈색과 충돌하여 나이 들어 보일 수 있음' },
      { hex: '#71717A', name: '애쉬 그레이 (Ash Grey)', reason: '회색빛이 봄 웜톤의 따뜻한 광채를 덮어버림' },
      { hex: '#1E1B4B', name: '다크 네이비 (Dark Navy)', reason: '대비감이 너무 강해 인상이 무거워짐' },
    ],
    features: {
      skinTone: { hex: '#F9E4D4', name: '생기있는 피치 아이보리', label: '피부 베이스' },
      lipTone: { hex: '#EA7A70', name: '따뜻한 내추럴 코랄', label: '본연 입술톤' },
      eyeColor: { hex: '#5C3E26', name: '맑은 브라운 & 헤이즐', label: '눈동자 색상' },
      hairColor: { hex: '#3B2F2F', name: '자연스러운 웜 다크브라운', label: '자연 모발톤' },
    },
    metrics: {
      warmthScore: 82,
      brightnessScore: 78,
      clarityScore: 85,
      contrastScore: 58,
    },
    toneCharacteristics: {
      brightness: '고명도',
      saturation: '중채도',
      temperature: '웜 (Warm)',
      contrast: '중대비',
    },
    cosmetics: {
      lip: [
        {
          id: 'spring-lip-1',
          category: 'lip',
          brand: '롬앤 (Rom&nd)',
          name: '쥬시 래스팅 틴트',
          shade: '07 쥬쥬브 (Jujube)',
          hex: '#DF5E54',
          finish: '워터 글로우 / 촉촉한 광택',
          tip: '입술 안쪽부터 부드럽게 그라데이션하여 탱글한 과즙 립을 완성해보세요.',
          tag: '인생틴트',
        },
        {
          id: 'spring-lip-2',
          category: 'lip',
          brand: '데이지크 (Dasique)',
          name: '쥬시 듀이 틴트',
          shade: '03 피치 듀 (Peach Dew)',
          hex: '#FF8A80',
          finish: '맑은 이슬 텍스처',
          tip: '봄 라이트의 데일리 틴트로 입술 본연의 투명감을 극대화합니다.',
          tag: '데일리',
        },
        {
          id: 'spring-lip-3',
          category: 'lip',
          brand: '페리페라 (Peripera)',
          name: '잉크 무드 글로이 틴트',
          shade: '01 틴기생기 (Best Beige Menu)',
          hex: '#E06B55',
          finish: '탱글 젤리 광택',
          tip: '웜 베이지 베이스에 코랄 한 방울로 부담 없는 무드를 연출합니다.',
          tag: '가성비甲',
        },
      ],
      blush: [
        {
          id: 'spring-blush-1',
          category: 'blush',
          brand: '크리니크 (Clinique)',
          name: '치크 팝 (Cheek Pop)',
          shade: '05 누드 팝 (Nude Pop)',
          hex: '#E5A486',
          tip: '광대 바깥쪽에서 안쪽으로 쓸어주어 고급스러운 은은한 윤광을 줍니다.',
        },
        {
          id: 'spring-blush-2',
          category: 'blush',
          brand: '롬앤 (Rom&nd)',
          name: '베러 댄 치크',
          shade: 'W02 스트로베리 밀크 & 피치칩',
          hex: '#F7A78C',
          tip: '볼 중앙에 톡톡 얹어 아기 피부 같은 복숭아빛 블러셔를 연출하세요.',
        },
      ],
      eyeshadow: [
        {
          id: 'spring-eye-1',
          category: 'eyeshadow',
          brand: '클리오 (Clio)',
          name: '프로 아이 팔레트 에어',
          shade: '01 코랄 스튜디오',
          hex: '#E8A588',
          additionalHex: ['#F7D2C4', '#DDA084', '#C38268', '#F5C6A5'],
          tip: '과한 펄보다는 쉬머한 샴페인 골드와 살구 베이스를 얇게 레이어링하세요.',
        },
        {
          id: 'spring-eye-2',
          category: 'eyeshadow',
          brand: '데이지크 (Dasique)',
          name: '무드 섀도우 팔레트',
          shade: '01 웜 베이직',
          hex: '#DFB095',
          additionalHex: ['#F9E2D2', '#D39C78', '#9F684B', '#FFD199'],
          tip: '탁한 회색빛 음영은 피하고 화사한 밀크티 음영으로 깊이감을 잡으세요.',
        },
      ],
      foundation: {
        shade: '21호 W (아이보리 웜 베이스)',
        undertone: '옐로우-피치 뉴트럴',
        finish: '자연스러운 세미글로우 / 세미매트',
        tip: '너무 핑크기가 강한 베이스는 피하고 상아빛 옐로우-피치 베이스로 맑게 밝혀주세요.',
      },
    },
    stylingGuide: {
      hairColors: [
        { name: '밀크 브라운 (Milk Brown)', hex: '#825C43', tip: '피부 톤을 한층 더 투명하고 부드럽게 정돈' },
        { name: '코랄 브라운 (Coral Brown)', hex: '#9C5841', tip: '봄 웜톤 특유의 생기와 이목구비 부각' },
        { name: '내추럴 골든 브라운 (Golden Brown)', hex: '#734E2F', tip: '햇빛 아래서 자연스러운 윤기를 줌' },
      ],
      jewelry: {
        type: '옐로우 골드 & 로즈 골드',
        reason: '차가운 실버보다는 따뜻한 광택의 샴페인 골드나 로즈 골드가 피부에 부드럽게 녹아듭니다.',
      },
      fashionAdvice: [
        '순백색(새하얀 화이트)보다는 아이보리, 크림, 버터 톤의 상의를 매치하세요.',
        '무거운 블랙 아우터 안에는 피치, 살구, 민트 이너를 레이어드하여 얼굴빛을 살려주세요.',
        '린넨, 가벼운 코튼, 부드러운 니트 등 공기감이 느껴지는 가벼운 소재가 잘 어울립니다.',
      ],
      stylingSummary: '봄 웜톤의 핵심은 "투명감"과 "생기"입니다. 무거운 탁색이나 짙은 그레이시 톤을 걷어내고 밝고 산뜻한 톤을 가까이할 때 가장 빛납니다.',
    },
    detailedAnalysis:
      '회원님의 피부는 노란빛과 피치빛이 은은하게 어우러진 맑은 웜 베이스입니다. 채도가 너무 높거나 탁한 색상보다는, 따뜻하고 생동감 있는 피치, 코랄, 살구빛이 얼굴의 다크서클과 그림자를 지워주며 뽀샤시한 광채를 살려줍니다. 립은 매트한 제형보다는 수분감이 감도는 물먹은 립이 최상의 조합입니다.',
  },

  summer: {
    key: 'summer',
    name: '여름 쿨톤 (Summer Cool)',
    nameEn: 'Summer Cool',
    subType: '여름 쿨 라이트 / 뮤트 (Summer Light & Mute)',
    badgeBg: 'bg-sky-50 border-sky-200 text-sky-800',
    badgeTextColor: 'text-sky-800',
    accentColor: '#0EA5E9',
    summary: '안개가 낀 듯 뽀얗고 청량하며, 은은하고 부드러운 블루 베이스의 파스텔 컬러가 어울리는 타입입니다.',
    keywords: ['청초함', '뽀얌', '파스텔', '라벤더핑크', '고명도/저중채도'],
    undertone: 'Cool',
    drapePalette: ['#E0F2FE', '#BAE6FD', '#FBCFE8', '#F5D0FE', '#E2E8F0', '#C7D2FE'],
    bestPalette: [
      { hex: '#F472B6', name: '베이비 핑크 (Baby Pink)', description: '맑은 쿨톤 피부에 형광등을 켜주는 정석 핑크' },
      { hex: '#C084FC', name: '소프트 라벤더 (Soft Lavender)', description: '노란기를 싹 잡아주는 청순한 시그니처 톤' },
      { hex: '#7DD3FC', name: '아이스 스카이 블루 (Ice Sky Blue)', description: '얼굴을 한층 뽀얗고 깨끗하게 연출' },
      { hex: '#CBD5E1', name: '포그 그레이 (Fog Grey)', description: '블랙을 대신하여 우아한 분위기를 만드는 베이스' },
      { hex: '#FDA4AF', name: '로즈 쿼츠 (Rose Quartz)', description: '여름 뮤트에게 어울리는 부드러운 말린장미' },
      { hex: '#F1F5F9', name: '오프 화이트 (Off White)', description: '푸른빛이 감도는 맑고 시원한 화이트' },
    ],
    worstPalette: [
      { hex: '#EA580C', name: '비비드 오렌지 (Vivid Orange)', reason: '피부의 노란기와 붉은기가 부각되어 얼룩덜룩해 보임' },
      { hex: '#B45309', name: '카라멜 머스타드 (Mustard)', reason: '안색이 누렇게 뜨고 피로해 보이는 역효과' },
      { hex: '#78350F', name: '다크 카키 (Dark Khaki)', reason: '여름 쿨톤 특유의 뽀얀 투명감을 텁텁하게 만듦' },
      { hex: '#831843', name: '웜 토마토 레드 (Warm Tomato)', reason: '입술만 둥둥 뜨는 언밸런스 연출' },
    ],
    features: {
      skinTone: { hex: '#FAECE9', name: '투명하고 뽀얀 핑크 아이보리', label: '피부 베이스' },
      lipTone: { hex: '#D87487', name: '푸른빛이 도는 모브 핑크', label: '본연 입술톤' },
      eyeColor: { hex: '#3B3639', name: '소프트 애쉬 차콜 브라운', label: '눈동자 색상' },
      hairColor: { hex: '#262426', name: '잿빛이 도는 흑갈색', label: '자연 모발톤' },
    },
    metrics: {
      warmthScore: 22,
      brightnessScore: 82,
      clarityScore: 68,
      contrastScore: 42,
    },
    toneCharacteristics: {
      brightness: '고명도',
      saturation: '저채도',
      temperature: '쿨 (Cool)',
      contrast: '저대비',
    },
    cosmetics: {
      lip: [
        {
          id: 'summer-lip-1',
          category: 'lip',
          brand: '롬앤 (Rom&nd)',
          name: '쥬시 래스팅 틴트',
          shade: '25 베어 그레이프 (Bare Grape)',
          hex: '#B96778',
          finish: '청순 물막 광택',
          tip: '모브 핑크에 쿨 그레이가 살짝 섞여 여름 쿨톤 라이트/뮤트 모두의 정석 립.',
          tag: '원탑인생템',
        },
        {
          id: 'summer-lip-2',
          category: 'lip',
          brand: '페리페라 (Peripera)',
          name: '잉크 무드 글로이 틴트',
          shade: '04 갓기천사 (Pink Youth)',
          hex: '#EB7792',
          finish: '청량한 이슬 광택',
          tip: '여름 라이트 타입에게 얼굴빛을 즉각적으로 화사하게 밝혀줍니다.',
          tag: '여쿨라이트',
        },
        {
          id: 'summer-lip-3',
          category: 'lip',
          brand: '클리오 (Clio)',
          name: '크리스탈 글램 틴트',
          shade: '06 데일리 모브',
          hex: '#9F5B6E',
          finish: '유리알 코팅',
          tip: '차분하고 분위기 있는 음영 메이크업에 안성맞춤입니다.',
          tag: '여쿨뮤트',
        },
      ],
      blush: [
        {
          id: 'summer-blush-1',
          category: 'blush',
          brand: '롬앤 (Rom&nd)',
          name: '베러 댄 치크',
          shade: 'C02 블루베리 칩 (Blueberry Chip)',
          hex: '#DBA8B8',
          tip: '모공을 블러 처리하듯 매끈하게 감싸며 뽀얀 쿨 핑크빛 볼을 완성합니다.',
        },
        {
          id: 'summer-blush-2',
          category: 'blush',
          brand: '크리니크 (Clinique)',
          name: '치크 팝',
          shade: '15 팬지 팝 (Pansy Pop)',
          hex: '#C688AF',
          tip: '보랏빛 라벤더 컬러가 홍조를 완벽히 중화시켜 깨끗한 피부를 연출합니다.',
        },
      ],
      eyeshadow: [
        {
          id: 'summer-eye-1',
          category: 'eyeshadow',
          brand: '웨이크메이크 (Wakemake)',
          name: '소프트 블러링 아이팔레트',
          shade: '02 라이브리 블러링',
          hex: '#D7AEB7',
          additionalHex: ['#F7E1E6', '#CCA0AB', '#A07682', '#7D5A64'],
          tip: '붉은기나 노란기를 뺀 애쉬 라벤더와 로즈 음영으로 부드러운 눈매를 연출하세요.',
        },
        {
          id: 'summer-eye-2',
          category: 'eyeshadow',
          brand: '데이지크 (Dasique)',
          name: '아이섀도우 팔레트',
          shade: '16 바이올렛 니트',
          hex: '#C99EAF',
          additionalHex: ['#EDE1E6', '#B78C9E', '#8C6778', '#E6C9D8'],
          tip: '과한 딥 브라운은 피하고 맑고 투명한 쉬머 펄 위주로 얹는 것이 훨씬 예쁩니다.',
        },
      ],
      foundation: {
        shade: '21호 C (핑크-로즈 쿨 베이스)',
        undertone: '핑크-아이보리 쿨톤',
        finish: '보송하고 투명한 세미매트 / 시어 글로우',
        tip: '노란 옐로우 베이스는 피하고 핑크빛이 섞인 맑은 상아색 베이스를 추천합니다.',
      },
    },
    stylingGuide: {
      hairColors: [
        { name: '애쉬 브라운 (Ash Brown)', hex: '#5E524D', tip: '붉은기와 노란기를 잡고 청초한 무드 부여' },
        { name: '애쉬 그레이지 (Ash Greige)', hex: '#69605C', tip: '도회적이고 세련된 차분함' },
        { name: '자연 흑갈색 (Natural Soft Black)', hex: '#262426', tip: '너무 쨍한 블랙보다 부드러운 소프트 흑갈색' },
      ],
      jewelry: {
        type: '실버, 화이트 골드, 백금',
        reason: '노란 골드는 쿨톤 피부의 투명함을 가릴 수 있어, 차갑고 깔끔한 실버 계열이 베스트입니다.',
      },
      fashionAdvice: [
        '새하얀 화이트 셔츠, 라이트 데님, 소프트 그레이 가디건이 훌륭한 기본 아이템입니다.',
        '강한 콘트라스트보다는 상하의 톤온톤(Tone on tone) 배색으로 소프트하게 연결하세요.',
        '쉬폰, 오간자, 부드러운 캐시미어 등 차르르 흐르는 유려한 텍스처를 추천합니다.',
      ],
      stylingSummary: '여름 쿨톤은 "자연스러운 청초함"이 무기입니다. 진한 색조나 두터운 화장보다는, 한 듯 안 한 듯 투명한 메이크업이 본연의 매력을 200% 끌어올립니다.',
    },
    detailedAnalysis:
      '회원님의 피부는 푸른빛이 감도는 핑크 베이스로, 피부 층이 얇고 투명한 편입니다. 노란기나 붉은기가 강한 웜톤 색조를 바르면 얼굴이 칙칙해 보이거나 붉은기가 올라올 수 있습니다. 딸기우유 핑크, 연보라, 소라색 등 은은하고 시원한 파스텔 톤과 모브 계열 색상이 피부를 가장 깨끗하고 화사하게 밝혀줍니다.',
  },

  autumn: {
    key: 'autumn',
    name: '가을 웜톤 (Autumn Warm)',
    nameEn: 'Autumn Warm',
    subType: '가을 웜 뮤트 / 딥 (Autumn Mute & Deep)',
    badgeBg: 'bg-orange-50 border-orange-200 text-orange-900',
    badgeTextColor: 'text-orange-900',
    accentColor: '#C2410C',
    summary: '깊고 그윽한 분위기, 차분하고 성숙한 골드와 브라운 베이스의 따뜻한 컬러가 어울리는 타입입니다.',
    keywords: ['분위기', '그윽함', '음영', '브릭칠리', '중저명도/중고채도'],
    undertone: 'Warm',
    drapePalette: ['#FED7AA', '#FDBA74', '#F97316', '#B45309', '#78350F', '#451A03'],
    bestPalette: [
      { hex: '#B91C1C', name: '칠리 레드 (Chili Brick Red)', description: '가을 웜톤을 대표하는 고혹적인 시그니처 립' },
      { hex: '#C27803', name: '카라멜 머스타드 (Caramel Mustard)', description: '고급스럽고 따뜻한 가을의 풍부한 무드' },
      { hex: '#A16207', name: '올리브 카키 (Olive Khaki)', description: '차분하면서도 세련된 분위기를 연출' },
      { hex: '#9A3412', name: '테라코타 번트 (Terracotta Burnt)', description: '풍부한 음영감을 살려주는 베스트 컬러' },
      { hex: '#78350F', name: '딥 에스프레소 (Deep Espresso)', description: '이목구비를 또렷하고 깊이 있게 잡아줌' },
      { hex: '#D7B19D', name: '소프트 오트밀 베이지 (Oatmeal Beige)', description: '부드럽고 포근한 스킨 톤 베이스' },
    ],
    worstPalette: [
      { hex: '#38BDF8', name: '쿨 스카이 블루 (Cool Sky Blue)', reason: '얼굴에 푸른빛 그림자가 지며 생기 없이 질려 보임' },
      { hex: '#F472B6', name: '형광 핫핑크 (Neon Hot Pink)', reason: '색깔만 둥둥 뜨고 피부 톤이 어두워 보임' },
      { hex: '#D8B4FE', name: '파스텔 라벤더 (Pastel Lavender)', reason: '가을 특유의 깊은 혈색을 없애 창백해짐' },
      { hex: '#E2E8F0', name: '쿨 아이시 실버 (Cool Icy Silver)', reason: '따뜻한 골드 톤과 부조화를 일으킴' },
    ],
    features: {
      skinTone: { hex: '#F0D1BD', name: '그윽하고 따뜻한 내추럴 웜 베이지', label: '피부 베이스' },
      lipTone: { hex: '#BA5D53', name: '차분한 말린 장미 브릭', label: '본연 입술톤' },
      eyeColor: { hex: '#452B1B', name: '깊고 짙은 웜 다크 브라운', label: '눈동자 색상' },
      hairColor: { hex: '#2A1C14', name: '풍부하고 차분한 딥 브라운', label: '자연 모발톤' },
    },
    metrics: {
      warmthScore: 88,
      brightnessScore: 42,
      clarityScore: 48,
      contrastScore: 72,
    },
    toneCharacteristics: {
      brightness: '중명도',
      saturation: '중채도',
      temperature: '웜 (Warm)',
      contrast: '중대비',
    },
    cosmetics: {
      lip: [
        {
          id: 'autumn-lip-1',
          category: 'lip',
          brand: '맥 (MAC)',
          name: '러스터글래스 립스틱',
          shade: '544 비즈니스 캐주얼 / 칠리 (Chili)',
          hex: '#A5362B',
          finish: '촉촉한 벨벳 & 새틴',
          tip: '가을 웜톤의 독보적인 대표 컬러로 톡톡 두드려 바르면 데일리, 풀립은 분위기 여신 완성.',
          tag: '레전드아이템',
        },
        {
          id: 'autumn-lip-2',
          category: 'lip',
          brand: '힌스 (Hince)',
          name: '무드인핸서 매트',
          shade: '05 크레이브 (Crave)',
          hex: '#B85843',
          finish: '소프트 매트',
          tip: '고급스러운 빈티지 오렌지 브라운 립으로 오버립 스머징에 탁월합니다.',
          tag: '분위기끝판왕',
        },
        {
          id: 'autumn-lip-3',
          category: 'lip',
          brand: '롬앤 (Rom&nd)',
          name: '제로 매트 립스틱',
          shade: '02 올댓재즈 (All That Jazz)',
          hex: '#BC5F53',
          finish: '에어리 매트',
          tip: '가을 뮤트에게 추천하는 차분한 MLBB 브릭 로즈 컬러입니다.',
          tag: 'MLBB정석',
        },
      ],
      blush: [
        {
          id: 'autumn-blush-1',
          category: 'blush',
          brand: '나스 (NARS)',
          name: '블러쉬',
          shade: '타지마할 / 딥 로즈 브라운 (Taj Mahal)',
          hex: '#BF6647',
          tip: '광대뼈를 감싸듯 사선으로 음영을 넣어주면 입체적인 윤곽이 완성됩니다.',
        },
        {
          id: 'autumn-blush-2',
          category: 'blush',
          brand: '클리오 (Clio)',
          name: '에어 블러 치크',
          shade: '05 진저 블러',
          hex: '#D18D74',
          tip: '차분한 누드 베이지빛으로 과하지 않게 얼굴 윤곽을 잡아줍니다.',
        },
      ],
      eyeshadow: [
        {
          id: 'autumn-eye-1',
          category: 'eyeshadow',
          brand: '클리오 (Clio)',
          name: '프로 아이 팔레트 에어',
          shade: '03 뮤트 라이브러리',
          hex: '#AF7E68',
          additionalHex: ['#DFC3B2', '#976550', '#744535', '#4E2C20'],
          tip: '펄감이 절제된 매트한 음영 섀도우를 레이어드하여 깊고 그윽한 눈매를 연출하세요.',
        },
        {
          id: 'autumn-eye-2',
          category: 'eyeshadow',
          brand: '데이지크 (Dasique)',
          name: '섀도우 팔레트',
          shade: '11 초콜릿 퍼지',
          hex: '#8C5A42',
          additionalHex: ['#D6A88B', '#7A432D', '#572E1E', '#F2D3B8'],
          tip: '풍부한 초콜릿 브라운으로 아이라인 블렌딩을 자연스럽게 마무리하세요.',
        },
      ],
      foundation: {
        shade: '21호 W ~ 23호 N (내추럴 웜 베이지)',
        undertone: '옐로우-골든 뉴트럴 베이지',
        finish: '벨벳 매트 / 세미매트',
        tip: '너무 밝은 19호나 핑크빛 베이스는 동동 뜰 수 있으니, 목 톤과 자연스럽게 연결되는 웜 베이지를 고르세요.',
      },
    },
    stylingGuide: {
      hairColors: [
        { name: '다크 초코 브라운 (Dark Choco Brown)', hex: '#3B241A', tip: '가장 분위기 있고 우아한 인상' },
        { name: '매트 카키 브라운 (Khaki Brown)', hex: '#524334', tip: '붉은기 없는 고급스러운 도회적 무드' },
        { name: '카퍼 골드 브라운 (Copper Brown)', hex: '#6E3A24', tip: '가을 웜 딥의 이목구비를 뚜렷하게 부각' },
      ],
      jewelry: {
        type: '엔틱 골드, 옐로우 골드, 브론즈',
        reason: '광택이 너무 쨍한 유광 실버보다는 은은한 무광 골드나 황동, 원목 소재의 액세서리가 완벽히 어울립니다.',
      },
      fashionAdvice: [
        '트렌치코트, 카멜 코트, 스웨이드 자켓, 가죽 아이템이 최상의 시너지를 냅니다.',
        '도톰한 케이블 니트, 골지, 코듀로이 등 질감이 풍부한 원단을 활용하세요.',
        '테라코타, 번트 오렌지, 카키, 에스프레소 브라운의 톤온톤 스타일링을 시도해보세요.',
      ],
      stylingSummary: '가을 웜톤은 풍부한 텍스처와 깊이 있는 음영이 만났을 때 독보적인 고급스러움을 발산합니다. 가벼운 색감보다 묵직하고 따뜻한 톤을 즐겨보세요.',
    },
    detailedAnalysis:
      '회원님의 피부는 노란빛과 황금빛이 풍부하게 깃든 차분한 웜 베이스입니다. 밝고 쨍한 컬러보다는 그윽한 음영 컬러를 얹었을 때 피부가 더욱 매끄럽고 고급스러워 보입니다. 칠리, 브릭, 카키, 에스프레소 등 가을 단풍과 흙을 닮은 색상들이 회원님의 고혹적인 분위기를 극대화합니다.',
  },

  winter: {
    key: 'winter',
    name: '겨울 쿨톤 (Winter Cool)',
    nameEn: 'Winter Cool',
    subType: '겨울 쿨 브라이트 / 딥 (Winter Bright & Deep)',
    badgeBg: 'bg-indigo-50 border-indigo-200 text-indigo-900',
    badgeTextColor: 'text-indigo-900',
    accentColor: '#4F46E5',
    summary: '차갑고 도시적이며, 선명한 원색이나 짙은 어둠, 극명한 흑백 대비가 카리스마를 살려주는 타입입니다.',
    keywords: ['모던함', '선명함', '카리스마', '플럼버건디', '극명한 대비감'],
    undertone: 'Cool',
    drapePalette: ['#FFFFFF', '#000000', '#BE185D', '#4338CA', '#0284C7', '#0F172A'],
    bestPalette: [
      { hex: '#BE123C', name: '트루 루비 레드 (True Ruby Red)', description: '겨울 쿨톤의 카리스마를 살리는 맑고 차가운 레드' },
      { hex: '#831843', name: '플럼 와인 (Plum Wine Burgundy)', description: '시크하고 독보적인 분위기를 연출하는 딥 컬러' },
      { hex: '#1D4ED8', name: '로얄 코발트 블루 (Royal Cobalt)', description: '피부를 새하얗게 돋보이게 하는 원색 블루' },
      { hex: '#000000', name: '퓨어 제트 블랙 (Pure Jet Black)', description: '겨울 쿨톤만이 완벽하게 소화하는 블랙' },
      { hex: '#FFFFFF', name: '스노우 퓨어 화이트 (Snow Pure White)', description: '노란기 0%의 순수한 새하얀 화이트' },
      { hex: '#C026D3', name: '비비드 마젠타 (Vivid Magenta)', description: '브라이트 타입의 형광등을 켜주는 포인트' },
    ],
    worstPalette: [
      { hex: '#D97706', name: '탁한 웜 머스타드 (Mustard)', reason: '이목구비가 묻히고 피부가 누렇게 떠보임' },
      { hex: '#EA580C', name: '웜 당근 오렌지 (Warm Orange)', reason: '피부의 쿨한 대비를 깨뜨려 촌스러워 보일 수 있음' },
      { hex: '#78350F', name: '카라멜 탠 브라운 (Caramel Tan)', reason: '안색을 칙칙하고 피곤해 보이게 만듦' },
      { hex: '#FDE047', name: '웜 버터 옐로우 (Butter Yellow)', reason: '시크한 겨울 쿨톤의 이목구비 대비를 흐리게 함' },
    ],
    features: {
      skinTone: { hex: '#F7E7E7', name: '대비감이 강한 창백한 쿨 아이보리', label: '피부 베이스' },
      lipTone: { hex: '#A83B5E', name: '푸른빛의 자연스러운 버건디 로즈', label: '본연 입술톤' },
      eyeColor: { hex: '#1C1619', name: '흰자와 대비가 선명한 흑갈색/블랙', label: '눈동자 색상' },
      hairColor: { hex: '#111012', name: '새까맣고 윤기나는 제트 블랙', label: '자연 모발톤' },
    },
    metrics: {
      warmthScore: 12,
      brightnessScore: 35,
      clarityScore: 92,
      contrastScore: 95,
    },
    toneCharacteristics: {
      brightness: '저명도',
      saturation: '고채도',
      temperature: '쿨 (Cool)',
      contrast: '고대비',
    },
    cosmetics: {
      lip: [
        {
          id: 'winter-lip-1',
          category: 'lip',
          brand: '롬앤 (Rom&nd)',
          name: '제로 벨벳 틴트',
          shade: '08 아이시 (Icy)',
          hex: '#B22A59',
          finish: '보송한 블러 벨벳',
          tip: '차가운 포도주빛 핑크 레드로 입술에 올리는 순간 얼굴에 조명을 켠 듯 선명해집니다.',
          tag: '겨쿨필수템',
        },
        {
          id: 'winter-lip-2',
          category: 'lip',
          brand: '클리오 (Clio)',
          name: '쉬폰 블러 틴트',
          shade: '09 남산복숭아핑크 & 딥플럼',
          hex: '#8D1E4A',
          finish: '시크 매트',
          tip: '겨울 딥 톤에게 최고의 카리스마를 선사하는 딥 플럼 와인 컬러입니다.',
          tag: '겨쿨딥원탑',
        },
        {
          id: 'winter-lip-3',
          category: 'lip',
          brand: '에스쁘아 (Espoir)',
          name: '노웨어 립스틱 바밍 글로우',
          shade: '07 체리 쿼츠 (Cherry Quartz)',
          hex: '#C41C48',
          finish: '맑고 선명한 물먹립',
          tip: '겨울 브라이트에게 어울리는 물먹은 맑은 체리 레드입니다.',
          tag: '겨쿨브라이트',
        },
      ],
      blush: [
        {
          id: 'winter-blush-1',
          category: 'blush',
          brand: '크리니크 (Clinique)',
          name: '치크 팝',
          shade: '04 플럼 팝 (Plum Pop)',
          hex: '#B34F72',
          tip: '톡톡 연하게 쓸어주면 맑은 쿨 플럼 혈색이 올라옵니다. (블러셔는 생략하고 립 포인트만 주어도 훌륭합니다.)',
        },
        {
          id: 'winter-blush-2',
          category: 'blush',
          brand: '힌스 (Hince)',
          name: '트루 디멘션 글로우 치크',
          shade: '샤인아웃 (Shine Out)',
          hex: '#DDB6D2',
          tip: '핑크 라벤더빛 빔 하이라이터로 광대 상단에 쿨한 광채를 더하세요.',
        },
      ],
      eyeshadow: [
        {
          id: 'winter-eye-1',
          category: 'eyeshadow',
          brand: '웨이크메이크 (Wakemake)',
          name: '소프트 블러링 아이팔레트',
          shade: '09 쿨 딥 블러링',
          hex: '#7A626E',
          additionalHex: ['#F3E9EE', '#A992A0', '#4B3843', '#1B1419'],
          tip: '복잡한 색조 대신 깔끔한 스킨 톤 베이스에 선명한 블랙 젤 아이라인과 또렷한 속눈썹이 가장 세련됩니다.',
        },
        {
          id: 'winter-eye-2',
          category: 'eyeshadow',
          brand: '어반디케이 (Urban Decay)',
          name: '문더스트 아이섀도우',
          shade: '스페이스 카우보이 & 코스믹',
          hex: '#E2E8F0',
          additionalHex: ['#FFFFFF', '#C7D2FE', '#334155'],
          tip: '은하수처럼 반짝이는 투명 실버 글리터로 눈 중앙에만 살짝 포인트를 주세요.',
        },
      ],
      foundation: {
        shade: '19호 ~ 21호 C (포슬린 쿨 베이스)',
        undertone: '핑크-포슬린 쿨톤',
        finish: '깔끔한 세미매트 / 새틴',
        tip: '잡티 없이 깨끗하고 맑게 피부 결을 정돈하는 것이 포인트입니다. 노란기를 철저히 배제하세요.',
      },
    },
    stylingGuide: {
      hairColors: [
        { name: '블루 블랙 (Blue Black)', hex: '#0F172A', tip: '겨울 쿨톤의 새하얀 피부를 가장 돋보이게 함' },
        { name: '제트 블랙 (Jet Pure Black)', hex: '#0A0A0B', tip: '또렷한 이목구비와 카리스마 연출' },
        { name: '애쉬 플럼 / 다크 바이올렛', hex: '#3B1832', tip: '신비롭고 도회적인 분위기' },
      ],
      jewelry: {
        type: '플래티넘, 화이트 골드, 다이아몬드, 볼드한 실버',
        reason: '노란빛 골드는 절대 피하고, 광채가 번쩍이는 선명한 백금과 다이아몬드, 실버가 어울립니다.',
      },
      fashionAdvice: [
        '블랙 & 화이트의 강렬한 모노크롬 대비가 가장 완벽한 룩을 완성합니다.',
        '레더 자켓, 테일러드 블레이저, 날렵한 실루엣의 수트가 도시적인 느낌을 극대화합니다.',
        '흐리멍텅한 애매한 탁색보다는 퓨어 화이트, 딥 네이비, 쨍한 루비 레드를 과감히 선택하세요.',
      ],
      stylingSummary: '겨울 쿨톤은 "선명한 대비감"과 "도회적 절제미"입니다. 섀도우를 덜어내고 선명한 립과 깨끗한 아이라인으로 승부할 때 최고의 매력이 드러납니다.',
    },
    detailedAnalysis:
      '회원님의 피부는 푸른빛과 차가운 기운이 감돌며, 헤어와 눈동자의 콘트라스트가 뚜렷한 쿨 베이스입니다. 모호하고 뿌연 탁색이나 노란기가 많은 웜톤 색상은 이목구비를 흐릿하게 만듭니다. 반면 새하얀 화이트, 제트 블랙, 플럼 버건디, 루비 레드처럼 선명하고 차가운 원색을 매치했을 때 피부가 백옥처럼 환하게 피어납니다.',
  },
};
