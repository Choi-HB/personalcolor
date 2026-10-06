import React, { useState, useEffect } from 'react';
import { Header, TabType } from './components/Header';
import { DiagnosisCameraUpload } from './components/DiagnosisCameraUpload';
import { DiagnosisResultView } from './components/DiagnosisResultView';
import { VirtualDrapeLab } from './components/VirtualDrapeLab';
import { CommunityView } from './components/CommunityView';
import { MyPageView } from './components/MyPageView';
import { PersonalColorResult, UserProfile, SeasonKey } from './types/personalColor';
import { Storage } from './utils/storage';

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
    </div>
  );
}
