import React, { useState } from 'react';
import {
  Users,
  Search,
  PenSquare,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Filter,
  Check,
  Tag,
  Sparkles,
  ExternalLink,
  Send,
  X,
} from 'lucide-react';
import { CommunityPost, SeasonKey, UserProfile } from '../types/personalColor';
import { Storage } from '../utils/storage';

interface CommunityViewProps {
  initialSeasonFilter?: SeasonKey | 'all';
  profile: UserProfile;
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  initialSeasonFilter = 'all',
  profile,
}) => {
  const [posts, setPosts] = useState<CommunityPost[]>(() => Storage.getPosts());
  const [seasonFilter, setSeasonFilter] = useState<SeasonKey | 'all'>(initialSeasonFilter);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isWriteModalOpen, setIsWriteModalOpen] = useState<boolean>(false);
  const [expandedCommentsPostId, setExpandedCommentsPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState<{ [postId: string]: string }>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New post form state
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newSeason, setNewSeason] = useState<SeasonKey | 'all'>('all');
  const [newTags, setNewTags] = useState('');
  const [newCosmeticBrand, setNewCosmeticBrand] = useState('');
  const [newCosmeticName, setNewCosmeticName] = useState('');
  const [newCosmeticShade, setNewCosmeticShade] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2200);
  };

  const handleLike = (postId: string) => {
    const updated = Storage.toggleLikePost(postId);
    setPosts(updated);
  };

  const handleBookmark = (postId: string) => {
    const updated = Storage.toggleBookmarkPost(postId);
    setPosts(updated);
    showToast('마이페이지 스크랩 보관함에 반영되었습니다! 📌');
  };

  const handleAddComment = (postId: string) => {
    const text = commentInput[postId]?.trim();
    if (!text) return;

    const updated = Storage.addComment(
      postId,
      profile.nickname || '익명 뷰티러버',
      profile.subType || profile.personalColor || '퍼스널컬러 회원',
      text
    );
    setPosts(updated);
    setCommentInput({ ...commentInput, [postId]: '' });
    showToast('댓글이 등록되었습니다.');
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      alert('제목과 내용을 모두 입력해주세요.');
      return;
    }

    const tagsArray = newTags
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const cosmetics =
      newCosmeticBrand && newCosmeticName
        ? [{ brand: newCosmeticBrand, name: newCosmeticName, shade: newCosmeticShade }]
        : undefined;

    const created = Storage.addPost({
      author: {
        name: profile.nickname,
        avatar: profile.avatar,
        personalColor: profile.subType || profile.personalColor || '퍼스널컬러 회원',
        skinType: `${profile.skinType} / ${profile.skinToneNumber}`,
      },
      title: newTitle.trim(),
      content: newContent.trim(),
      seasonCategory: newSeason,
      tags: tagsArray.length > 0 ? tagsArray : ['뷰티팁', '퍼스널컬러'],
      cosmeticsMentioned: cosmetics,
    });

    setPosts([created, ...posts]);
    setIsWriteModalOpen(false);
    setNewTitle('');
    setNewContent('');
    setNewTags('');
    setNewCosmeticBrand('');
    setNewCosmeticName('');
    setNewCosmeticShade('');
    showToast('새 뷰티 팁 게시물이 커뮤니티에 등록되었습니다! ✨');
  };

  // Filter posts
  const filteredPosts = posts.filter((post) => {
    const matchesSeason =
      seasonFilter === 'all' || post.seasonCategory === seasonFilter || post.seasonCategory === 'all';
    const matchesQuery =
      !searchQuery.trim() ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      post.cosmeticsMentioned?.some(
        (c) =>
          c.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.shade.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesSeason && matchesQuery;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white text-xs sm:text-sm px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-stone-700 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>K-Beauty 톤 맞춤 커뮤니티</span>
          </div>
          <h2 className="text-2xl font-extrabold text-stone-900 tracking-tight">
            퍼스널 컬러 뷰티 팁 & 꿀조합 나눔
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            같은 톤 회원들과 인생 립 발색, 실패 없는 파데 호수, 올리브영 세일 꿀조합을 나눠보세요.
          </p>
        </div>

        <button
          onClick={() => setIsWriteModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs sm:text-sm font-bold shadow-sm hover:opacity-95 transition-all shrink-0"
        >
          <PenSquare className="w-4 h-4" />
          <span>뷰티 팁 & 후기 작성</span>
        </button>
      </div>

      {/* Search & Season Filter Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        {/* Season Filter Chips */}
        <div className="flex items-center gap-1.5 p-1 bg-stone-200/70 rounded-xl overflow-x-auto w-full md:w-auto">
          {[
            { key: 'all', label: '전체' },
            { key: 'spring', label: '봄 웜톤' },
            { key: 'summer', label: '여름 쿨톤' },
            { key: 'autumn', label: '가을 웜톤' },
            { key: 'winter', label: '겨울 쿨톤' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setSeasonFilter(key as any)}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                seasonFilter === key
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="제품명, 톤, 꿀팁 검색 (예: 베어그레이프)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-400 placeholder:text-stone-400"
          />
        </div>
      </div>

      {/* Post List */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
            <Sparkles className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <h4 className="text-base font-bold text-stone-800">
              조건에 맞는 뷰티 팁이 아직 없습니다
            </h4>
            <p className="text-xs text-stone-500 mt-1">
              첫 번째로 나만의 인생템과 메이크업 꿀팁을 남겨보세요!
            </p>
            <button
              onClick={() => setIsWriteModalOpen(true)}
              className="mt-4 px-4 py-2 bg-rose-500 text-white rounded-xl text-xs font-bold"
            >
              뷰티 팁 작성하기
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => {
            const isCommentsExpanded = expandedCommentsPostId === post.id;
            return (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs hover:border-stone-300 transition-all space-y-4"
              >
                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-9 h-9 rounded-full object-cover border border-stone-200"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-stone-900">
                          {post.author.name}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100">
                          {post.author.personalColor}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-600">
                        {post.author.skinType} · {post.createdAt}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Title & Content */}
                <div>
                  <h3 className="text-base font-bold text-stone-900 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 mt-2 whitespace-pre-line leading-relaxed">
                    {post.content}
                  </p>
                </div>

                {/* Attached Image if any */}
                {post.imageUrl && (
                  <div className="rounded-xl overflow-hidden max-h-72 border border-stone-200">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Mentioned Cosmetics Chips */}
                {post.cosmeticsMentioned && post.cosmeticsMentioned.length > 0 && (
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/80">
                    <span className="text-[11px] font-bold text-stone-500 block mb-2">
                      💄 본문에 언급된 화장품
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {post.cosmeticsMentioned.map((cosmetic, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-stone-200 shadow-2xs text-xs"
                        >
                          {cosmetic.hex && (
                            <span
                              className="w-3 h-3 rounded-full border border-black/10 shrink-0"
                              style={{ backgroundColor: cosmetic.hex }}
                            ></span>
                          )}
                          <span className="font-extrabold text-stone-700">[{cosmetic.brand}]</span>
                          <span className="font-medium text-stone-900">{cosmetic.name}</span>
                          <span className="text-rose-600 font-semibold">{cosmetic.shade}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.map((tag, i) => (
                      <span
                        key={i}
                        onClick={() => setSearchQuery(tag)}
                        className="text-[11px] text-stone-500 hover:text-stone-900 hover:underline cursor-pointer"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer Controls: Like, Comment, Bookmark, Share */}
                <div className="flex items-center justify-between pt-3 border-t border-stone-100 text-stone-500 text-xs">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1.5 font-medium transition-colors ${
                        post.isLiked ? 'text-rose-500 font-bold' : 'hover:text-stone-900'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500' : ''}`} />
                      <span>{post.likes}</span>
                    </button>

                    <button
                      onClick={() =>
                        setExpandedCommentsPostId(
                          isCommentsExpanded ? null : post.id
                        )
                      }
                      className="flex items-center gap-1.5 hover:text-stone-900 font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>댓글 {post.comments?.length || post.commentsCount || 0}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleBookmark(post.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        post.isBookmarked
                          ? 'text-amber-600 bg-amber-50'
                          : 'hover:text-stone-900 hover:bg-stone-100'
                      }`}
                      title="스크랩 / 북마크"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${post.isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`}
                      />
                    </button>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        showToast('게시물 링크가 복사되었습니다!');
                      }}
                      className="p-1.5 rounded-lg hover:text-stone-900 hover:bg-stone-100 transition-colors"
                      title="공유"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Comments Section Drawer */}
                {isCommentsExpanded && (
                  <div className="mt-4 pt-4 border-t border-stone-100 space-y-3 bg-stone-50/70 p-4 rounded-xl">
                    <h4 className="text-xs font-bold text-stone-800">
                      댓글 ({post.comments?.length || 0})
                    </h4>

                    {post.comments && post.comments.length > 0 ? (
                      <div className="space-y-2.5">
                        {post.comments.map((comment) => (
                          <div
                            key={comment.id}
                            className="bg-white p-2.5 rounded-lg border border-stone-200/80 text-xs"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-stone-900">
                                  {comment.author.name}
                                </span>
                                <span className="text-[10px] text-stone-500">
                                  ({comment.author.personalColor})
                                </span>
                              </div>
                              <span className="text-[10px] text-stone-600">
                                {comment.createdAt}
                              </span>
                            </div>
                            <p className="text-stone-700 leading-normal">{comment.content}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-stone-600 py-1">
                        아직 댓글이 없습니다. 첫 의견을 남겨보세요!
                      </p>
                    )}

                    {/* New Comment Input */}
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        placeholder="따뜻한 댓글을 남겨보세요..."
                        value={commentInput[post.id] || ''}
                        onChange={(e) =>
                          setCommentInput({
                            ...commentInput,
                            [post.id]: e.target.value,
                          })
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddComment(post.id);
                        }}
                        className="flex-1 bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-200"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="p-2 rounded-xl bg-rose-500 text-white hover:bg-rose-600 transition-colors"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Write New Post Modal */}
      {isWriteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 mb-4">
              <h3 className="text-base font-bold text-stone-900">
                뷰티 팁 & 메이크업 후기 작성
              </h3>
              <button
                onClick={() => setIsWriteModalOpen(false)}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">
                  관련 퍼스널 컬러
                </label>
                <select
                  value={newSeason}
                  onChange={(e) => setNewSeason(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-stone-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-300"
                >
                  <option value="all">전체 톤 공통 팁</option>
                  <option value="spring">봄 웜톤 (Spring Warm)</option>
                  <option value="summer">여름 쿨톤 (Summer Cool)</option>
                  <option value="autumn">가을 웜톤 (Autumn Warm)</option>
                  <option value="winter">겨울 쿨톤 (Winter Cool)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">
                  글 제목
                </label>
                <input
                  type="text"
                  placeholder="예: 여쿨라 인생 틴트 3종 발색 비교!"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-300"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">
                  내용
                </label>
                <textarea
                  rows={5}
                  placeholder="사용해본 화장품 후기나 발색 꿀팁, 실패 없는 조합을 공유해주세요."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-300 leading-relaxed"
                  required
                />
              </div>

              {/* Mentioned Cosmetic (Optional) */}
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                <span className="text-xs font-bold text-stone-700 block mb-2">
                  추천 화장품 등록 (선택)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="브랜드 (예: 롬앤)"
                    value={newCosmeticBrand}
                    onChange={(e) => setNewCosmeticBrand(e.target.value)}
                    className="p-2 rounded-lg bg-white border border-stone-200 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="제품명 (예: 쥬시래스팅)"
                    value={newCosmeticName}
                    onChange={(e) => setNewCosmeticName(e.target.value)}
                    className="p-2 rounded-lg bg-white border border-stone-200 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="색상 (예: 25 베어그레이프)"
                    value={newCosmeticShade}
                    onChange={(e) => setNewCosmeticShade(e.target.value)}
                    className="p-2 rounded-lg bg-white border border-stone-200 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">
                  태그 (쉼표로 구분)
                </label>
                <input
                  type="text"
                  placeholder="예: 여름쿨톤, 인생립, 발색후기"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-300"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsWriteModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-600 hover:bg-stone-50"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-rose-500 text-white text-xs font-bold hover:bg-rose-600 shadow-sm"
                >
                  게시하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
