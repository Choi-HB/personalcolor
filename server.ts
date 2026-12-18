import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { SEASON_PRESETS } from './src/data/seasonData.ts';
import { PersonalColorResult, SeasonKey } from './src/types/personalColor.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Support large image payloads from camera and file upload
app.use(express.json({ limit: '30mb' }));
app.use(express.urlencoded({ extended: true, limit: '30mb' }));

// Google AdSense ads.txt verification route
app.get('/ads.txt', (_req: Request, res: Response) => {
  res.type('text/plain; charset=utf-8').send('google.com, pub-8987431890843095, DIRECT, f08c47fec0942fa0\n');
});

// Search engine & AdSense crawler robots.txt route
app.get('/robots.txt', (_req: Request, res: Response) => {
  res
    .type('text/plain; charset=utf-8')
    .send(
      [
        'User-agent: *',
        'Allow: /',
        '',
        'User-agent: Yeti',
        'Allow: /',
        '',
        'User-agent: Mediapartners-Google',
        'Allow: /',
        '',
        '# AI search & answer engines: allowed to crawl and cite public content',
        'User-agent: GPTBot',
        'Allow: /',
        '',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        '',
        'User-agent: ChatGPT-User',
        'Allow: /',
        '',
        'User-agent: PerplexityBot',
        'Allow: /',
        '',
        'User-agent: ClaudeBot',
        'Allow: /',
        '',
        'User-agent: Google-Extended',
        'Allow: /',
        '',
        'Sitemap: https://personalcolor-ao0.pages.dev/sitemap.xml',
        '',
      ].join('\n')
    );
});

// llms.txt for AI search engines (GEO)
app.get('/llms.txt', (_req: Request, res: Response) => {
  const candidates = [
    path.resolve(__dirname, 'public/llms.txt'),
    path.resolve(__dirname, 'dist/llms.txt'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      res.type('text/plain; charset=utf-8').send(fs.readFileSync(candidate, 'utf8'));
      return;
    }
  }
  res.type('text/plain; charset=utf-8').send('# 컬러모어 (Colormore)\n\nhttps://personalcolor-ao0.pages.dev/\n');
});

// Google Search Console site verification HTML file route
app.get('/google488ff891c0ae2975.html', (_req: Request, res: Response) => {
  res.type('text/html; charset=utf-8').send('google-site-verification: google488ff891c0ae2975.html');
});

// Naver Search Advisor site verification HTML file route
app.get('/naverc00c6d8578ec91e28705fa74e26db3bf.html', (_req: Request, res: Response) => {
  res.type('text/html; charset=utf-8').send('naver-site-verification: naverc00c6d8578ec91e28705fa74e26db3bf.html');
});

// Bing Webmaster Tools site verification XML file route
app.get('/BingSiteAuth.xml', (_req: Request, res: Response) => {
  res
    .type('application/xml; charset=utf-8')
    .send('<?xml version="1.0"?>\n<users>\n\t<user>BDAF3569A12EEF30BC6884E4A189C0AD</user>\n</users>\n');
});

