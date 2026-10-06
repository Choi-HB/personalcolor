import React from 'react';
import { Sparkles, Camera, Palette, Users, UserCheck, Heart } from 'lucide-react';
import { UserProfile } from '../types/personalColor';

export type TabType = 'diagnose' | 'result' | 'drape' | 'community' | 'mypage';

interface HeaderProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  hasResult: boolean;
  pouchCount: number;
  profile: UserProfile;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onTabChange,
  hasResult,
  pouchCount,
  profile,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <div
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => onTabChange('diagnose')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-400 via-pink-400 to-amber-300 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-stone-900">
                  컬러모어
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded">
                  AI Beauty
                </span>
              </div>
              <p className="text-[11px] text-stone-600 hidden sm:block">
                퍼스널 컬러 진단 & 뷰티 커뮤니티
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => onTabChange('diagnose')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                currentTab === 'diagnose'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span className="hidden md:inline">AI 진단하기</span>
              <span className="md:hidden">진단</span>
            </button>

            <button
              onClick={() => onTabChange('result')}
              disabled={!hasResult}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                !hasResult
                  ? 'text-stone-300 cursor-not-allowed'
                  : currentTab === 'result'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden md:inline">진단 리포트</span>
              <span className="md:hidden">리포트</span>
            </button>

            <button
              onClick={() => onTabChange('drape')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                currentTab === 'drape'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span className="hidden md:inline">가상 드레이핑</span>
              <span className="md:hidden">드레이프</span>
            </button>

            <button
              onClick={() => onTabChange('community')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                currentTab === 'community'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>커뮤니티</span>
            </button>

            <button
              onClick={() => onTabChange('mypage')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all relative ${
                currentTab === 'mypage'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span className="hidden md:inline">마이페이지</span>
              <span className="md:hidden">MY</span>
              {pouchCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {pouchCount}
                </span>
              )}
            </button>
          </nav>

          {/* Quick Profile snippet */}
          <div
            onClick={() => onTabChange('mypage')}
            className="hidden lg:flex items-center gap-2 pl-3 border-l border-stone-200 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img
              src={profile.avatar}
              alt={profile.nickname}
              className="w-8 h-8 rounded-full object-cover border border-stone-200"
            />
            <div className="text-left">
              <p className="text-xs font-semibold text-stone-800 leading-tight">
                {profile.nickname}
              </p>
              <p className="text-[11px] text-rose-600 font-medium leading-tight">
                {profile.subType || profile.personalColor || '미진단'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
