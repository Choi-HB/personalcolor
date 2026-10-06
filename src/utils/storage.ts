import { CommunityPost, PersonalColorResult, RecommendedCosmetic, UserProfile } from '../types/personalColor';
import { INITIAL_COMMUNITY_POSTS } from '../data/communityData';

const KEYS = {
  HISTORY: 'colormore_history',
  POUCH: 'colormore_pouch',
  POSTS: 'colormore_posts',
  PROFILE: 'colormore_profile',
  ACTIVE_RESULT: 'colormore_active_result',
};

const DEFAULT_PROFILE: UserProfile = {
  nickname: '컬러러버',
  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
  personalColor: '봄 웜톤 (Spring Warm)',
  subType: '봄 웜 라이트',
  skinType: '수부지 (수분부족지성)',
  skinToneNumber: '21호',
  bio: '나만의 퍼스널 컬러와 꿀조합 화장품을 찾는 중이에요 ✨',
};

export const Storage = {
  // History
  getHistory(): PersonalColorResult[] {
    try {
      const data = localStorage.getItem(KEYS.HISTORY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveDiagnosis(result: PersonalColorResult): void {
    try {
      const history = Storage.getHistory();
      // Prepend to show latest first, avoid duplicates by id
      const filtered = history.filter((item) => item.id !== result.id);
      const updated = [result, ...filtered];
      localStorage.setItem(KEYS.HISTORY, JSON.stringify(updated));

      // Also update user profile with latest diagnosis
      const profile = Storage.getProfile();
      profile.personalColor = result.season;
      profile.subType = result.subType;
      Storage.saveProfile(profile);
    } catch (e) {
      console.error('Failed to save diagnosis to storage', e);
    }
  },

  deleteDiagnosis(id: string): PersonalColorResult[] {
    try {
      const history = Storage.getHistory().filter((item) => item.id !== id);
      localStorage.setItem(KEYS.HISTORY, JSON.stringify(history));
      return history;
    } catch {
      return [];
    }
  },

  // My Pouch / Cosmetics Wishlist
  getPouch(): RecommendedCosmetic[] {
    try {
      const data = localStorage.getItem(KEYS.POUCH);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  togglePouchItem(item: RecommendedCosmetic): boolean {
    try {
      const pouch = Storage.getPouch();
      const index = pouch.findIndex((p) => p.id === item.id || (p.brand === item.brand && p.name === item.name && p.shade === item.shade));
      let isAdded = false;
      if (index >= 0) {
        pouch.splice(index, 1);
        isAdded = false;
      } else {
        pouch.unshift(item);
        isAdded = true;
      }
      localStorage.setItem(KEYS.POUCH, JSON.stringify(pouch));
      return isAdded;
    } catch {
      return false;
    }
  },

  isItemInPouch(itemId: string): boolean {
    const pouch = Storage.getPouch();
    return pouch.some((p) => p.id === itemId);
  },

  // Community Posts
  getPosts(): CommunityPost[] {
    try {
      const data = localStorage.getItem(KEYS.POSTS);
      if (data) {
        return JSON.parse(data);
      }
      localStorage.setItem(KEYS.POSTS, JSON.stringify(INITIAL_COMMUNITY_POSTS));
      return INITIAL_COMMUNITY_POSTS;
    } catch {
      return INITIAL_COMMUNITY_POSTS;
    }
  },

  savePosts(posts: CommunityPost[]): void {
    try {
      localStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
    } catch (e) {
      console.error('Failed to save posts', e);
    }
  },

  addPost(newPost: Omit<CommunityPost, 'id' | 'likes' | 'commentsCount' | 'bookmarksCount' | 'createdAt' | 'comments'>): CommunityPost {
    const posts = Storage.getPosts();
    const created: CommunityPost = {
      ...newPost,
      id: `post-${Date.now()}`,
      likes: 0,
      commentsCount: 0,
      bookmarksCount: 0,
      createdAt: '방금 전',
      comments: [],
    };
    const updated = [created, ...posts];
    Storage.savePosts(updated);
    return created;
  },

  toggleLikePost(postId: string): CommunityPost[] {
    const posts = Storage.getPosts().map((post) => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likes: isLiked ? post.likes + 1 : Math.max(0, post.likes - 1),
        };
      }
      return post;
    });
    Storage.savePosts(posts);
    return posts;
  },

  toggleBookmarkPost(postId: string): CommunityPost[] {
    const posts = Storage.getPosts().map((post) => {
      if (post.id === postId) {
        const isBookmarked = !post.isBookmarked;
        return {
          ...post,
          isBookmarked,
          bookmarksCount: isBookmarked ? post.bookmarksCount + 1 : Math.max(0, post.bookmarksCount - 1),
        };
      }
      return post;
    });
    Storage.savePosts(posts);
    return posts;
  },

  addComment(postId: string, authorName: string, authorColor: string, content: string): CommunityPost[] {
    const posts = Storage.getPosts().map((post) => {
      if (post.id === postId) {
        const newComment = {
          id: `comment-${Date.now()}`,
          author: { name: authorName, personalColor: authorColor },
          content,
          createdAt: '방금 전',
        };
        return {
          ...post,
          commentsCount: post.commentsCount + 1,
          comments: [...(post.comments || []), newComment],
        };
      }
      return post;
    });
    Storage.savePosts(posts);
    return posts;
  },

  // Profile
  getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(KEYS.PROFILE);
      return data ? JSON.parse(data) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  },

  saveProfile(profile: UserProfile): void {
    try {
      localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save profile', e);
    }
  },
};
