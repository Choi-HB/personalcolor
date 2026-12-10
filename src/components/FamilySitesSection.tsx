import React from 'react';
import { ExternalLink, Globe, Camera, Sparkles, Target, Store, Cat } from 'lucide-react';

interface FamilySite {
  title: string;
  url: string;
  description: string;
  icon: React.ReactNode;
}

const FAMILY_SITES: FamilySite[] = [
  {
    title: '고양이 소리 번역실',
    url: 'https://yaongtrans.pages.dev/',
    description: '음향 특징과 감정 신호를 분석해 상황 해석과 보호자 조언이 나와요.',
    icon: <Cat className="w-4 h-4 text-violet-600" />,
  },
  {
    title: '방구석에서 해외배경 사진찍기',
    url: 'https://product-bakone.pages.dev/',
    description: '집에서도 세계 명소 배경의 멋진 여행 인생샷을 연출해 보세요',
    icon: <Camera className="w-4 h-4 text-sky-600" />,
  },
  {
    title: '무료 로또 자동 생성기',
    url: 'https://lottograe.pages.dev/',
    description: '간편하고 빠르게 나만의 행운 번호 조합을 무료로 생성해 보세요',
    icon: <Sparkles className="w-4 h-4 text-amber-600" />,
  },
  {
    title: '당구연습, AI와 맞대결',
    url: 'https://billiards-efv.pages.dev/',
    description: '웹에서 바로 즐기는 실감나는 당구 연습과 AI 대결 플레이',
    icon: <Target className="w-4 h-4 text-emerald-600" />,
  },
  {
    title: '서울전통시장 구경하기',
    url: 'https://seoulmarket-es1.pages.dev/',
    description: '서울 각지의 정겨운 전통시장 정보와 먹거리 구경 가이드',
    icon: <Store className="w-4 h-4 text-rose-600" />,
  },
];

export const FamilySitesSection: React.FC = () => {
  return (
    <section
      aria-label="추천 패밀리 사이트"
      className="max-w-5xl mx-auto px-4 pt-4 pb-24 sm:pb-12"
    >
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-center">
              <Globe className="w-4 h-4 text-stone-700" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-stone-900">
                추천 패밀리 사이트
              </h2>
              <p className="text-[11px] text-stone-500">
                함께 즐기면 더 재미있는 유용한 웹 서비스 모음
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {FAMILY_SITES.map((site) => (
            <a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3.5 rounded-xl border border-stone-200/90 bg-stone-50/70 hover:bg-white hover:border-rose-300 hover:shadow-sm transition-all flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-white border border-stone-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {site.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-stone-900 group-hover:text-rose-600 transition-colors leading-snug">
                    {site.title}
                  </span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-rose-500 shrink-0 mt-0.5 transition-colors" />
              </div>
              <p className="text-[11px] text-stone-600 leading-relaxed">
                {site.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