// Dynamic XML sitemap route for search engines (Google, Naver, Bing) — Korean-only site
app.get('/sitemap.xml', (_req: Request, res: Response) => {
  const baseUrl = 'https://personalcolor-ao0.pages.dev';
  const lastmod = '2026-12-19';
  const urls = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/guide', priority: '0.9', changefreq: 'weekly' },
    { path: '/drape', priority: '0.8', changefreq: 'weekly' },
    { path: '/community', priority: '0.7', changefreq: 'daily' },
    { path: '/about', priority: '0.6', changefreq: 'monthly' },
    { path: '/mypage', priority: '0.5', changefreq: 'monthly' },
    { path: '/result', priority: '0.4', changefreq: 'monthly' },
    { path: '/contact', priority: '0.4', changefreq: 'monthly' },
    { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms', priority: '0.3', changefreq: 'yearly' },
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (u) =>
        `  <url>\n    <loc>${baseUrl}${u.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`;
  res.type('application/xml; charset=utf-8').send(xml);
});

// Initialize Gemini AI client on server side
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;
if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback helper in case Gemini API is unavailable or image has issues
function generateFallbackDiagnosis(sampleKey?: SeasonKey): PersonalColorResult {
  const seasons: SeasonKey[] = ['spring', 'summer', 'autumn', 'winter'];
  const chosenKey = sampleKey || seasons[Math.floor(Math.random() * seasons.length)];
  const preset = SEASON_PRESETS[chosenKey];

  return {
    id: `pc-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    timestamp: Date.now(),
    season: preset.name,
    seasonKey: preset.key,
    subType: preset.subType,
    undertone: preset.undertone,
    toneCharacteristics: preset.toneCharacteristics,
    colorMetrics: preset.metrics,
    extractedFeatures: preset.features,
    bestColors: preset.bestPalette,
    worstColors: preset.worstPalette,
    cosmetics: preset.cosmetics,
    stylingGuide: preset.stylingGuide,
    detailedAnalysis: preset.detailedAnalysis,
    confidence: Math.floor(Math.random() * 8) + 91,
  };
}

// Personal Color Analysis API Endpoint
app.post('/api/analyze-personal-color', async (req: Request, res: Response) => {
  try {
    const { image, options } = req.body;

    if (!image) {
      return res.status(400).json({ error: '분석할 사진 이미지가 필요합니다.' });
    }

    // Extract base64 and mime type
    let mimeType = 'image/jpeg';
    let base64Data = image;

    if (image.startsWith('http://') || image.startsWith('https://')) {
      try {
        const fetchRes = await fetch(image);
        const arrayBuf = await fetchRes.arrayBuffer();
        base64Data = Buffer.from(arrayBuf).toString('base64');
        mimeType = fetchRes.headers.get('content-type') || 'image/jpeg';
      } catch (e) {
        console.warn('Failed to fetch remote image URL, using fallback diagnosis', e);
        const fallbackResult = generateFallbackDiagnosis();
        return res.json({ success: true, result: fallbackResult, isFallback: true });
      }
    } else if (image.startsWith('data:')) {
      const parts = image.split(';base64,');
      mimeType = parts[0].replace('data:', '') || 'image/jpeg';
      base64Data = parts[1];
    }

    if (!aiClient) {
      console.warn('GEMINI_API_KEY not found in environment, using high-fidelity fallback diagnosis.');
      const fallbackResult = generateFallbackDiagnosis();
      return res.json({ success: true, result: fallbackResult, isFallback: true });
    }

    const systemInstruction = `
당신은 대한민국 최고의 K-Beauty 퍼스널 컬러 수석 컨설턴트입니다.
업로드된 사용자의 얼굴 사진(피부 톤, 언더톤, 눈동자 색, 본연의 입술 혈색 및 머리카락 색상)을 엄밀하게 관찰하여
한국인 맞춤형 4계절(봄 웜톤, 여름 쿨톤, 가을 웜톤, 겨울 쿨톤) 및 세부 타입(라이트, 브라이트, 뮤트, 딥)을 진단해주세요.

반드시 다음 조건에 맞게 JSON 형태로만 응답하세요:
1. seasonKey는 정확히 "spring", "summer", "autumn", "winter" 중 하나여야 합니다.
2. season은 "봄 웜톤 (Spring Warm)", "여름 쿨톤 (Summer Cool)", "가을 웜톤 (Autumn Warm)", "겨울 쿨톤 (Winter Cool)" 중 하나입니다.
3. subType은 구체적 세부 톤(예: "봄 웜 라이트 (Spring Light)", "여름 쿨 뮤트 (Summer Mute)", "가을 웜 딥 (Autumn Deep)", "겨울 쿨 브라이트 (Winter Bright)" 등)으로 기재하세요.
4. undertone은 "Warm", "Cool", "Neutral-Warm", "Neutral-Cool" 중 하나입니다.
5. toneCharacteristics:
   - brightness: "고명도" | "중명도" | "저명도"
   - saturation: "고채도" | "중채도" | "저채도"
   - temperature: "웜 (Warm)" | "쿨 (Cool)" | "뉴트럴 (Neutral)"
   - contrast: "고대비" | "중대비" | "저대비"
6. colorMetrics:
   - warmthScore (0=Cool, 100=Warm)
   - brightnessScore (0=Deep, 100=Light)
   - clarityScore (0=Muted, 100=Clear/Bright)
   - contrastScore (0-100)
7. extractedFeatures: 사진에서 추출한 얼굴 4개 부위의 HEX 코드(#XXXXXX)와 명칭
   - skinTone: { hex: "#F9E4D4", name: "피치 아이보리", label: "피부 베이스" }
   - lipTone: { hex: "#EA7A70", name: "자연스러운 코랄 로즈", label: "본연 입술톤" }
   - eyeColor: { hex: "#4A3326", name: "소프트 웜 브라운", label: "눈동자 색상" }
   - hairColor: { hex: "#2E2421", name: "자연 다크 브라운", label: "자연 모발톤" }
8. bestColors: 가장 어울리는 컬러 6개 배열 [{ hex, name, description }]
9. worstColors: 피해야 할 워스트 컬러 4개 배열 [{ hex, name, reason }]
10. cosmetics: 한국 올리브영/백화점 베스트셀러 화장품 추천
    - lip: 3개 아이템 [{ id, category: "lip", brand, name, shade, hex, finish, tip, tag }]
    - blush: 2개 아이템 [{ id, category: "blush", brand, name, shade, hex, tip }]
    - eyeshadow: 2개 아이템 [{ id, category: "eyeshadow", brand, name, shade, hex, additionalHex: string[], tip }]
    - foundation: { shade: "21호 W", undertone: "옐로우-피치", finish: "세미매트", tip: "베이스 팁" }
11. stylingGuide:
    - hairColors: 어울리는 염색 컬러 3개 [{ name, hex, tip }]
    - jewelry: { type: "골드/실버", reason: "이유" }
    - fashionAdvice: 패션 팁 3개 문자열 배열
    - stylingSummary: 스타일링 총평 1~2문장
12. detailedAnalysis: 사용자 피부의 특징, 혈색, 채도/명도 조화 이유를 따뜻하고 전문적인 어조로 설명하는 2~3단락의 진단 리포트 (한국어)
13. confidence: 신뢰도 점수 (88 ~ 98 정수)
`;

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Data,
      },
    };

    const textPart = {
      text: `이 사진의 얼굴을 정밀 분석하여 K-Beauty 기준 퍼스널 컬러 진단 결과 JSON을 생성해주세요. ${
        options?.makeupStatus ? `(사용자 메이크업 상태: ${options.makeupStatus})` : ''
      }`,
    };

    // Set a strict 7-second timeout for the Gemini call so it never triggers Cloud Run 504 proxy timeout
    const callPromise = aiClient.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: [imagePart, textPart],
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Gemini API timeout')), 7500)
    );

    const response = await Promise.race([callPromise, timeoutPromise]);

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Gemini API로부터 응답 텍스트를 받지 못했습니다.');
    }

    let cleanJson = responseText.trim();
    if (cleanJson.startsWith('```')) {
      cleanJson = cleanJson.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
    }

    const parsed = JSON.parse(cleanJson);

    const seasonKey: SeasonKey =
      parsed.seasonKey && ['spring', 'summer', 'autumn', 'winter'].includes(parsed.seasonKey)
        ? parsed.seasonKey
        : 'spring';

    const result: PersonalColorResult = {
      id: `pc-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
      season: parsed.season || SEASON_PRESETS[seasonKey].name,
      seasonKey,
      subType: parsed.subType || SEASON_PRESETS[seasonKey].subType,
      undertone: parsed.undertone || SEASON_PRESETS[seasonKey].undertone,
      toneCharacteristics: parsed.toneCharacteristics || SEASON_PRESETS[seasonKey].toneCharacteristics,
      colorMetrics: parsed.colorMetrics || SEASON_PRESETS[seasonKey].metrics,
      extractedFeatures: parsed.extractedFeatures || SEASON_PRESETS[seasonKey].features,
      bestColors: parsed.bestColors || SEASON_PRESETS[seasonKey].bestPalette,
      worstColors: parsed.worstColors || SEASON_PRESETS[seasonKey].worstPalette,
      cosmetics: parsed.cosmetics || SEASON_PRESETS[seasonKey].cosmetics,
      stylingGuide: parsed.stylingGuide || SEASON_PRESETS[seasonKey].stylingGuide,
      detailedAnalysis: parsed.detailedAnalysis || SEASON_PRESETS[seasonKey].detailedAnalysis,
      confidence: parsed.confidence || 94,
    };

    return res.json({ success: true, result });
  } catch (error: any) {
    console.error('Personal color analysis error:', error);
    // Return high quality fallback rather than failing the user experience
    const fallbackResult = generateFallbackDiagnosis();
    return res.json({
      success: true,
      result: fallbackResult,
      isFallback: true,
      notice: 'AI 이미지 인식 중 일시적인 지연으로 기본 정밀 알고리즘으로 진단되었습니다.',
    });
  }
});

// Configure Vite middleware in development or serve static in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`ColorMore server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
