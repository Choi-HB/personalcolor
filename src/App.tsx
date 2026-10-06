import React, { useState, useEffect } from 'react';
import { Header, TabType } from './components/Header';
import { DiagnosisCameraUpload } from './components/DiagnosisCameraUpload';
import { DiagnosisResultView } from './components/DiagnosisResultView';
import { VirtualDrapeLab } from './components/VirtualDrapeLab';
import { CommunityView } from './components/CommunityView';
import { MyPageView } from './components/MyPageView';
import { PersonalColorResult, UserProfile, SeasonKey } from './types/personalColor';
import { Storage } from './utils/storage';
import { Sparkles, Heart } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('diagnose');
  const [activeDiagnosis, setActiveDiagnosis] = useState<PersonalColorResult | null>(null);
  const [activePhotoUrl, setActivePhotoUrl] = useState<string | undefined>(undefined);
  const [profile, setProfile] = useState<UserProfile>(() => Storage.getProfile());
  const [pouchCount, setPouchCount] = useState<number>(() => Storage.getPouch().length);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [communitySeasonFilter, setCommunitySeasonFilter] = useState<SeasonKey | 'all'>('all');

  // Load latest diagnosis if available on mount
  useEffect(() => {
    const history = Storage.getHistory();
    if (history.length > 0) {
      setActiveDiagnosis(history[0]);
      setActivePhotoUrl(history[0].imageUrl);
    }
  }, []);

  const handleDiagnosisComplete = (result: PersonalColorResult, imageUrl: string) => {
    const enrichedResult = { ...result, imageUrl };
    Storage.saveDiagnosis(enrichedResult);
    setActiveDiagnosis(enrichedResult);
    setActivePhotoUrl(imageUrl);
    setProfile(Storage.getProfile());
    setIsLoading(false);
    setCurrentTab('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectHistoryResult = (result: PersonalColorResult) => {
    setActiveDiagnosis(result);
    setActivePhotoUrl(result.imageUrl);
    setCurrentTab('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdatePouch = () => {
    setPouchCount(Storage.getPouch().length);
  };

  const handleNavigateToCommunity = (seasonTag?: string) => {
    if (seasonTag && ['spring', 'summer', 'autumn', 'winter'].includes(seasonTag)) {
      setCommunitySeasonFilter(seasonTag as SeasonKey);
    } else {
      setCommunitySeasonFilter('all');
    }
    setCurrentTab('community');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col selection:bg-rose-100 selection:text-rose-900">
      {/* Top Sticky Navigation */}
      <Header
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        hasResult={activeDiagnosis !== null}
        pouchCount={pouchCount}
        profile={profile}
      />

      {/* Main View Router */}
      <main className="flex-1 pb-24 sm:pb-16">
        {currentTab === 'diagnose' && (
          <DiagnosisCameraUpload
            onDiagnosisComplete={handleDiagnosisComplete}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        )}

        {currentTab === 'result' && activeDiagnosis && (
          <DiagnosisResultView
            result={activeDiagnosis}
            userPhotoUrl={activePhotoUrl}
            onNavigateToDrape={() => {
              setCurrentTab('drape');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToCommunity={handleNavigateToCommunity}
            onRetest={() => {
              setCurrentTab('diagnose');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onUpdatePouch={handleUpdatePouch}
          />
        )}

        {currentTab === 'drape' && (
          <VirtualDrapeLab
            currentPhotoUrl={activePhotoUrl}
            userDiagnosis={activeDiagnosis}
          />
        )}

        {currentTab === 'community' && (
          <CommunityView
            initialSeasonFilter={communitySeasonFilter}
            profile={profile}
          />
        )}

        {currentTab === 'mypage' && (
          <MyPageView
            profile={profile}
            onUpdateProfile={(updated) => setProfile(updated)}
            onSelectHistoryResult={handleSelectHistoryResult}
            onNavigateToDiagnose={() => {
              setCurrentTab('diagnose');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onUpdatePouchCount={handleUpdatePouch}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-stone-200 py-8 text-center text-xs text-stone-600">
        <div className="max-w-5xl mx-auto px-4 space-y-2">
          <div className="flex items-center justify-center gap-1.5 font-bold text-stone-800">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span>컬러모어 (ColorMore) · AI K-Beauty 퍼스널 컬러 진단</span>
          </div>
          <p className="max-w-md mx-auto text-[11px] text-stone-600 leading-relaxed">
            본 서비스는 정밀 컴퓨터 비전 및 AI 피부 픽셀 분광 분석을 통해 봄 웜톤, 여름 쿨톤, 가을 웜톤, 겨울 쿨톤을 진단합니다.
            자연광에서 민낯 촬영 시 최적의 결과를 얻을 수 있습니다.
          </p>
          <p className="text-[10px] text-stone-600 pt-2">
            © 2026 ColorMore. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
