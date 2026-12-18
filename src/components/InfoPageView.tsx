import React from 'react';
import {
  ArrowLeft,
  Info,
  Shield,
  FileText,
  Mail,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { InfoPage, PAGE_PATHS } from '../utils/seo';

export const CONTACT_EMAIL = 'bakbifrom@gmail.net';
export const GITHUB_ISSUES_URL = 'https://github.com/Choi-HB/personalcolor/issues';
const EFFECTIVE_DATE = '2026년 12월 19일';

interface InfoPageViewProps {
  page: InfoPage;
  onNavigateInfo: (page: InfoPage) => void;
  onNavigateHome: () => void;
}

const PAGE_HEADER: Record<InfoPage, { icon: React.ReactNode; title: string; subtitle: string }> = {
  about: {
    icon: <Info className="w-5 h-5" />,
    title: '서비스 소개',
    subtitle: '사진 한 장으로 나에게 어울리는 퍼스널 컬러를 찾아보는 무료 K-Beauty 스타일링 웹 서비스',
  },
  privacy: {
    icon: <Shield className="w-5 h-5" />,
    title: '개인정보처리방침',
    subtitle: '컬러모어가 어떤 정보를 어떻게 처리하는지 투명하게 알려드립니다',
  },
  terms: {
    icon: <FileText className="w-5 h-5" />,
    title: '이용약관',
    subtitle: '컬러모어 서비스 이용에 필요한 기본 약속',
  },
  contact: {
    icon: <Mail className="w-5 h-5" />,
    title: '문의하기',
    subtitle: '서비스 문의, 버그 신고, 기능 제안, 개인정보 및 제휴 문의',
  },
};

export const InfoPageView: React.FC<InfoPageViewProps> = ({ page, onNavigateInfo, onNavigateHome }) => {
  const header = PAGE_HEADER[page];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10 text-stone-800">
      <button
        type="button"
        onClick={onNavigateHome}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-rose-600 transition-colors mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        AI 퍼스널 컬러 진단 홈으로 돌아가기
      </button>

      <article className="bg-white rounded-2xl border border-stone-200 shadow-xs p-5 sm:p-9 leading-relaxed">
        <header className="flex items-start gap-3 pb-5 mb-6 border-b border-stone-200">
          <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            {header.icon}
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">{header.title}</h1>
            <p className="mt-1.5 text-sm text-stone-500">{header.subtitle}</p>
          </div>
        </header>

        {page === 'about' && <AboutContent onNavigateInfo={onNavigateInfo} />}
        {page === 'privacy' && <PrivacyContent />}
        {page === 'terms' && <TermsContent />}
        {page === 'contact' && <ContactContent onNavigateInfo={onNavigateInfo} />}

        <footer className="mt-8 pt-5 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-stone-500">
          <span>시행일 · 최종 개정일: {EFFECTIVE_DATE}</span>
          <nav aria-label="관련 정책 문서" className="flex flex-wrap gap-3">
            {(['about', 'privacy', 'terms', 'contact'] as InfoPage[])
              .filter((p) => p !== page)
              .map((p) => (
                <a
                  key={p}
                  href={PAGE_PATHS[p]}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateInfo(p);
                  }}
                  className="font-semibold text-stone-600 hover:text-rose-600 underline decoration-stone-300 underline-offset-2"
                >
                  {PAGE_HEADER[p].title}
                </a>
              ))}
          </nav>
        </footer>
      </article>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                                   공통 UI                                    */
/* -------------------------------------------------------------------------- */

const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-base sm:text-lg font-extrabold text-stone-900 mt-7 mb-2.5 flex items-center gap-2">
    <span className="w-1.5 h-4 rounded-full bg-rose-400 inline-block" aria-hidden="true"></span>
    {children}
  </h2>
);

const P: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-sm text-stone-600 mb-2.5">{children}</p>
);

const UL: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-600 mb-3">{children}</ul>
);

