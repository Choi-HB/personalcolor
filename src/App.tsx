import React, { useState, useEffect, useCallback } from 'react';
import { Header, TabType } from './components/Header';
import { DiagnosisCameraUpload } from './components/DiagnosisCameraUpload';
import { DiagnosisResultView } from './components/DiagnosisResultView';
import { VirtualDrapeLab } from './components/VirtualDrapeLab';
import { PersonalColorGuideSection } from './components/PersonalColorGuideSection';
import { CommunityView } from './components/CommunityView';
import { MyPageView } from './components/MyPageView';
import { FamilySitesSection } from './components/FamilySitesSection';
import { InfoPageView } from './components/InfoPageView';
import { SiteFooter } from './components/SiteFooter';
import { PersonalColorResult, UserProfile, SeasonKey } from './types/personalColor';
import { Storage } from './utils/storage';
import { applyRouteSeo, InfoPage, PAGE_PATHS } from './utils/seo';

const PATH_TO_TAB: Record<string, TabType> = {
  '/': 'diagnose',
  '/drape': 'drape',
  '/guide': 'guide',
  '/community': 'community',
  '/mypage': 'mypage',
  '/result': 'result',
};

const TAB_TO_PATH: Record<TabType, string> = {
  diagnose: '/',
  drape: '/drape',
  guide: '/guide',
  community: '/community',
  mypage: '/mypage',
  result: '/result',
};

const PATH_TO_INFO: Record<string, InfoPage> = {
  '/about': 'about',
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/contact': 'contact',
};

function getNormalizedPath(): string {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

function getInitialTabFromPath(): TabType {
  if (typeof window === 'undefined') return 'diagnose';
  const normalized = getNormalizedPath();
  return PATH_TO_TAB[normalized] || 'diagnose';
}

function getInfoPageFromPath(): InfoPage | null {
  if (typeof window === 'undefined') return null;
  const normalized = getNormalizedPath();
  return PATH_TO_INFO[normalized] || null;
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>(() => getInitialTabFromPath());
  const [infoPage, setInfoPage] = useState<InfoPage | null>(() => getInfoPageFromPath());
  const [activeDiagnosis, setActiveDiagnosis] = useState<PersonalColorResult | null>(null);
  const [activePhotoUrl, setActivePhotoUrl] = useState<string | undefined>(undefined);
  const [profile, setProfile] = useState<UserProfile>(() => Storage.getProfile());
  const [pouchCount, setPouchCount] = useState<number>(() => Storage.getPouch().length);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [communitySeasonFilter, setCommunitySeasonFilter] = useState<SeasonKey | 'all'>('all');

  const navigateToTab = useCallback((tab: TabType, replace = false) => {
    setCurrentTab(tab);
    setInfoPage(null);
    const targetPath = TAB_TO_PATH[tab] || '/';
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      if (replace) {
        window.history.replaceState({ tab }, '', targetPath);
      } else {
        window.history.pushState({ tab }, '', targetPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToInfo = useCallback((page: InfoPage) => {
    setInfoPage(page);
    const targetPath = PAGE_PATHS[page];
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Load latest diagnosis if available on mount & redirect /result if no history
  useEffect(() => {
    const history = Storage.getHistory();
    if (history.length > 0) {
      setActiveDiagnosis(history[0]);
      setActivePhotoUrl(history[0].imageUrl);
    } else if (currentTab === 'result' && !getInfoPageFromPath()) {
      navigateToTab('diagnose', true);
    }
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const info = getInfoPageFromPath();
      setInfoPage(info);
      if (info) return;
      const tabFromUrl = getInitialTabFromPath();
      if (tabFromUrl === 'result' && !activeDiagnosis) {
        setCurrentTab('diagnose');
      } else {
        setCurrentTab(tabFromUrl);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activeDiagnosis]);

  // Update document title & SEO metadata per route (Korean-only site)
  useEffect(() => {
    applyRouteSeo(infoPage ?? currentTab);
  }, [currentTab, infoPage]);

  const handleDiagnosisComplete = (result: PersonalColorResult, imageUrl: string) => {
    const enrichedResult = { ...result, imageUrl };
    Storage.saveDiagnosis(enrichedResult);
    setActiveDiagnosis(enrichedResult);
    setActivePhotoUrl(imageUrl);
    setProfile(Storage.getProfile());
    setIsLoading(false);
    navigateToTab('result');
  };

  const handleSelectHistoryResult = (result: PersonalColorResult) => {
    setActiveDiagnosis(result);
    setActivePhotoUrl(result.imageUrl);
    navigateToTab('result');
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
    navigateToTab('community');
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col selection:bg-rose-100 selection:text-rose-900">
      {/* Top Sticky Navigation */}
      <Header
        currentTab={infoPage ? null : currentTab}
        onTabChange={(tab) => navigateToTab(tab)}
        hasResult={activeDiagnosis !== null}
        pouchCount={pouchCount}
        profile={profile}
      />

      {/* Main View Router */}
      <main className="flex-1 pb-4">
        {infoPage ? (
          <InfoPageView
            page={infoPage}
            onNavigateInfo={navigateToInfo}
            onNavigateHome={() => navigateToTab('diagnose')}
          />
        ) : (
          <>
            {currentTab === 'diagnose' && (
              <DiagnosisCameraUpload
                onDiagnosisComplete={handleDiagnosisComplete}
                onNavigateToDrape={() => navigateToTab('drape')}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            )}

            {currentTab === 'result' && activeDiagnosis && (
              <DiagnosisResultView
                result={activeDiagnosis}
                userPhotoUrl={activePhotoUrl}
                onNavigateToDrape={() => navigateToTab('drape')}
                onNavigateToCommunity={handleNavigateToCommunity}
                onRetest={() => navigateToTab('diagnose')}
                onUpdatePouch={handleUpdatePouch}
              />
            )}

            {currentTab === 'drape' && (
              <VirtualDrapeLab
                currentPhotoUrl={activePhotoUrl}
                userDiagnosis={activeDiagnosis}
              />
            )}

            {currentTab === 'guide' && (
              <div className="max-w-5xl mx-auto px-4 py-8">
                <PersonalColorGuideSection
                  showTopBanner
                  onNavigateToDiagnose={() => navigateToTab('diagnose')}
                  onNavigateToDrape={() => navigateToTab('drape')}
                />
              </div>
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
                onNavigateToDiagnose={() => navigateToTab('diagnose')}
                onUpdatePouchCount={handleUpdatePouch}
              />
            )}
          </>
        )}
      </main>

      {/* Recommended Family Sites */}
      <FamilySitesSection />

      {/* Site Footer: About / Privacy Policy / Terms / Contact + disclaimer */}
      <SiteFooter onNavigateInfo={navigateToInfo} />
    </div>
  );
}
