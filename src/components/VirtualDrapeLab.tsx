import React, { useState } from 'react';
import { Palette, Sparkles, Sliders, Layers, Eye, RefreshCw } from 'lucide-react';
import { SAMPLE_PHOTOS } from '../data/samplePhotos';
import { PersonalColorResult, SeasonKey } from '../types/personalColor';

interface VirtualDrapeLabProps {
  currentPhotoUrl?: string;
  userDiagnosis?: PersonalColorResult | null;
}

interface DrapeColor {
  name: string;
  season: SeasonKey;
  hex: string;
  tone: 'Warm' | 'Cool';
  description: string;
}

const DRAPE_COLORS: DrapeColor[] = [
  // Spring Warm
  { name: '피치 코랄 (Peach)', season: 'spring', hex: '#FF7F50', tone: 'Warm', description: '봄 웜톤의 생기와 혈색을 주는 대표 컬러' },
  { name: '파스텔 살구 (Apricot)', season: 'spring', hex: '#FFB3BA', tone: 'Warm', description: '부드럽고 맑은 피부 톤을 연출' },
  { name: '버터 옐로우 (Butter)', season: 'spring', hex: '#FFD166', tone: 'Warm', description: '따뜻한 광채를 부여하는 화사한 노랑' },
  { name: '애플 민트 (Mint)', season: 'spring', hex: '#70D6BC', tone: 'Warm', description: '경쾌하고 상쾌한 인상을 만들어줌' },

  // Summer Cool
  { name: '베이비 핑크 (Baby Pink)', season: 'summer', hex: '#F472B6', tone: 'Cool', description: '여름 쿨톤의 뽀얀 백옥 피부를 강조' },
  { name: '소프트 라벤더 (Lavender)', season: 'summer', hex: '#C084FC', tone: 'Cool', description: '노란기를 중화하고 청초함을 살려줌' },
  { name: '소라빛 스카이 (Sky Blue)', season: 'summer', hex: '#7DD3FC', tone: 'Cool', description: '시원하고 맑은 깨끗한 인상 부여' },
  { name: '포그 그레이 (Fog Grey)', season: 'summer', hex: '#CBD5E1', tone: 'Cool', description: '부드러운 음영과 차분함을 주는 쿨 그레이' },

  // Autumn Warm
  { name: '브릭 칠리 (Brick Chili)', season: 'autumn', hex: '#B91C1C', tone: 'Warm', description: '가을 웜톤 특유의 고혹적인 분위기' },
  { name: '카라멜 머스타드 (Mustard)', season: 'autumn', hex: '#D97706', tone: 'Warm', description: '깊이 있고 성숙한 따뜻함 연출' },
  { name: '올리브 카키 (Olive Khaki)', season: 'autumn', hex: '#A16207', tone: 'Warm', description: '차분하고 고급스러운 세련미' },
  { name: '딥 에스프레소 (Espresso)', season: 'autumn', hex: '#78350F', tone: 'Warm', description: '이목구비 음영을 선명하게 잡아줌' },

  // Winter Cool
  { name: '루비 레드 (Ruby Red)', season: 'winter', hex: '#BE123C', tone: 'Cool', description: '겨울 쿨톤의 카리스마와 화려함 극대화' },
  { name: '코발트 블루 (Cobalt Blue)', season: 'winter', hex: '#1D4ED8', tone: 'Cool', description: '극명한 대비감으로 피부를 하얗게 돋보이게 함' },
  { name: '비비드 마젠타 (Magenta)', season: 'winter', hex: '#C026D3', tone: 'Cool', description: '시선을 사로잡는 선명한 쿨 포인트' },
  { name: '제트 블랙 (Jet Black)', season: 'winter', hex: '#111827', tone: 'Cool', description: '선명한 흑백 대비를 살리는 정석 블랙' },
];

