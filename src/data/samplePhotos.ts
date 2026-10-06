export interface SamplePhoto {
  id: string;
  name: string;
  label: string;
  seasonHint: string;
  imageUrl: string;
}

export const SAMPLE_PHOTOS: SamplePhoto[] = [
  {
    id: 'sample-spring',
    name: '민지 (봄 웜톤 추천)',
    label: '따뜻하고 맑은 피부톤',
    seasonHint: '봄 웜 라이트',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: 'sample-summer',
    name: '서연 (여름 쿨톤 추천)',
    label: '투명하고 뽀얀 피부톤',
    seasonHint: '여름 쿨 라이트',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: 'sample-autumn',
    name: '지우 (가을 웜톤 추천)',
    label: '그윽하고 따뜻한 베이지톤',
    seasonHint: '가을 웜 뮤트',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: 'sample-winter',
    name: '유진 (겨울 쿨톤 추천)',
    label: '또렷한 흑발 & 쿨 아이보리',
    seasonHint: '겨울 쿨 브라이트',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80',
  },
];
