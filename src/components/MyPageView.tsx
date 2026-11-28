import React, { useState } from 'react';
import {
  UserCheck,
  History,
  Heart,
  Bookmark,
  Calendar,
  Sparkles,
  Trash2,
  ExternalLink,
  Edit3,
  Check,
  Share2,
  Eye,
  Camera,
} from 'lucide-react';
import { PersonalColorResult, RecommendedCosmetic, UserProfile } from '../types/personalColor';
import { Storage } from '../utils/storage';

interface MyPageViewProps {
  profile: UserProfile;
  onUpdateProfile: (newProfile: UserProfile) => void;
  onSelectHistoryResult: (result: PersonalColorResult) => void;
  onNavigateToDiagnose: () => void;
  onUpdatePouchCount: () => void;
}

export const MyPageView: React.FC<MyPageViewProps> = ({
  profile,
  onUpdateProfile,
  onSelectHistoryResult,
  onNavigateToDiagnose,
  onUpdatePouchCount,
}) => {
  const [activeTab, setActiveTab] = useState<'history' | 'pouch' | 'bookmarks'>('history');
  const [history, setHistory] = useState<PersonalColorResult[]>(() => Storage.getHistory());
  const [pouch, setPouch] = useState<RecommendedCosmetic[]>(() => Storage.getPouch());
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Profile Edit fields
  const [nicknameInput, setNicknameInput] = useState(profile.nickname);
  const [skinTypeInput, setSkinTypeInput] = useState(profile.skinType);
  const [toneNumberInput, setToneNumberInput] = useState(profile.skinToneNumber);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2200);
  };

  const handleDeleteHistory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('이 진단 기록을 삭제하시겠습니까?')) {
      const updated = Storage.deleteDiagnosis(id);
      setHistory(updated);
      showToast('진단 기록이 삭제되었습니다.');
    }
  };

  const handleRemovePouchItem = (item: RecommendedCosmetic) => {
    Storage.togglePouchItem(item);
    const updated = Storage.getPouch();
    setPouch(updated);
    onUpdatePouchCount();
    showToast(`[${item.brand}] ${item.name}을(를) 파우치에서 삭제했습니다.`);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      ...profile,
      nickname: nicknameInput.trim() || '컬러러버',
      skinType: skinTypeInput,
      skinToneNumber: toneNumberInput,
    };
    Storage.saveProfile(updated);
    onUpdateProfile(updated);
    setIsEditingProfile(false);
    showToast('프로필 정보가 수정되었습니다! ✨');
  };

  // Format date helper
  const formatDate = (timestamp: number) => {
    const d = new Date(timestamp);
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const bookmarkedPosts = Storage.getPosts().filter((p) => p.isBookmarked);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white text-xs sm:text-sm px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-stone-700 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* User Profile Card & Digital Color Card */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={profile.avatar}
                alt={profile.nickname}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-stone-200 shadow-sm"
              />
              <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs">
                ✨
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900">
                  {profile.nickname}
                </h2>
                <button
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
                  title="프로필 편집"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100">
                  {profile.subType || profile.personalColor || '퍼스널 컬러 미진단'}
                </span>
                <span className="text-xs text-stone-600">
                  {profile.skinType} · {profile.skinToneNumber}
                </span>
              </div>
              <p className="text-xs text-stone-600 mt-1">{profile.bio}</p>
            </div>
          </div>

          {/* Quick Metrics Badge */}
          <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-200/80">
            <div className="text-center px-3 border-r border-stone-200">
              <span className="text-[10px] text-stone-500 font-bold block">진단 기록</span>
              <span className="text-base font-extrabold text-stone-900">{history.length}회</span>
            </div>
            <div className="text-center px-3 border-r border-stone-200">
              <span className="text-[10px] text-stone-500 font-bold block">내 파우치</span>
              <span className="text-base font-extrabold text-rose-600">{pouch.length}개</span>
            </div>
            <div className="text-center px-3">
              <span className="text-[10px] text-stone-500 font-bold block">스크랩 팁</span>
              <span className="text-base font-extrabold text-amber-600">{bookmarkedPosts.length}개</span>
            </div>
          </div>
        </div>

        {/* Profile Edit Modal / Drawer */}
        {isEditingProfile && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 pt-6 border-t border-stone-100 bg-stone-50/70 p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1">닉네임</label>
              <input
                type="text"
                value={nicknameInput}
                onChange={(e) => setNicknameInput(e.target.value)}
                className="w-full p-2 rounded-xl bg-white border border-stone-200 text-xs focus:ring-2 focus:ring-rose-200"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1">피부 타입</label>
              <select
                value={skinTypeInput}
                onChange={(e) => setSkinTypeInput(e.target.value)}
                className="w-full p-2 rounded-xl bg-white border border-stone-200 text-xs focus:ring-2 focus:ring-rose-200"
              >
                <option value="수부지 (수분부족지성)">수부지 (수분부족지성)</option>
                <option value="건성">건성</option>
                <option value="지성">지성</option>
                <option value="복합성">복합성</option>
                <option value="민감성">민감성</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700 block mb-1">평소 베이스 호수</label>
              <select
                value={toneNumberInput}
                onChange={(e) => setToneNumberInput(e.target.value)}
                className="w-full p-2 rounded-xl bg-white border border-stone-200 text-xs focus:ring-2 focus:ring-rose-200"
              >
                <option value="13호 ~ 17호 (아주 밝은 톤)">13호 ~ 17호 (아주 밝은 톤)</option>
                <option value="19호 ~ 21호 (보통 밝은 톤)">19호 ~ 21호 (보통 밝은 톤)</option>
                <option value="22호 ~ 23호 (자연스러운 톤)">22호 ~ 23호 (자연스러운 톤)</option>
                <option value="24호 이상 (차분한 건강톤)">24호 이상 (차분한 건강톤)</option>
              </select>
            </div>

            <div className="sm:col-span-3 flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditingProfile(false)}
                className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-medium text-stone-600 hover:bg-stone-100"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-bold hover:bg-rose-600"
              >
                저장하기
              </button>
            </div>
          </form>
        )}
      </div>

      {/* My Page Segmented Tabs */}
      <div className="flex items-center gap-2 p-1.5 bg-stone-200/70 rounded-2xl max-w-lg mx-auto">
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'history'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <History className="w-4 h-4" />
          <span>진단 기록 ({history.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('pouch')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'pouch'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>내 파우치 ({pouch.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'bookmarks'
              ? 'bg-white text-stone-900 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>스크랩 ({bookmarkedPosts.length})</span>
        </button>
      </div>

      {/* Tab Content 1: Diagnosis History */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-stone-900">
              저장된 퍼스널 컬러 진단 기록
            </h3>
            <button
              onClick={onNavigateToDiagnose}
              className="flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>새 사진으로 진단하기</span>
            </button>
          </div>

          {history.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
              <Sparkles className="w-10 h-10 text-stone-300 mx-auto mb-3" />
              <h4 className="text-base font-bold text-stone-800">
                아직 저장된 진단 기록이 없습니다
              </h4>
              <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
                카메라로 얼굴을 촬영하거나 사진을 업로드하여 첫 번째 퍼스널 컬러를 찾아보세요!
              </p>
              <button
                onClick={onNavigateToDiagnose}
                className="mt-4 px-5 py-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                첫 진단 시작하기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectHistoryResult(item)}
                  className="bg-white rounded-2xl border border-stone-200 hover:border-rose-400 p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100">
                          {item.subType || item.season}
                        </span>
                        <span className="text-[10px] font-bold text-stone-500">
                          {item.confidence}% 신뢰도
                        </span>
                      </div>
                      <button
                        onClick={(e) => handleDeleteHistory(item.id, e)}
                        className="p-1 text-stone-400 hover:text-rose-600 rounded-md transition-colors"
                        title="기록 삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      {item.imageUrl && (
                        <img
                          src={item.imageUrl}
                          alt="진단 사진"
                          className="w-16 h-20 rounded-xl object-cover border border-stone-200 shadow-inner shrink-0"
                        />
                      )}
                      <div className="overflow-hidden">
                        <h4 className="text-base font-extrabold text-stone-900 group-hover:text-rose-600 transition-colors">
                          {item.season}
                        </h4>
                        <p className="text-xs text-stone-500 mt-0.5 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(item.timestamp)}</span>
                        </p>
                        <p className="text-xs text-stone-600 line-clamp-2 mt-2 leading-snug">
                          {item.detailedAnalysis}
                        </p>
                      </div>
                    </div>

                    {/* Best color chips thumbnail */}
                    <div className="flex items-center gap-1.5 p-2 bg-stone-50 rounded-xl border border-stone-100">
                      <span className="text-[10px] font-bold text-stone-500 shrink-0">베스트:</span>
                      <div className="flex items-center gap-1 overflow-hidden">
                        {item.bestColors.slice(0, 5).map((c, i) => (
                          <div
                            key={i}
                            className="w-5 h-5 rounded-md border border-black/10 shrink-0 shadow-2xs"
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="text-rose-600 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <Eye className="w-3.5 h-3.5" />
                      <span>전체 결과 리포트 확인</span>
                    </span>
                    <span className="text-stone-400">자세히 보기 →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content 2: My Pouch / Wishlist */}
      {activeTab === 'pouch' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-stone-900">
              내 파우치 (위시리스트 화장품)
            </h3>
            <span className="text-xs text-stone-500">
              총 {pouch.length}개 보관 중
            </span>
          </div>

          {pouch.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
              <Heart className="w-10 h-10 text-stone-300 mx-auto mb-3" />
              <h4 className="text-base font-bold text-stone-800">
                파우치에 담긴 화장품이 없습니다
              </h4>
              <p className="text-xs text-stone-500 mt-1">
                진단 결과 페이지에서 추천된 인생 립, 블러셔, 섀도우를 '내 파우치 담기'로 찜해보세요!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {pouch.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs flex flex-col justify-between hover:border-rose-300 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-extrabold text-stone-500 uppercase">
                        {item.brand}
                      </span>
                      <button
                        onClick={() => handleRemovePouchItem(item)}
                        className="text-stone-400 hover:text-rose-600 p-1"
                        title="파우치에서 삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-full shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: item.hex }}
                      ></div>
                      <div>
                        <h4 className="text-xs font-bold text-stone-900 line-clamp-1">
                          {item.name}
                        </h4>
                        <p className="text-xs text-rose-600 font-semibold">{item.shade}</p>
                      </div>
                    </div>

                    <p className="text-[11px] text-stone-600 bg-stone-50 p-2 rounded-lg leading-relaxed mb-3">
                      💡 {item.tip}
                    </p>
                  </div>

                  <a
                    href={`https://search.shopping.naver.com/search/all?query=${encodeURIComponent(
                      `${item.brand} ${item.name} ${item.shade}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-lg border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>가격 및 판매처 검색</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content 3: Bookmarks */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-stone-900">
            스크랩한 뷰티 팁 ({bookmarkedPosts.length})
          </h3>

          {bookmarkedPosts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
              <Bookmark className="w-10 h-10 text-stone-300 mx-auto mb-3" />
              <h4 className="text-base font-bold text-stone-800">
                스크랩한 게시물이 없습니다
              </h4>
              <p className="text-xs text-stone-500 mt-1">
                커뮤니티에서 유용한 메이크업 꿀팁과 후기를 북마크해보세요.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarkedPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-rose-600">
                      {post.author.personalColor}
                    </span>
                    <span className="text-[11px] text-stone-600">{post.createdAt}</span>
                  </div>
                  <h4 className="text-sm font-bold text-stone-900">{post.title}</h4>
                  <p className="text-xs text-stone-600 line-clamp-2 mt-1 leading-relaxed">
                    {post.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Quick Seasonal Reference & Pouch Curation Guide */}
      <section className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-extrabold text-stone-900">
            퍼스널 컬러별 파우치 큐레이션 & 쇼핑 체크 가이드
          </h3>
          <p className="text-xs text-stone-600 mt-1 leading-relaxed">
            진단 리포트에서 저장한 내 파우치 아이템과 커뮤니티 스크랩 팁을 4계절 톤 기준과 함께 비교해
            보면 중복 구매 없이 나에게 꼭 맞는 데일리 화장품을 구성할 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200/70 space-y-1">
            <span className="font-extrabold text-amber-900 block">봄 웜톤 (Spring)</span>
            <p className="text-stone-600 leading-snug">
              맑은 피치·살구·코랄 글로우 립과 옐로우 골드 포인트, 아이보리/크림 상의 추천
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-sky-50/50 border border-sky-200/70 space-y-1">
            <span className="font-extrabold text-sky-900 block">여름 쿨톤 (Summer)</span>
            <p className="text-stone-600 leading-snug">
              투명한 베이비 핑크·로즈 모브 틴트, 실버/화이트 골드 주얼리와 라벤더·소라빛 코디
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-orange-50/50 border border-orange-200/70 space-y-1">
            <span className="font-extrabold text-orange-950 block">가을 웜톤 (Autumn)</span>
            <p className="text-stone-600 leading-snug">
              브릭 칠리·누드 베이지 매트/벨벳 립, 음영 섀도우와 브론즈·카키·머스타드 코디
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-200/70 space-y-1">
            <span className="font-extrabold text-indigo-950 block">겨울 쿨톤 (Winter)</span>
            <p className="text-stone-600 leading-snug">
              루비 레드·체리 플럼 고발색 립, 흑백 고대비 스타일링과 플래티넘·실버 주얼리
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