export const VirtualDrapeLab: React.FC<VirtualDrapeLabProps> = ({
  currentPhotoUrl,
  userDiagnosis,
}) => {
  const [photo, setPhoto] = useState<string>(
    currentPhotoUrl || SAMPLE_PHOTOS[0].imageUrl
  );
  const [selectedColor, setSelectedColor] = useState<DrapeColor>(DRAPE_COLORS[0]);
  const [activeSeasonFilter, setActiveSeasonFilter] = useState<SeasonKey | 'all'>('all');
  const [isCompareMode, setIsCompareMode] = useState<boolean>(false);
  const [compareLeft, setCompareLeft] = useState<DrapeColor>(DRAPE_COLORS[0]); // Spring Warm
  const [compareRight, setCompareRight] = useState<DrapeColor>(DRAPE_COLORS[4]); // Summer Cool
  const [selectedLipHex, setSelectedLipHex] = useState<string | null>(null);

  const filteredDrapes = activeSeasonFilter === 'all'
    ? DRAPE_COLORS
    : DRAPE_COLORS.filter((d) => d.season === activeSeasonFilter);

  const LIP_PREVIEW_COLORS = [
    { name: '피치 코랄', hex: '#FF7F50', season: '봄 웜' },
    { name: '베어 모브', hex: '#B96778', season: '여름 쿨' },
    { name: '칠리 브릭', hex: '#A5362B', season: '가을 웜' },
    { name: '아이시 플럼', hex: '#B22A59', season: '겨울 쿨' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-semibold mb-2">
          <Palette className="w-3.5 h-3.5 text-rose-500" />
          <span>청담동 프리미엄 퍼스널 컬러 스튜디오 시뮬레이션</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
          가상 컬러 드레이핑 (천 대보기) 랩
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-stone-600">
          오프라인 진단실에서 천을 턱 아래 대보는 것처럼, 다양한 계절별 색상을 얼굴 주변에 입혀
          피부 톤과 혈색, 다크서클이 어떻게 반응하는지 직접 비교해보세요.
        </p>
      </div>

      {/* Comparison Toggle & Model Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-stone-700">체험 모델:</span>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {SAMPLE_PHOTOS.map((s) => (
              <button
                key={s.id}
                onClick={() => setPhoto(s.imageUrl)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                  photo === s.imageUrl
                    ? 'border-rose-500 bg-rose-50 text-rose-700 font-bold'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                <span>{s.name.split(' ')[0]}</span>
              </button>
            ))}
            {currentPhotoUrl && (
              <button
                onClick={() => setPhoto(currentPhotoUrl)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                  photo === currentPhotoUrl
                    ? 'border-rose-500 bg-rose-50 text-rose-700 font-bold'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                <span>내 사진</span>
              </button>
            )}
          </div>
        </div>

        <button
          onClick={() => setIsCompareMode(!isCompareMode)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
            isCompareMode
              ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
              : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>{isCompareMode ? '단일 드레이프 모드' : '웜 vs 쿨 2분할 비교 모드'}</span>
        </button>
      </div>

      {/* Main Drape Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Simulation Canvas / Visual Card */}
        <div className="lg:col-span-6 flex flex-col items-center">
          {isCompareMode ? (
            /* Split Compare Mode: Warm on Left, Cool on Right */
            <div className="w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border-2 border-stone-300 shadow-lg relative bg-stone-900 flex">
              {/* Left Half (Warm) */}
              <div className="w-1/2 h-full relative overflow-hidden flex flex-col justify-end">
                {/* Background Drape Color */}
                <div
                  className="absolute inset-0 transition-colors duration-500"
                  style={{ backgroundColor: compareLeft.hex }}
                ></div>
                {/* Portrait Crop */}
                <div className="absolute top-4 inset-x-2 bottom-20 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={photo}
                    alt="Warm Drape"
                    className="w-[200%] h-full object-cover max-w-none transform -translate-x-[0%]"
                  />
                </div>
                <div className="relative z-10 p-3 bg-black/60 backdrop-blur-sm text-white text-center">
                  <span className="text-[10px] font-bold text-amber-300 uppercase block">WARM</span>
                  <p className="text-xs font-bold truncate">{compareLeft.name}</p>
                </div>
              </div>

              {/* Center Divider */}
              <div className="w-1 bg-white h-full z-20 shadow-md"></div>

              {/* Right Half (Cool) */}
              <div className="w-1/2 h-full relative overflow-hidden flex flex-col justify-end">
                {/* Background Drape Color */}
                <div
                  className="absolute inset-0 transition-colors duration-500"
                  style={{ backgroundColor: compareRight.hex }}
                ></div>
                {/* Portrait Crop */}
                <div className="absolute top-4 inset-x-2 bottom-20 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={photo}
                    alt="Cool Drape"
                    className="w-[200%] h-full object-cover max-w-none transform -translate-x-[50%]"
                  />
                </div>
                <div className="relative z-10 p-3 bg-black/60 backdrop-blur-sm text-white text-center">
                  <span className="text-[10px] font-bold text-sky-300 uppercase block">COOL</span>
                  <p className="text-xs font-bold truncate">{compareRight.name}</p>
                </div>
              </div>
            </div>
          ) : (
            /* Single Fabric Drape Mode */
            <div className="w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border-2 border-stone-200 shadow-xl relative bg-stone-100 flex flex-col">
              {/* Top ambient color glow */}
              <div
                className="absolute inset-0 transition-colors duration-500"
                style={{ backgroundColor: selectedColor.hex }}
              ></div>

              {/* Center Portrait with Realistic Drape Collar Overlay */}
              <div className="relative z-10 m-5 rounded-2xl overflow-hidden shadow-xl bg-white border border-stone-200/50 flex-1">
                <img
                  src={photo}
                  alt="Drape Simulator"
                  className="w-full h-full object-cover"
                />

                {/* Fabric Drape Chest Overlay around neck/chin */}
                <div
                  className="absolute bottom-0 inset-x-0 h-28 transition-colors duration-500 shadow-2xl flex flex-col justify-end p-3"
                  style={{
                    backgroundColor: selectedColor.hex,
                    clipPath: 'ellipse(70% 80% at 50% 100%)',
                  }}
                >
                  {/* Fabric texture lines subtle simulation */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 pointer-events-none"></div>
                </div>

                {/* Optional Lip Swatch dot indicator */}
                {selectedLipHex && (
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-stone-800 shadow-sm flex items-center gap-1.5">
                    <span
                      className="w-3 h-3 rounded-full border border-black/20"
                      style={{ backgroundColor: selectedLipHex }}
                    ></span>
                    <span>립 발색 테스트 적용됨</span>
                  </div>
                )}
              </div>

              {/* Drape Info Footer Bar */}
              <div className="relative z-10 px-5 pb-5 pt-1 text-white flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded-full">
                      {selectedColor.tone} 톤
                    </span>
                    <span className="text-xs font-mono bg-black/40 px-2 py-0.5 rounded-full">
                      {selectedColor.hex}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-white mt-1 drop-shadow-sm">
                    {selectedColor.name}
                  </h3>
                  <p className="text-xs text-white/90 drop-shadow-xs">
                    {selectedColor.description}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Consultant Observation Guide */}
          <div className="mt-4 w-full max-w-md bg-stone-50 border border-stone-200 rounded-xl p-3.5 text-xs text-stone-600 space-y-1">
            <p className="font-bold text-stone-900 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-rose-500" />
              <span>드레이핑 관찰 체크포인트</span>
            </p>
            <p className="leading-relaxed">
              1. 턱선 밑의 그림자와 팔자주름, 다크서클이 옅어지는지 확인하세요.
              <br />
              2. 얼굴빛이 누렇게 뜨지 않고 맑고 투명하게 정돈되는 톤이 베스트입니다.
            </p>
          </div>
        </div>

        {/* Right: Color Drape Swatches & Lip Tester Controls */}
        <div className="lg:col-span-6 space-y-6">
          {/* Season Filter Tabs */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-stone-800 uppercase tracking-wide">
                계절별 컬러 드레이프 선택
              </label>
              <span className="text-[11px] text-stone-500">
                총 {DRAPE_COLORS.length}개 대표 컬러
              </span>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl overflow-x-auto">
              {[
                { key: 'all', label: '전체 (All)' },
                { key: 'spring', label: '봄 웜톤' },
                { key: 'summer', label: '여름 쿨톤' },
                { key: 'autumn', label: '가을 웜톤' },
                { key: 'winter', label: '겨울 쿨톤' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveSeasonFilter(key as any)}
                  className={`py-1.5 px-3 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    activeSeasonFilter === key
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Color Drape Palette Grid */}
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {filteredDrapes.map((color, idx) => {
                const isSelected = selectedColor.hex === color.hex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedColor(color);
                      if (isCompareMode) {
                        if (color.tone === 'Warm') setCompareLeft(color);
                        else setCompareRight(color);
                      }
                    }}
                    className={`p-2 rounded-xl border text-left transition-all group flex flex-col justify-between ${
                      isSelected
                        ? 'border-stone-900 bg-stone-50 ring-2 ring-stone-900/10'
                        : 'border-stone-200 hover:border-stone-400 bg-white'
                    }`}
                  >
                    <div
                      className="w-full h-10 rounded-lg shadow-inner border border-black/10 mb-2 group-hover:scale-102 transition-transform"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-stone-900 truncate">
                        {color.name}
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-stone-500 mt-0.5">
                        <span>{color.tone}</span>
                        <span className="font-mono">{color.hex}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Lip Tester */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-xs font-bold text-stone-900 uppercase">
                  가상 립(Lip) 컬러 발색 프리뷰
                </h4>
                <p className="text-[11px] text-stone-500">
                  드레이프와 어울리는 립 컬러를 매치해보세요.
                </p>
              </div>
              {selectedLipHex && (
                <button
                  onClick={() => setSelectedLipHex(null)}
                  className="text-[11px] text-stone-500 hover:text-stone-900 underline"
                >
                  초기화
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {LIP_PREVIEW_COLORS.map((lip, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedLipHex(lip.hex)}
                  className={`p-2 rounded-xl border text-left flex items-center gap-2 transition-all ${
                    selectedLipHex === lip.hex
                      ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-200'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div
                    className="w-7 h-7 rounded-full shadow-inner border border-black/10 shrink-0"
                    style={{ backgroundColor: lip.hex }}
                  ></div>
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-stone-900 truncate">{lip.name}</p>
                    <p className="text-[10px] text-rose-600 font-medium">{lip.season}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Publisher Content: How to Interpret Virtual Draping */}
      <article className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-5 mt-8">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
            Draping Interpretation Guide
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-stone-900 mt-1">
            가상 드레이핑(천 대보기) 결과 판독 & 웜/쿨 비교 핵심 포인트
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
            오프라인 퍼스널 컬러 컨설팅에서 120여 종의 천을 턱 밑에 대보는 이유는 색상의 반사광이 얼굴 피부와
            명암 대비에 미치는 반응을 확인하기 위해서입니다. 아래 3가지 기준으로 천을 비교해 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5">
            <h4 className="text-xs sm:text-sm font-bold text-stone-900">
              1. 턱선과 눈 밑 다크서클 변화
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              내 톤에 맞는 베스트 천을 대면 턱선 아래 짙은 그림자가 옅어지고 다크서클과 팔자주름이 한결
              부드럽게 정돈되어 보입니다. 반대로 맞지 않는 색상은 눈 밑 음영이 도드라지고 피곤해 보입니다.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5">
            <h4 className="text-xs sm:text-sm font-bold text-stone-900">
              2. 얼굴 외곽 라인 & 붉은기/노란기 균형
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              웜톤에게 너무 차가운 코발트 블루나 푸른 핑크를 대면 피부가 창백해지거나 핏기 없어 보이고,
              쿨톤에게 노란 머스타드나 짙은 카키를 대면 얼굴빛이 누렇게 뜨는 황달 현상이 나타나기 쉽습니다.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5">
            <h4 className="text-xs sm:text-sm font-bold text-stone-900">
              3. 명도·채도 대비와 이목구비 선명도
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              2분할 비교 모드에서 좌우 웜/쿨 천을 동시에 띄웠을 때, 시선이 옷(천)이 아니라 자연스럽게
              눈동자와 얼굴 중심에 머무르며 피부 결이 매끈해 보이는 쪽이 나의 베스트 영역입니다.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};
