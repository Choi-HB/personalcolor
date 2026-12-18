import React from 'react';
import { Sparkles, Camera, Palette, Users, UserCheck, BookOpen } from 'lucide-react';
import { UserProfile } from '../types/personalColor';

export type TabType = 'diagnose' | 'result' | 'drape' | 'guide' | 'community' | 'mypage';

interface HeaderProps {
  currentTab: TabType | null;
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
    <>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo / Brand - Vertically centered and never wrapped */}
            <div
              className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group shrink-0"
              onClick={() => onTabChange('diagnose')}
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-rose-400 via-pink-400 to-amber-300 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform shrink-0">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-stone-900">
                  컬러모어
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded leading-normal">
                  AI
                </span>
              </div>
            </div>

            {/* Desktop Navigation Tabs (Hidden on mobile) */}
            <nav className="hidden sm:flex items-center gap-1 sm:gap-1.5 md:gap-2">
              <button
                onClick={() => onTabChange('diagnose')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                  currentTab === 'diagnose'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>AI 진단하기</span>
              </button>

              <button
                onClick={() => onTabChange('result')}
                disabled={!hasResult}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                  !hasResult
                    ? 'text-stone-300 cursor-not-allowed'
                    : currentTab === 'result'
                    ? 'bg-rose-500 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>진단 리포트</span>
              </button>

              <button
                onClick={() => onTabChange('drape')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                  currentTab === 'drape'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <Palette className="w-4 h-4" />
                <span>가상 드레이핑</span>
              </button>

              <button
                onClick={() => onTabChange('guide')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                  currentTab === 'guide'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>컬러 백과</span>
              </button>

              <button
                onClick={() => onTabChange('community')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                  currentTab === 'community'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>커뮤니티</span>
              </button>

              <button
                onClick={() => onTabChange('mypage')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-all relative ${
                  currentTab === 'mypage'
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>마이페이지</span>
                {pouchCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {pouchCount}
                  </span>
                )}
              </button>
            </nav>

            {/* Mobile Header Right: Quick Profile Chip */}
            <div
              onClick={() => onTabChange('mypage')}
              className="sm:hidden flex items-center gap-2 cursor-pointer p-1 rounded-full hover:bg-stone-100 transition-colors"
            >
              {profile.subType || profile.personalColor ? (
                <span className="text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-full max-w-[120px] truncate">
                  {profile.subType || profile.personalColor}
                </span>
              ) : null}
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt={profile.nickname}
                  className="w-7 h-7 rounded-full object-cover border border-stone-200"
                />
                {pouchCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 text-white rounded-full text-[9px] font-bold flex items-center justify-center">
                    {pouchCount}
                  </span>
                )}
              </div>
            </div>

            {/* Desktop Profile Pill */}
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

      {/* Mobile Bottom Navigation Bar (Thumb-friendly & perfectly aligned) */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200/90 shadow-[0_-2px_10px_rgba(0,0,0,0.04)]">
        <div className="grid grid-cols-6 h-14">
          <button
            onClick={() => onTabChange('diagnose')}
            className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'diagnose' ? 'text-rose-600 font-bold' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span className="text-[10px] tracking-tight">AI 진단</span>
          </button>

          <button
            onClick={() => onTabChange('result')}
            disabled={!hasResult}
            className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
              !hasResult
                ? 'text-stone-300 cursor-not-allowed'
                : currentTab === 'result'
                ? 'text-rose-600 font-bold'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] tracking-tight">리포트</span>
          </button>

          <button
            onClick={() => onTabChange('drape')}
            className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'drape' ? 'text-rose-600 font-bold' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span className="text-[10px] tracking-tight">드레이프</span>
          </button>

          <button
            onClick={() => onTabChange('guide')}
            className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'guide' ? 'text-rose-600 font-bold' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span className="text-[10px] tracking-tight">백과</span>
          </button>

          <button
            onClick={() => onTabChange('community')}
            className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'community' ? 'text-rose-600 font-bold' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="text-[10px] tracking-tight">커뮤니티</span>
          </button>

          <button
            onClick={() => onTabChange('mypage')}
            className={`flex flex-col items-center justify-center gap-0.5 transition-colors relative ${
              currentTab === 'mypage' ? 'text-rose-600 font-bold' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <div className="relative">
              <UserCheck className="w-4 h-4" />
              {pouchCount > 0 && (
                <span className="absolute -top-1 -right-2 w-3.5 h-3.5 bg-rose-500 text-white rounded-full text-[9px] font-bold flex items-center justify-center">
                  {pouchCount}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight">마이</span>
          </button>
        </div>
      </nav>
    </>
  );
};
