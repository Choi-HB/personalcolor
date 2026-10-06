export type SeasonKey = 'spring' | 'summer' | 'autumn' | 'winter';

export interface ExtractedFeatureColor {
  hex: string;
  name: string;
  label: string;
}

export interface RecommendedCosmetic {
  id: string;
  category: 'lip' | 'blush' | 'eyeshadow' | 'foundation';
  brand: string;
  name: string;
  shade: string;
  hex: string;
  additionalHex?: string[];
  finish?: string;
  tip: string;
  tag?: string;
}

export interface BestColorItem {
  hex: string;
  name: string;
  description: string;
  category?: string;
}

export interface WorstColorItem {
  hex: string;
  name: string;
  reason: string;
}

export interface PersonalColorResult {
  id: string;
  timestamp: number;
  imageUrl?: string;
  season: string; // e.g. '봄 웜톤 (Spring Warm)'
  seasonKey: SeasonKey;
  subType: string; // e.g. '봄 웜 라이트 (Spring Light)'
  undertone: 'Warm' | 'Cool' | 'Neutral-Warm' | 'Neutral-Cool';
  toneCharacteristics: {
    brightness: '고명도' | '중명도' | '저명도';
    saturation: '고채도' | '중채도' | '저채도';
    temperature: '웜 (Warm)' | '쿨 (Cool)' | '뉴트럴 (Neutral)';
    contrast: '고대비' | '중대비' | '저대비';
  };
  colorMetrics: {
    warmthScore: number; // 0 (Cool) ~ 100 (Warm)
    brightnessScore: number; // 0 (Deep) ~ 100 (Light)
    clarityScore: number; // 0 (Muted) ~ 100 (Clear/Bright)
    contrastScore: number; // 0 ~ 100
  };
  extractedFeatures: {
    skinTone: ExtractedFeatureColor;
    lipTone: ExtractedFeatureColor;
    eyeColor: ExtractedFeatureColor;
    hairColor: ExtractedFeatureColor;
  };
  bestColors: BestColorItem[];
  worstColors: WorstColorItem[];
  cosmetics: {
    lip: RecommendedCosmetic[];
    blush: RecommendedCosmetic[];
    eyeshadow: RecommendedCosmetic[];
    foundation: {
      shade: string;
      undertone: string;
      finish: string;
      tip: string;
    };
  };
  stylingGuide: {
    hairColors: Array<{ name: string; hex: string; tip: string }>;
    jewelry: { type: string; reason: string };
    fashionAdvice: string[];
    stylingSummary: string;
  };
  detailedAnalysis: string;
  confidence: number;
}

export interface CommunityComment {
  id: string;
  author: {
    name: string;
    personalColor: string;
    avatar?: string;
  };
  content: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    personalColor: string;
    skinType: string;
  };
  title: string;
  content: string;
  seasonCategory: SeasonKey | 'all';
  tags: string[];
  cosmeticsMentioned?: Array<{
    brand: string;
    name: string;
    shade: string;
    hex?: string;
  }>;
  likes: number;
  commentsCount: number;
  bookmarksCount: number;
  createdAt: string;
  isLiked?: boolean;
  isBookmarked?: boolean;
  imageUrl?: string;
  comments: CommunityComment[];
}

export interface UserProfile {
  nickname: string;
  avatar: string;
  personalColor?: string;
  subType?: string;
  skinType: string; // '건성' | '지성' | '복합성' | '수부지'
  skinToneNumber: string; // '17호' | '21호' | '23호'
  bio: string;
}
