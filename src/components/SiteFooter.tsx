import React from 'react';
import { Info, Shield, FileText, Mail } from 'lucide-react';
import { InfoPage, PAGE_PATHS } from '../utils/seo';
import { CONTACT_EMAIL } from './InfoPageView';

interface SiteFooterProps {
  onNavigateInfo: (page: InfoPage) => void;
}

const FOOTER_LINKS: Array<{ page: InfoPage; label: string; icon: React.ReactNode }> = [
  { page: 'about', label: '서비스 소개', icon: <Info className="w-3.5 h-3.5" /> },
  { page: 'privacy', label: '개인정보처리방침', icon: <Shield className="w-3.5 h-3.5" /> },
  { page: 'terms', label: '이용약관', icon: <FileText className="w-3.5 h-3.5" /> },
  { page: 'contact', label: '문의하기', icon: <Mail className="w-3.5 h-3.5" /> },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigateInfo }) => {
  return (
    <footer className="bg-white border-t border-stone-200 mt-4">
      <div className="max-w-5xl mx-auto px-4 pt-8 pb-24 sm:pb-10 text-xs text-stone-500 leading-relaxed">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-stone-100">
          <div>
            <p className="text-sm font-extrabold text-stone-900">컬러모어 (Colormore)</p>
            <p className="mt-0.5">사진 한 장으로 만나는 4계절 12타입 퍼스널 컬러 진단 &amp; K-Beauty 스타일링 가이드</p>
          </div>
          <nav aria-label="사이트 정보 및 정책" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.page}
                href={PAGE_PATHS[link.page]}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateInfo(link.page);
                }}
                className={`inline-flex items-center gap-1 font-semibold transition-colors hover:text-rose-600 ${
                  link.page === 'privacy' ? 'text-stone-800' : 'text-stone-600'
                }`}
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-3 text-[11px] text-stone-600">
          문의: <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-rose-600 hover:underline">{CONTACT_EMAIL}</a>
          <span className="text-stone-400"> · 개인정보처리방침 · 이용약관은 위 링크에서 확인하실 수 있습니다.</span>
        </p>

        <p className="mt-4 text-[11px] text-stone-500 bg-stone-50 border border-stone-200/80 rounded-xl px-3.5 py-3">
          <strong className="text-stone-700">안내:</strong> 컬러모어의 AI 퍼스널 컬러 진단, 가상 드레이핑, 컬러 백과와
          추천 화장품 정보는 의류·메이크업·헤어 컬러를 고르는 데 도움을 주는 <strong className="text-stone-700">뷰티·스타일링 참고용 콘텐츠</strong>이며,
          피부 질환이나 건강 상태를 확인하는 의학적 진단·치료를 대신하지 않습니다. 화면 색상과 실제 제품 발색은 촬영 조명·모니터 설정·판매처에 따라 달라질 수 있습니다.
        </p>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] text-stone-400">
          <p>© 2026 컬러모어 (Colormore). All rights reserved.</p>
          <p>무료로 운영되며 Google AdSense 광고를 통해 서비스 비용을 충당합니다.</p>
        </div>
      </div>
    </footer>
  );
};
