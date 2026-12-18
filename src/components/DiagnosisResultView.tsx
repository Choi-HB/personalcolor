import React, { useState } from 'react';
import {
  Sparkles,
  Heart,
  Share2,
  Check,
  Copy,
  AlertTriangle,
  Flame,
  Droplet,
  ExternalLink,
  Shirt,
  Scissors,
  Crown,
  Bookmark,
  Palette,
  ArrowRight,
} from 'lucide-react';
import { PersonalColorResult, RecommendedCosmetic } from '../types/personalColor';
import { Storage } from '../utils/storage';

interface DiagnosisResultViewProps {
  result: PersonalColorResult;
  userPhotoUrl?: string;
  onNavigateToDrape: () => void;
  onNavigateToCommunity: (tag?: string) => void;
  onRetest: () => void;
  onUpdatePouch: () => void;
}

export const DiagnosisResultView: React.FC<DiagnosisResultViewProps> = ({
  result,
  userPhotoUrl,
  onNavigateToDrape,
  onNavigateToCommunity,
  onRetest,
  onUpdatePouch,
}) => {
  const [activeCosmeticTab, setActiveCosmeticTab] = useState<'lip' | 'blush' | 'eyeshadow' | 'foundation'>('lip');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [pouchItems, setPouchItems] = useState<string[]>(() =>
    Storage.getPouch().map((p) => p.id)
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleCopyHex = (hex: string, name: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    showToast(`${name} (${hex}) 컬러 코드가 복사되었습니다!`);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const handleTogglePouch = (item: RecommendedCosmetic) => {
    const isAdded = Storage.togglePouchItem(item);
    setPouchItems(Storage.getPouch().map((p) => p.id));
    onUpdatePouch();
    showToast(isAdded ? `[${item.brand}] ${item.name}을(를) 내 파우치에 담았습니다! 💄` : '파우치에서 제외되었습니다.');
  };

  const isSpring = result.seasonKey === 'spring';
  const isSummer = result.seasonKey === 'summer';
  const isAutumn = result.seasonKey === 'autumn';
  const isWinter = result.seasonKey === 'winter';

  const seasonAccentGradient = isSpring
    ? 'from-amber-400 via-orange-400 to-rose-400'
    : isSummer
    ? 'from-sky-400 via-indigo-300 to-pink-300'
    : isAutumn
    ? 'from-amber-700 via-orange-600 to-rose-700'
    : 'from-indigo-600 via-purple-600 to-rose-600';

  const seasonBadgeColor = isSpring
    ? 'bg-amber-100 text-amber-900 border-amber-200'
    : isSummer
    ? 'bg-sky-100 text-sky-900 border-sky-200'
    : isAutumn
    ? 'bg-orange-100 text-orange-950 border-orange-200'
    : 'bg-indigo-100 text-indigo-950 border-indigo-200';

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white text-xs sm:text-sm px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 animate-fade-in border border-stone-700">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner & Hero Diagnosis Card */}
      <div className="relative rounded-3xl overflow-hidden border border-stone-200 bg-white shadow-sm p-6 sm:p-10">
        <div
          className={`absolute top-0 inset-x-0 h-2.5 bg-gradient-to-r ${seasonAccentGradient}`}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* User Face Thumbnail with Extracted Color Hex Swatches */}
          <div className="md:col-span-4 flex flex-col items-center">
            <div className="relative w-44 h-52 sm:w-52 sm:h-60 rounded-2xl overflow-hidden shadow-md border-2 border-stone-200 bg-stone-100">
              <img
                src={userPhotoUrl || result.imageUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80'}
                alt="진단 얼굴"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                <span>{result.confidence}% 일치</span>
              </div>
            </div>

            {/* Extracted 4 Feature Swatches */}
            <div className="mt-4 w-full max-w-xs">
              <p className="text-[11px] font-bold text-stone-500 mb-1.5 text-center">
                얼굴에서 추출한 고유 색상 픽셀
              </p>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {[
                  { key: 'skinTone', label: '피부', item: result.extractedFeatures.skinTone },
                  { key: 'lipTone', label: '입술', item: result.extractedFeatures.lipTone },
                  { key: 'eyeColor', label: '눈동자', item: result.extractedFeatures.eyeColor },
                  { key: 'hairColor', label: '모발', item: result.extractedFeatures.hairColor },
                ].map(({ key, label, item }) => (
                  <div
                    key={key}
                    onClick={() => handleCopyHex(item.hex, item.name)}
                    className="p-1.5 rounded-lg border border-stone-200 hover:border-stone-400 bg-stone-50 cursor-pointer group transition-all"
                    title={`${item.name} (${item.hex}) 클릭 시 복사`}
                  >
                    <div
                      className="w-full h-7 rounded-md shadow-inner border border-black/10 mx-auto transition-transform group-hover:scale-105"
                      style={{ backgroundColor: item.hex }}
                    ></div>
                    <span className="text-[10px] text-stone-500 font-medium block mt-1">
                      {label}
                    </span>
                    <span className="text-[9px] font-mono text-stone-700 block truncate">
                      {item.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Diagnosis Headline & Summary */}
          <div className="md:col-span-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full border ${seasonBadgeColor}`}
                >
                  {result.undertone} 톤
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-stone-100 text-stone-700">
                  {result.subType}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-1">
                당신의 퍼스널 컬러는 <br className="hidden sm:inline" />
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${seasonAccentGradient}`}>
                  {result.season}
                </span>
                입니다
              </h2>

              <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                {result.detailedAnalysis}
              </p>
            </div>

            {/* Quick Metrics Bar */}
            <div className="mt-6 pt-5 border-t border-stone-200/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                <span className="text-[10px] text-stone-500 font-semibold block">온도감 (Warm/Cool)</span>
                <p className="text-xs font-bold text-stone-900 mt-0.5">
                  {result.toneCharacteristics.temperature}
                </p>
                <div className="w-full bg-stone-200 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-amber-500 h-1.5 rounded-full"
                    style={{ width: `${result.colorMetrics.warmthScore}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                <span className="text-[10px] text-stone-500 font-semibold block">명도 (밝기)</span>
                <p className="text-xs font-bold text-stone-900 mt-0.5">
                  {result.toneCharacteristics.brightness}
                </p>
                <div className="w-full bg-stone-200 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-sky-500 h-1.5 rounded-full"
                    style={{ width: `${result.colorMetrics.brightnessScore}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                <span className="text-[10px] text-stone-500 font-semibold block">채도 (청탁도)</span>
                <p className="text-xs font-bold text-stone-900 mt-0.5">
                  {result.toneCharacteristics.saturation}
                </p>
                <div className="w-full bg-stone-200 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-rose-500 h-1.5 rounded-full"
                    style={{ width: `${result.colorMetrics.clarityScore}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                <span className="text-[10px] text-stone-500 font-semibold block">대비감 (Contrast)</span>
                <p className="text-xs font-bold text-stone-900 mt-0.5">
                  {result.toneCharacteristics.contrast}
                </p>
                <div className="w-full bg-stone-200 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-purple-500 h-1.5 rounded-full"
                    style={{ width: `${result.colorMetrics.contrastScore}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                onClick={onNavigateToDrape}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stone-900 text-white text-xs sm:text-sm font-semibold hover:bg-stone-800 transition-colors shadow-sm"
              >
                <Palette className="w-4 h-4 text-rose-300" />
                <span>가상 드레이핑으로 색상 비교</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>

              <button
                onClick={() => onNavigateToCommunity(result.seasonKey)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs sm:text-sm font-semibold hover:bg-rose-100 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-rose-500" />
                <span>{result.season.split(' ')[0]} 뷰티 팁 보러가기</span>
              </button>

              <button
                onClick={onRetest}
                className="px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-600 text-xs sm:text-sm font-medium hover:bg-stone-50 transition-colors"
              >
                다시 진단
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Best & Worst Color Palettes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Best Colors (6 items) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                BEST
              </div>
              <div>
                <h3 className="text-base font-bold text-stone-900">
                  나를 가장 돋보이게 하는 베스트 컬러 6
                </h3>
                <p className="text-xs text-stone-500">
                  얼굴빛을 화사하게 밝히고 다크서클과 잡티를 커버해주는 색상입니다.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {result.bestColors.map((color, idx) => (
              <div
                key={idx}
                onClick={() => handleCopyHex(color.hex, color.name)}
                className="p-3 rounded-xl border border-stone-200/80 hover:border-emerald-400 bg-stone-50/50 hover:bg-white transition-all cursor-pointer group"
              >
                <div
                  className="w-full h-14 rounded-lg shadow-sm mb-2 border border-black/10 group-hover:scale-102 transition-transform relative flex items-end justify-end p-1.5"
                  style={{ backgroundColor: color.hex }}
                >
                  <span className="text-[10px] font-mono font-bold bg-white/90 text-stone-900 px-1.5 py-0.5 rounded shadow-xs">
                    {color.hex}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-stone-900 truncate">
                  {color.name}
                </h4>
                <p className="text-[11px] text-stone-500 line-clamp-2 mt-0.5 leading-snug">
                  {color.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Worst Colors (4 items) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs">
              WORST
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">
                주의해야 할 워스트 컬러 4
              </h3>
              <p className="text-xs text-stone-500">
                얼굴 톤을 칙칙하게 하거나 노란기/그림자를 강조할 수 있습니다.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {result.worstColors.map((color, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-rose-100 bg-rose-50/20"
              >
                <div
                  className="w-full h-12 rounded-lg shadow-sm mb-2 border border-black/10 relative flex items-center justify-center"
                  style={{ backgroundColor: color.hex }}
                >
                  <div className="w-6 h-6 rounded-full bg-black/40 text-white flex items-center justify-center text-xs font-bold">
                    ✕
                  </div>
                </div>
                <h4 className="text-xs font-bold text-stone-900 truncate">
                  {color.name}
                </h4>
                <p className="text-[11px] text-rose-700 mt-0.5 leading-tight">
                  {color.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Matching Cosmetics Section */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>실제 판매 중인 K-Beauty 맞춤 추천</span>
            </div>
            <h3 className="text-xl font-extrabold text-stone-900">
              {result.season.split(' ')[0]} 추천 인생 화장품 리스트
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              원하는 아이템을 '내 파우치 담기'로 저장하고 쇼핑할 때 바로 확인하세요.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center p-1 bg-stone-100 rounded-xl">
            <button
              onClick={() => setActiveCosmeticTab('lip')}
              className={`py-1.5 px-3.5 rounded-lg text-xs font-bold transition-all ${
                activeCosmeticTab === 'lip'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              립 ({result.cosmetics.lip.length})
            </button>
            <button
              onClick={() => setActiveCosmeticTab('blush')}
              className={`py-1.5 px-3.5 rounded-lg text-xs font-bold transition-all ${
                activeCosmeticTab === 'blush'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              블러셔 ({result.cosmetics.blush.length})
            </button>
            <button
              onClick={() => setActiveCosmeticTab('eyeshadow')}
              className={`py-1.5 px-3.5 rounded-lg text-xs font-bold transition-all ${
                activeCosmeticTab === 'eyeshadow'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              섀도우 ({result.cosmetics.eyeshadow.length})
            </button>
            <button
              onClick={() => setActiveCosmeticTab('foundation')}
              className={`py-1.5 px-3.5 rounded-lg text-xs font-bold transition-all ${
                activeCosmeticTab === 'foundation'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              베이스/호수
            </button>
          </div>
        </div>

        {/* Lips Category */}
        {activeCosmeticTab === 'lip' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.cosmetics.lip.map((item) => {
              const inPouch = pouchItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-stone-200 p-4 hover:border-rose-300 hover:shadow-md transition-all flex flex-col justify-between bg-stone-50/40"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-extrabold text-stone-600 uppercase tracking-wide">
                        {item.brand}
                      </span>
                      {item.tag && (
                        <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                          {item.tag}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-full shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: item.hex }}
                        title={item.hex}
                      ></div>
                      <div>
                        <h4 className="text-sm font-bold text-stone-900 leading-tight">
                          {item.name}
                        </h4>
                        <p className="text-xs text-rose-600 font-semibold mt-0.5">
                          {item.shade}
                        </p>
                      </div>
                    </div>

                    {item.finish && (
                      <p className="text-[11px] text-stone-500 mb-2">
                        제형: <span className="text-stone-700 font-medium">{item.finish}</span>
                      </p>
                    )}

                    <div className="bg-white p-2.5 rounded-lg border border-stone-200/80 text-xs text-stone-600 leading-relaxed mb-4">
                      💡 {item.tip}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-stone-200">
                    <button
                      onClick={() => handleTogglePouch(item)}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                        inPouch
                          ? 'bg-rose-500 text-white'
                          : 'bg-white border border-stone-300 text-stone-700 hover:border-rose-300 hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${inPouch ? 'fill-white' : ''}`} />
                      <span>{inPouch ? '파우치 보관됨' : '내 파우치 담기'}</span>
                    </button>

                    <a
                      href={`https://search.shopping.naver.com/search/all?query=${encodeURIComponent(
                        `${item.brand} ${item.name} ${item.shade}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                      title="제품 검색"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Blush Category */}
        {activeCosmeticTab === 'blush' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.cosmetics.blush.map((item) => {
              const inPouch = pouchItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-stone-200 p-4 hover:border-rose-300 transition-all flex flex-col justify-between bg-stone-50/40"
                >
                  <div>
                    <span className="text-[11px] font-extrabold text-stone-600 uppercase tracking-wide block mb-1">
                      {item.brand}
                    </span>
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-12 h-12 rounded-xl shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: item.hex }}
                      ></div>
                      <div>
                        <h4 className="text-sm font-bold text-stone-900">{item.name}</h4>
                        <p className="text-xs text-rose-600 font-semibold">{item.shade}</p>
                      </div>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-stone-200/80 text-xs text-stone-600 leading-relaxed mb-4">
                      치크 연출법: {item.tip}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-stone-200">
                    <button
                      onClick={() => handleTogglePouch(item)}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                        inPouch
                          ? 'bg-rose-500 text-white'
                          : 'bg-white border border-stone-300 text-stone-700 hover:border-rose-300 hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${inPouch ? 'fill-white' : ''}`} />
                      <span>{inPouch ? '파우치 보관됨' : '내 파우치 담기'}</span>
                    </button>
                    <a
                      href={`https://search.shopping.naver.com/search/all?query=${encodeURIComponent(
                        `${item.brand} ${item.name} ${item.shade}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:text-stone-900"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Eyeshadow Category */}
        {activeCosmeticTab === 'eyeshadow' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.cosmetics.eyeshadow.map((item) => {
              const inPouch = pouchItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-stone-200 p-4 hover:border-rose-300 transition-all flex flex-col justify-between bg-stone-50/40"
                >
                  <div>
                    <span className="text-[11px] font-extrabold text-stone-600 uppercase tracking-wide block mb-1">
                      {item.brand}
                    </span>
                    <h4 className="text-sm font-bold text-stone-900">{item.name}</h4>
                    <p className="text-xs text-rose-600 font-semibold mb-3">{item.shade}</p>

                    {item.additionalHex && item.additionalHex.length > 0 && (
                      <div className="flex items-center gap-1.5 mb-3">
                        {item.additionalHex.map((hex, i) => (
                          <div
                            key={i}
                            className="flex-1 h-6 rounded-md border border-black/10 shadow-xs"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          ></div>
                        ))}
                      </div>
                    )}

                    <div className="bg-white p-2.5 rounded-lg border border-stone-200/80 text-xs text-stone-600 leading-relaxed mb-4">
                      아이 메이크업 팁: {item.tip}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-stone-200">
                    <button
                      onClick={() => handleTogglePouch(item)}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                        inPouch
                          ? 'bg-rose-500 text-white'
                          : 'bg-white border border-stone-300 text-stone-700 hover:border-rose-300 hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${inPouch ? 'fill-white' : ''}`} />
                      <span>{inPouch ? '파우치 보관됨' : '내 파우치 담기'}</span>
                    </button>
                    <a
                      href={`https://search.shopping.naver.com/search/all?query=${encodeURIComponent(
                        `${item.brand} ${item.name} ${item.shade}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-stone-200 text-stone-500 hover:text-stone-900"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Foundation & Base Category */}
        {activeCosmeticTab === 'foundation' && (
          <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-200/80">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
                <span className="text-[11px] font-bold text-stone-500 block mb-1">
                  추천 파운데이션 / 쿠션 호수
                </span>
                <p className="text-lg font-black text-rose-600">
                  {result.cosmetics.foundation.shade}
                </p>
                <p className="text-xs text-stone-600 mt-1">
                  언더톤: <span className="font-semibold text-stone-900">{result.cosmetics.foundation.undertone}</span>
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
                <span className="text-[11px] font-bold text-stone-500 block mb-1">
                  추천 베이스 마무리감 (피니시)
                </span>
                <p className="text-base font-bold text-stone-900">
                  {result.cosmetics.foundation.finish}
                </p>
                <p className="text-xs text-stone-600 mt-1">
                  피부 결의 투명감을 살리는 최적 텍스처
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
                <span className="text-[11px] font-bold text-stone-500 block mb-1">
                  파운데이션 선택 가이드
                </span>
                <p className="text-xs text-stone-700 leading-relaxed">
                  {result.cosmetics.foundation.tip}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hair Dye, Jewelry & Fashion Styling Section */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm">
        <h3 className="text-lg font-extrabold text-stone-900 mb-4">
          헤어 컬러 & 패션 스타일링 가이드
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Hair Color */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
            <div className="flex items-center gap-2 mb-3">
              <Scissors className="w-4 h-4 text-stone-700" />
              <h4 className="text-xs font-bold text-stone-900 uppercase">
                추천 헤어 염색 컬러
              </h4>
            </div>

            <div className="space-y-2.5">
              {result.stylingGuide.hairColors.map((hair, i) => (
                <div key={i} className="flex items-center gap-2.5 bg-white p-2 rounded-lg border border-stone-200">
                  <div
                    className="w-7 h-7 rounded-full shadow-inner border border-black/10 shrink-0"
                    style={{ backgroundColor: hair.hex }}
                  ></div>
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-stone-900 truncate">{hair.name}</p>
                    <p className="text-[10px] text-stone-500 truncate">{hair.tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Jewelry */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
            <div className="flex items-center gap-2 mb-3">
              <Crown className="w-4 h-4 text-amber-600" />
              <h4 className="text-xs font-bold text-stone-900 uppercase">
                어울리는 주얼리 & 메탈
              </h4>
            </div>

            <div className="bg-white p-3.5 rounded-lg border border-stone-200 h-[calc(100%-2rem)] flex flex-col justify-between">
              <div>
                <span className="text-sm font-extrabold text-amber-700 block mb-1">
                  {result.stylingGuide.jewelry.type}
                </span>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {result.stylingGuide.jewelry.reason}
                </p>
              </div>
              <div className="mt-3 text-[11px] text-stone-500 bg-stone-50 p-2 rounded">
                귀걸이, 목걸이 선택 시 피부와 바로 맞닿아 인상에 큰 영향을 줍니다.
              </div>
            </div>
          </div>

          {/* Fashion Advice */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
            <div className="flex items-center gap-2 mb-3">
              <Shirt className="w-4 h-4 text-rose-600" />
              <h4 className="text-xs font-bold text-stone-900 uppercase">
                패션 옷장 코디 팁
              </h4>
            </div>

            <ul className="space-y-2">
              {result.stylingGuide.fashionAdvice.map((tip, i) => (
                <li key={i} className="text-xs text-stone-700 flex items-start gap-1.5 bg-white p-2 rounded-lg border border-stone-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                  <span className="leading-tight">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer (AdSense / content policy) */}
      <p className="text-[11px] sm:text-xs text-stone-500 bg-white border border-stone-200 rounded-2xl px-4 py-3.5 leading-relaxed">
        <strong className="text-stone-700">참고:</strong> 이 진단 리포트와 추천 정보는 옷·메이크업·헤어 컬러를 고르는 데 도움을 주는
        뷰티·스타일링 참고용 콘텐츠이며, 피부 질환이나 건강 상태를 확인하는 의학적 진단·치료를 대신하지 않습니다. 촬영 조명·화면 색
        설정·실제 제품 발색에 따라 결과가 달라질 수 있습니다.
      </p>
    </div>
  );
};