/* -------------------------------------------------------------------------- */
/*                                   서비스 소개                                 */
/* -------------------------------------------------------------------------- */

const AboutContent: React.FC<{ onNavigateInfo: (page: InfoPage) => void }> = ({ onNavigateInfo }) => (
  <div>
    <p className="text-sm sm:text-base text-stone-700 leading-relaxed mb-3">
      <strong>컬러모어(Colormore)</strong>는 얼굴이 잘 드러난 사진 한 장으로 피부 언더톤·명도·채도·대비감과 눈동자·모발 색상을
      분석해 <strong>4계절 12타입 퍼스널 컬러</strong>를 안내하고, 나에게 어울리는 K-Beauty 화장품과 헤어·주얼리·패션
      스타일링을 추천하는 <strong>무료 웹 서비스</strong>입니다. 회원가입이나 로그인 없이 바로 사용할 수 있습니다.
    </p>

    <H2>컬러모어에서 할 수 있는 것</H2>
    <UL>
      <li>
        <strong>AI 퍼스널 컬러 진단</strong>: 사진 업로드·카메라 촬영·샘플 모델 체험으로 봄 웜톤, 여름 쿨톤, 가을 웜톤, 겨울 쿨톤과
        세부 3타입(총 12타입)을 진단합니다.
      </li>
      <li>
        <strong>진단 리포트</strong>: 베스트 컬러 6색과 워스트 컬러 4색, 얼굴에서 추출한 피부·입술·눈동자·모발 HEX 코드,
        온도감·명도·채도·대비감 4대 지표, 추천 립·블러셔·섀도우·파운데이션과 헤어·주얼리·패션 가이드를 제공합니다.
      </li>
      <li>
        <strong>가상 컬러 드레이핑(천 대보기)</strong>: 16가지 계절별 대표 천 색상을 얼굴 주변에 합성해 보고, 웜톤 vs 쿨톤
        2분할 비교와 가상 립 발색 프리뷰를 체험할 수 있습니다.
      </li>
      <li>
        <strong>4계절 12타입 컬러 백과 &amp; 스타일링 매거진</strong>: 계절별·세부 타입별 특징과 베스트·워스트 팔레트, 진단 4대 원리,
        베이스 메이크업·드레이핑·촬영 조명·헤어/주얼리 칼럼, 웜톤·쿨톤 자가 체크표, 자주 묻는 질문(FAQ)을 읽을 수 있습니다.
      </li>
      <li>
        <strong>커뮤니티 &amp; 마이페이지</strong>: 같은 톤 사용자들과 뷰티 팁을 나누고, 진단 기록·내 파우치(위시리스트)·스크랩한 팁을
        관리할 수 있습니다.
      </li>
    </UL>

    <H2>진단은 어떻게 동작하나요?</H2>
    <ol className="list-decimal pl-5 space-y-1.5 text-sm text-stone-600 mb-3">
      <li>자연광 창가에서 필터 없이 촬영한 정면 사진을 준비해 업로드하거나 카메라로 촬영합니다.</li>
      <li>얼굴을 중앙 타원형 가이드에 맞추고 확대·축소·위치를 조정합니다.</li>
      <li>
        메이크업 상태와 조명 환경을 선택해 분석을 시작하면, 서버의 AI 분석 API가 사진 속 얼굴 색상 정보를 분석하고
        4계절 12타입 기준으로 매칭합니다. 분석이 지연되거나 실패하면 4계절 표준 프리셋으로 안내해 진단 흐름이 끊기지 않습니다.
      </li>
      <li>진단 리포트를 확인하고 저장한 뒤 가상 드레이핑·커뮤니티·내 파우치와 함께 활용합니다.</li>
    </ol>

    <H2>운영 원칙</H2>
    <UL>
      <li>
        <strong>무료 · 회원가입 없음</strong>: 모든 기능은 무료이며 이름·전화번호·비밀번호 같은 회원 정보를 받지 않습니다.
      </li>
      <li>
        <strong>기록은 내 브라우저에 저장</strong>: 진단 기록·프로필·내 파우치·커뮤니티 글은 서버 데이터베이스가 아닌 현재 사용 중인
        브라우저의 로컬 저장소(localStorage)에만 저장되며 다른 기기와 자동 동기화되지 않습니다.
      </li>
      <li>
        <strong>사진은 진단에만 사용</strong>: 업로드·촬영한 사진은 진단 요청 시 서버를 거쳐 AI 분석 서비스(Google Gemini API)로
        전송되며, 컬러모어 서버에는 저장하지 않습니다.
      </li>
      <li>
        <strong>광고로 운영</strong>: 서비스 비용은 Google AdSense 광고 수익으로 충당하며, 광고와 콘텐츠는 구분해 표시합니다.
      </li>
    </UL>

    <H2>콘텐츠의 성격과 한계</H2>
    <div className="text-sm text-stone-600 bg-amber-50/70 border border-amber-200 rounded-xl p-4 mb-3 space-y-1.5">
      <p className="flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          컬러모어의 퍼스널 컬러 진단, 가상 드레이핑, 컬러 백과와 추천 화장품 정보는 옷·메이크업·헤어 컬러를 고르는 데 도움을 주는
          <strong> 뷰티·스타일링 참고용 콘텐츠</strong>이며, 피부 질환이나 건강 상태를 확인하는 <strong>의학적 진단·치료를 대신하지 않습니다</strong>.
        </span>
      </p>
      <p className="pl-6">
        촬영 조명·카메라 화이트밸런스·모니터 색 설정에 따라 결과와 가상 드레이핑의 색감이 달라질 수 있으며, 추천 제품의 가격·재고·실제
        발색은 판매처와 개인의 피부·입술 색에 따라 달라질 수 있습니다. 피부 고민이 있으신 경우 피부과 전문의와 상담하시기 바랍니다.
      </p>
    </div>

    <H2>문의</H2>
    <P>
      서비스 이용 중 불편한 점이나 제안이 있다면{' '}
      <a
        href={PAGE_PATHS.contact}
        onClick={(e) => {
          e.preventDefault();
          onNavigateInfo('contact');
        }}
        className="font-semibold text-rose-600 hover:underline"
      >
        문의하기
      </a>{' '}
      페이지 또는 공식 이메일({CONTACT_EMAIL})로 보내주세요.
    </P>
  </div>
);

/* -------------------------------------------------------------------------- */
/*                                개인정보처리방침                               */
/* -------------------------------------------------------------------------- */

const PrivacyContent: React.FC = () => {
  const linkCls = 'text-rose-600 font-semibold hover:underline';
  return (
    <div>
      <p className="text-sm text-stone-600 mb-3">
        컬러모어(이하 "서비스")는 이용자의 개인정보와 사진 정보를 소중하게 생각하며, 「개인정보 보호법」 등 관련 법령과
        Google AdSense 프로그램 정책을 준수합니다. 본 개인정보처리방침은 서비스가 어떤 정보를 어떤 목적으로 처리하는지, 이용자가 어떤
        권리를 가지는지 투명하게 알려드립니다.
      </p>

      <H2>1. 총칙</H2>
      <P>
        본 방침은 컬러모어가 제공하는 웹 서비스(https://personalcolor-ao0.pages.dev/)에 적용되며, 서비스를 이용하는 모든 이용자에게
        적용됩니다. 서비스는 별도의 회원가입·로그인 절차를 운영하지 않으며, 이용자의 이름·전화번호·주민등록번호·비밀번호 등 직접적인
        개인식별 정보를 수집하지 않습니다.
      </P>

      <H2>2. 진단 사진의 처리</H2>
      <UL>
        <li>
          이용자가 업로드하거나 카메라로 촬영한 사진은 진단을 시작할 때 브라우저에서 얼굴 영역을 크롭한 뒤 서버의 분석 API로 전송됩니다.
        </li>
        <li>
          서버는 전달받은 사진을 분석을 위해 Google LLC의 Gemini API로 전달하며, 분석 결과(퍼스널 컬러 타입·색상 코드·추천 정보 등)를
          생성해 이용자에게 돌려줍니다.
        </li>
        <li>
          컬러모어의 서버는 사진 원본이나 분석 요청 이미지를 별도로 저장하지 않으며, 요청 처리가 끝나면 메모리에서 즉시 사라집니다.
        </li>
        <li>
          진단 결과 기록에는 결과 리포트와 함께 진단에 사용한 얼굴 이미지(크롭본)가 이용자 기기의 브라우저 로컬 저장소에 저장될 수
          있습니다. 이 사진은 서버로 다시 전송되지 않으며, 이용자가 브라우저 데이터를 삭제하면 함께 삭제됩니다.
        </li>
        <li>
          사진은 진단 목적 외에 저장·판매·공개되지 않으며, Google의 API 데이터 처리에는{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkCls}>
            Google 개인정보처리방침
          </a>
          이 적용됩니다.
        </li>
      </UL>

      <H2>3. 브라우저 로컬 저장소(localStorage)에 저장되는 정보</H2>
      <P>서비스는 회원 데이터베이스를 운영하지 않으며, 아래 정보는 이용자 기기의 브라우저 로컬 저장소에만 저장됩니다.</P>
      <UL>
        <li>진단 기록: 진단 결과(타입·색상 코드·추천 화장품·스타일링 가이드)와 진단에 사용한 얼굴 이미지</li>
        <li>프로필: 닉네임, 프로필 이미지 주소, 피부 타입, 평소 베이스 호수, 자기소개</li>
        <li>내 파우치: 저장한 추천 화장품 위시리스트</li>
        <li>커뮤니티: 이용자가 작성한 뷰티 팁·댓글·좋아요·스크랩 기록</li>
      </UL>
      <P>
        이 정보는 서버로 전송되지 않으며, 이용자가 사용하는 브라우저에서만 열람됩니다. 브라우저 데이터 삭제, 시크릿 모드 종료, 다른
        기기로의 변경 시 기록이 사라질 수 있습니다. 서비스의 '마이페이지'에서 진단 기록을 직접 삭제할 수도 있습니다.
      </P>

      <H2>4. 쿠키 및 Google AdSense 광고</H2>
      <P>
        본 서비스는 Google LLC가 제공하는 웹 광고 서비스(<strong>Google AdSense</strong>)를 게재하며, 아래와 같이 제3자 공급업체의
        쿠키 사용에 관한 사항을 고지합니다.
      </P>
      <UL>
        <li>
          Google은 제3자 공급업체로서 쿠키를 사용하여 이용자가 본 사이트 및 인터넷상의 다른 웹사이트를 방문한 기록을 바탕으로 광고를
          게재합니다.
        </li>
        <li>
          Google의 광고 쿠키 사용으로 Google 및 그 파트너는 이용자의 인터넷 방문 기록을 바탕으로 맞춤형 광고를 제공할 수 있습니다.
        </li>
        <li>
          이용자는{' '}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className={linkCls}>
            Google 광고 설정(Google Ads Settings)
          </a>
          에서 맞춤형 광고를 비활성화할 수 있으며,{' '}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className={linkCls}>
            www.aboutads.info
          </a>
          에서 제3자 공급업체의 맞춤형 광고용 쿠키 사용을 거부할 수 있습니다.
        </li>
        <li>
          서비스는 Google AdSense 등 제3자 광고·콘텐츠 제공 과정에서 브라우저 종류, 운영체제, 접속 시간, 대략적인 위치 등 비식별 기술
          정보가 자동으로 수집될 수 있습니다. 현재 컬러모어는 자체 방문자 분석 도구를 사용하지 않습니다.
        </li>
      </UL>

      <H2>5. 외부 서비스 이용</H2>
      <UL>
        <li>화면 표시용 글꼴: jsDelivr CDN의 Pretendard 글꼴을 불러옵니다.</li>
        <li>예시 이미지: 샘플 모델 사진과 기본 프로필 이미지는 Unsplash 이미지 주소를 불러옵니다.</li>
        <li>AI 진단: Google Gemini API를 통해 사진을 분석합니다.</li>
        <li>광고: Google AdSense를 통해 광고가 표시됩니다.</li>
      </UL>
      <P>위 외부 서비스 이용 시 해당 사업자의 서버로 이용자의 IP 주소·접속 정보가 전달될 수 있습니다.</P>

      <H2>6. 정보의 보유 및 파기</H2>
      <P>
        서비스는 이용자의 개인정보를 별도로 보관하지 않습니다. 브라우저 로컬 저장소의 정보는 이용자가 직접 브라우저 설정에서 사이트
        데이터를 삭제하거나 '마이페이지'에서 기록을 삭제하면 즉시 파기됩니다. 다만, 서비스가 호스팅 사업자(Cloudflare) 등을 통해 접속
        기록을 처리하는 경우 해당 사업자의 정책과 관련 법령에 따른 기간 동안 보관될 수 있습니다.
      </P>

      <H2>7. 이용자의 권리와 행사 방법</H2>
      <UL>
        <li>브라우저 설정에서 쿠키 저장을 차단하거나 사이트 데이터(localStorage)를 삭제할 수 있습니다.</li>
        <li>Google 광고 설정 또는 www.aboutads.info에서 맞춤형 광고 수신을 거부할 수 있습니다.</li>
        <li>진단 기록 삭제 등 개인정보와 관련한 요청은 아래 문의처로 보내주시면 성실히 처리하겠습니다.</li>
      </UL>

      <H2>8. 만 14세 미만 아동의 개인정보</H2>
      <P>
        서비스는 만 14세 미만 아동을 주 대상으로 하지 않으며, 아동의 개인정보를 의도적으로 수집하지 않습니다. 법정대리인이 삭제를
        요청하는 경우 지체 없이 조치하겠습니다.
      </P>

      <H2>9. 개인정보 보호책임자 및 문의처</H2>
      <P>
        개인정보 처리와 관련한 문의, 불만 처리, 열람·삭제 요청은 아래 공식 문의 채널로 접수해 주시면 신속하게 답변드리겠습니다.
      </P>
      <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm text-stone-700 mb-3">
        <p>
          <strong>운영자:</strong> 컬러모어(Colormore) 운영팀
        </p>
        <p className="mt-1">
          <strong>개인정보 보호책임자:</strong> 컬러모어 운영팀
        </p>
        <p className="mt-1">
          <strong>공식 문의 이메일:</strong>{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkCls}>
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-1">
          <strong>온라인 접수:</strong>{' '}
          <a href={GITHUB_ISSUES_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
            GitHub 공개 저장소 이슈 페이지 (github.com/Choi-HB/personalcolor/issues)
          </a>
        </p>
      </div>

      <H2>10. 방침의 변경 및 시행일</H2>
      <P>
        본 방침은 법령·서비스 내용 변경에 따라 개정될 수 있으며, 변경 시 본 페이지를 통해 공지합니다. 변경된 방침은 게시한 시점부터
        효력이 발생합니다.
      </P>
      <P>
        <strong>시행일: {EFFECTIVE_DATE}</strong>
      </P>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                                   이용약관                                   */
/* -------------------------------------------------------------------------- */

const TermsContent: React.FC = () => (
  <div>
    <P>
      본 약관은 컬러모어(Colormore, 이하 "서비스")가 제공하는 인터넷 서비스의 이용 조건과 절차, 이용자와 운영자의 권리·의무 및 책임 사항을
      규정합니다. 서비스를 이용하면 본 약관에 동의한 것으로 봅니다.
    </P>

    <H2>제1조 (목적)</H2>
    <P>
      본 약관은 이용자가 컬러모어의 퍼스널 컬러 진단, 가상 드레이핑, 컬러 백과, 커뮤니티 등 제반 기능을 이용함에 있어 운영자와
      이용자 간의 권리·의무와 책임 사항을 정하는 것을 목적으로 합니다.
    </P>

    <H2>제2조 (서비스의 내용)</H2>
    <UL>
      <li>사진을 이용한 AI 퍼스널 컬러 진단과 진단 리포트 제공</li>
      <li>16색 가상 컬러 드레이핑(천 대보기) 시뮬레이션</li>
      <li>4계절 12타입 퍼스널 컬러 백과, 스타일링 칼럼, 자주 묻는 질문(FAQ) 등 읽을거리</li>
      <li>커뮤니티 게시글·댓글·스크랩 기능(이용자 브라우저에 저장)</li>
      <li>마이페이지: 진단 기록, 내 파우치, 프로필 관리</li>
    </UL>

    <H2>제3조 (이용 및 회원가입)</H2>
    <UL>
      <li>서비스는 무료로 제공되며 회원가입이나 로그인 없이 이용할 수 있습니다.</li>
      <li>서비스는 인터넷에 연결된 브라우저에서 동작하며, 이용자가 브라우저 데이터를 삭제하거나 기기를 변경하면 저장된 진단 기록·게시글 등이 소실될 수 있습니다.</li>
      <li>만 14세 미만 이용자는 법정대리인의 동의 하에 서비스를 이용해 주시기 바랍니다.</li>
    </UL>

    <H2>제4조 (콘텐츠의 성격과 한계)</H2>
    <UL>
      <li>
        서비스가 제공하는 퍼스널 컬러 진단 결과, 가상 드레이핑, 화장품·헤어·주얼리 추천, 컬러 백과 콘텐츠는 의류·메이크업·헤어 컬러 선택에
        참고하도록 제공되는 <strong>뷰티·스타일링 참고 정보</strong>입니다.
      </li>
      <li>
        위 콘텐츠는 피부 질환이나 건강 상태를 판별·치료하는 <strong>의학적 진단이나 전문 의료 행위가 아니며</strong>, 피부과 전문의 등
        전문가의 상담을 대신하지 않습니다.
      </li>
      <li>
        촬영 조명·카메라 상태·모니터 색 설정·메이크업 여부에 따라 진단 결과와 가상 드레이핑의 보이는 색이 달라질 수 있습니다.
      </li>
      <li>
        추천 화장품의 가격·재고·실제 발색·상품 정보는 판매처 기준이며, 운영자는 이를 보장하지 않습니다. 구매 전 판매처에서 확인하시고,
        최종 선택과 구매에 대한 책임은 이용자에게 있습니다.
      </li>
    </UL>

    <H2>제5조 (이용자의 의무)</H2>
    <UL>
      <li>이용자는 서비스 이용 시 관련 법령과 공공질서·미풍양속을 지켜야 합니다.</li>
      <li>
        커뮤니티에서 타인의 권리를 침해하는 글, 허위·광고성 스팸, 불법·음란·혐오 표현, 의료·미용 효과에 관한 허위 과장 정보, 타인의
        얼굴 사진을 무단으로 게시하는 행위를 해서는 안 됩니다.
      </li>
      <li>다른 이용자의 서비스 이용을 방해하거나 서버·네트워크에 과도한 부하를 주는 행위를 해서는 안 됩니다.</li>
    </UL>

    <H2>제6조 (지식재산권)</H2>
    <P>
      서비스가 작성한 텍스트, 백과 콘텐츠, 디자인, 편집 구성에 대한 저작권은 운영자에게 있습니다. 이용자는 개인적·비상업적 목적으로
      서비스 콘텐츠를 이용할 수 있으며, 운영자의 사전 동의 없이 복제·배포·상업적 이용을 해서는 안 됩니다. 외부에서 제공되는 글꼴·이미지
      등은 각 권리자의 이용 조건을 따릅니다. 이용자가 진단 결과를 개인적으로 참고·공유하는 것은 자유롭습니다.
    </P>

    <H2>제7조 (광고)</H2>
    <P>
      서비스는 무료 운영을 위해 Google AdSense 등 제3자 광고를 게재할 수 있습니다. 광고 제공 과정에서의 쿠키 사용 등 개인정보 처리에
      관한 사항은{' '}
      <a href={PAGE_PATHS.privacy} className="text-rose-600 font-semibold hover:underline">
        개인정보처리방침
      </a>
      을 참고해 주세요.
    </P>

    <H2>제8조 (서비스의 변경·중단)</H2>
    <P>
      운영자는 서비스의 내용을 개선하거나 변경할 수 있으며, 시스템 점검·외부 서비스 장애·운영상 필요에 따라 서비스의 전부 또는 일부를
      일시적으로 중단할 수 있습니다. 무료 서비스의 특성상 서비스 중단·변경으로 인한 손해에 대해 운영자는 고의 또는 중과실이 없는 한
      책임을 지지 않습니다.
    </P>

    <H2>제9조 (책임의 제한)</H2>
    <P>
      운영자는 천재지변, 이용자의 기기·브라우저·인터넷 환경 문제, 제3자 서비스(호스팅, AI API, 광고 등)의 장애 등 운영자의 합리적인
      통제를 벗어난 사유로 발생한 손해에 대해 책임을 지지 않습니다. 본 조는 관련 법령이 허용하는 범위에서 적용됩니다.
    </P>

    <H2>제10조 (약관의 변경)</H2>
    <P>
      운영자는 관련 법령이나 서비스 변경에 따라 본 약관을 개정할 수 있으며, 개정 시 본 페이지에 변경 내용과 시행일을 공지합니다. 공지된
      시행일 이후 서비스를 계속 이용하면 개정 약관에 동의한 것으로 봅니다.
    </P>

    <H2>제11조 (준거법 및 분쟁 해결)</H2>
    <P>
      본 약관은 대한민국 법률에 따라 해석되고 적용됩니다. 서비스 이용과 관련한 분쟁은 양자가 성실히 협의하여 해결하며, 협의가 되지
      않는 경우 관련 법령이 정한 관할 법원에 제소할 수 있습니다.
    </P>

    <H2>부칙</H2>
    <P>
      <strong>본 약관은 {EFFECTIVE_DATE}부터 시행합니다.</strong>
    </P>
  </div>
);

/* -------------------------------------------------------------------------- */
/*                                   문의하기                                   */
/* -------------------------------------------------------------------------- */

const ContactContent: React.FC<{ onNavigateInfo: (page: InfoPage) => void }> = ({ onNavigateInfo }) => (
  <div>
    <P>
      컬러모어를 이용하시면서 불편한 점, 버그 신고, 기능 제안, 개인정보 관련 요청, 광고·제휴 문의가 있으시다면 아래 공식 이메일로
      보내주세요. 확인 후 가능한 한 빠르게 답변드리겠습니다.
    </P>

    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 sm:p-5 mb-4">
      <p className="text-xs font-bold text-rose-600 mb-1">공식 문의 이메일</p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="inline-flex items-center gap-2 text-lg sm:text-xl font-extrabold text-stone-900 hover:text-rose-600 break-all"
      >
        <Mail className="w-5 h-5 text-rose-500 shrink-0" />
        {CONTACT_EMAIL}
      </a>
      <p className="mt-2 text-xs text-stone-600">
        메일 제목에 문의 유형(예: [버그], [개인정보], [제휴])을 적어주시면 더 빠르게 확인할 수 있습니다. 브라우저·기기 정보와 상황을 함께
        알려주세요.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <p className="text-xs font-bold text-rose-600 mb-1">서비스 문의 · 버그 신고 · 기능 제안</p>
        <p className="text-sm text-stone-700 mb-2">
          사용 중 오류가 발생했거나 개선 아이디어가 있다면 저장소 이슈로 남겨 주세요. 기기·브라우저 정보와 상황을 함께 적어주시면 큰
          도움이 됩니다.
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('[컬러모어 문의]')}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-rose-600 hover:underline"
          >
            <Mail className="w-3.5 h-3.5" />
            이메일 보내기
          </a>
          <a
            href={GITHUB_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-stone-600 hover:text-rose-600 hover:underline"
          >
            GitHub 이슈 남기기
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <p className="text-xs font-bold text-rose-600 mb-1">개인정보 · 진단 기록 관련 문의</p>
        <p className="text-sm text-stone-700 mb-2">
          진단 기록은 이용자 브라우저에만 저장되므로, 기록 삭제는 브라우저의 사이트 데이터 삭제 또는 마이페이지에서 직접 하실 수
          있습니다. 그 밖의 개인정보 문의도 같은 이슈 채널로 접수해 주세요.
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('[컬러모어 개인정보 문의]')}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-rose-600 hover:underline"
          >
            <Mail className="w-3.5 h-3.5" />
            이메일 보내기
          </a>
          <a
            href={GITHUB_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-stone-600 hover:text-rose-600 hover:underline"
          >
            GitHub 이슈 남기기
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <p className="text-xs font-bold text-rose-600 mb-1">광고 · 제휴 문의</p>
        <p className="text-sm text-stone-700 mb-2">
          서비스 제휴, 콘텐츠 협업, 광고 관련 문의는 이슈 제목에 [제휴] 또는 [광고]를 붙여 남겨 주세요.
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('[컬러모어 제휴 문의]')}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-rose-600 hover:underline"
          >
            <Mail className="w-3.5 h-3.5" />
            이메일 보내기
          </a>
          <a
            href={GITHUB_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-stone-600 hover:text-rose-600 hover:underline"
          >
            GitHub 이슈 남기기
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
        <p className="text-xs font-bold text-rose-600 mb-1">자주 묻는 내용 바로가기</p>
        <ul className="text-sm text-stone-700 space-y-1.5">
          <li>
            <a
              href={PAGE_PATHS.privacy}
              onClick={(e) => {
                e.preventDefault();
                onNavigateInfo('privacy');
              }}
              className="font-semibold text-stone-700 hover:text-rose-600 hover:underline"
            >
              → 개인정보처리방침 (사진·쿠키 처리 안내)
            </a>
          </li>
          <li>
            <a
              href={PAGE_PATHS.terms}
              onClick={(e) => {
                e.preventDefault();
                onNavigateInfo('terms');
              }}
              className="font-semibold text-stone-700 hover:text-rose-600 hover:underline"
            >
              → 이용약관 (콘텐츠 성격·책임 범위)
            </a>
          </li>
          <li>
            <a
              href={PAGE_PATHS.about}
              onClick={(e) => {
                e.preventDefault();
                onNavigateInfo('about');
              }}
              className="font-semibold text-stone-700 hover:text-rose-600 hover:underline"
            >
              → 서비스 소개 (진단 원리·운영 원칙)
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div className="rounded-xl border border-rose-100 bg-rose-50/60 p-4 text-sm text-stone-700 mb-3 flex items-start gap-2">
      <Sparkles className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
      <div>
        <p className="font-bold text-stone-900 mb-1">답변 안내</p>
        <p>
          컬러모어는 별도의 고객센터 전화번호를 운영하지 않으며, 모든 문의는 공식 이메일({CONTACT_EMAIL}) 또는 GitHub 이슈로
          접수합니다. 영업일 기준 순차적으로 확인하고 있으며, 답변이 필요한 경우 접수 내용에 회신드립니다.
        </p>
      </div>
    </div>

    <div className="rounded-xl border border-stone-200 p-4 text-sm text-stone-600 flex items-start gap-2">
      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
      <p>
        진단 결과나 추천 화장품에 대한 의학적·피부과적 상담은 제공하지 않습니다. 피부 고민이 있으신 경우 피부과 전문의와 상담해 주세요.
      </p>
    </div>
  </div>
);

export default InfoPageView;
