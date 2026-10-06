import React, { useState, useRef, useEffect } from 'react';
import {
  Camera,
  Upload,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Sun,
  Image as ImageIcon,
  ZoomIn,
  ZoomOut,
  Move,
  RotateCcw,
  Eye,
  Smartphone,
  Video,
} from 'lucide-react';
import { SAMPLE_PHOTOS, SamplePhoto } from '../data/samplePhotos';
import { PersonalColorResult } from '../types/personalColor';

interface DiagnosisCameraUploadProps {
  onDiagnosisComplete: (result: PersonalColorResult, imageUrl: string) => void;
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
}

export const DiagnosisCameraUpload: React.FC<DiagnosisCameraUploadProps> = ({
  onDiagnosisComplete,
  isLoading,
  setIsLoading,
}) => {
  const [mode, setMode] = useState<'upload' | 'camera' | 'sample'>('upload');
  const [cameraSubMode, setCameraSubMode] = useState<'native' | 'webcam'>('native');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [makeupStatus, setMakeupStatus] = useState<string>('생얼 (No Makeup)');
  const [lighting, setLighting] = useState<string>('자연광 (Natural Light)');
  const [analysisStep, setAnalysisStep] = useState<number>(0);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraLoading, setCameraLoading] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Pan & Zoom Adjuster State for centering the photo
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [showFaceGuide, setShowFaceGuide] = useState<boolean>(true);

  // Drag tracking refs
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const initialPanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchDistanceRef = useRef<number | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageElementRef = useRef<HTMLImageElement | null>(null);

  const stepMessages = [
    '얼굴 랜드마크 및 피부 영역을 감지하고 있습니다...',
    '피부 톤, 쿨/웜 언더톤 및 명도/채도를 정밀 분석 중입니다...',
    '눈동자 홍채 색상과 자연 모발의 톤을 추출하고 있습니다...',
    '4계절 12타입 퍼스널 컬러 판별 및 베스트 컬러를 매칭 중입니다...',
    '피부 톤에 딱 맞는 올리브영 & 백화점 인생 화장품을 선별하고 있습니다...',
  ];

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const resetPanAndZoom = () => {
    setPan({ x: 0, y: 0 });
    setZoom(1);
  };

  const startWebcam = async () => {
    setCameraError(null);
    setCameraLoading(true);
    try {
      if (mediaStreamRef.current) {
        stopCamera();
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('이 브라우저는 실시간 웹캠을 지원하지 않습니다. 기본 카메라 촬영을 이용해주세요.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      mediaStreamRef.current = stream;

      if (videoRef.current) {
        const video = videoRef.current;
        video.srcObject = stream;
        video.setAttribute('playsinline', 'true');
        video.setAttribute('muted', 'true');

        video.onloadedmetadata = async () => {
          try {
            await video.play();
            setCameraActive(true);
            setCameraLoading(false);
          } catch (playErr) {
            console.error('Video play error:', playErr);
            setCameraLoading(false);
          }
        };
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraLoading(false);
      setCameraActive(false);
      setCameraError(
        '보안 환경(iFrame 또는 권한 제한)으로 인해 실시간 웹캠이 차단되었습니다. 아래 [스마트폰 카메라로 바로 촬영] 버튼을 이용하시면 100% 정상 작동합니다!'
      );
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setCameraActive(false);
    setCameraLoading(false);
  };

  const handleCaptureFromCamera = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;

    if (!video.videoWidth || !video.videoHeight) {
      alert('카메라 화면이 아직 로딩 중입니다. 잠시 후 다시 눌러주세요.');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Mirror image horizontally to match what user sees
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      setSelectedImage(dataUrl);
      resetPanAndZoom();
      stopCamera();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('이미지 파일(JPG, PNG, WEBP)만 업로드 가능합니다.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setSelectedImage(result);
      resetPanAndZoom();
      stopCamera();
    };
    reader.readAsDataURL(file);
    // Reset input value so same photo can be re-selected if desired
    e.target.value = '';
  };

  const handleSelectSample = (sample: SamplePhoto) => {
    setSelectedImage(sample.imageUrl);
    resetPanAndZoom();
    stopCamera();
  };

  // --- Mouse Drag Event Handlers ---
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!selectedImage) return;
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    initialPanRef.current = { ...pan };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: initialPanRef.current.x + dx,
      y: initialPanRef.current.y + dy,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // --- Touch Drag & Pinch-to-Zoom Event Handlers ---
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!selectedImage) return;
    if (e.touches.length === 1) {
      setIsDragging(true);
      dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      initialPanRef.current = { ...pan };
      touchDistanceRef.current = null;
    } else if (e.touches.length === 2) {
      setIsDragging(false);
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchDistanceRef.current = dist;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!selectedImage) return;

    if (e.touches.length === 1 && isDragging) {
      const dx = e.touches[0].clientX - dragStartRef.current.x;
      const dy = e.touches[0].clientY - dragStartRef.current.y;
      setPan({
        x: initialPanRef.current.x + dx,
        y: initialPanRef.current.y + dy,
      });
    } else if (e.touches.length === 2 && touchDistanceRef.current !== null) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const delta = (dist - touchDistanceRef.current) * 0.005;
      setZoom((prev) => Math.min(3, Math.max(0.8, prev + delta)));
      touchDistanceRef.current = dist;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchDistanceRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (!selectedImage) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom((prev) => Math.min(3, Math.max(0.8, prev + delta)));
  };

  // Export cropped & centered canvas image based on current pan & zoom
  const generateAdjustedImage = (): string => {
    if (!selectedImage || !containerRef.current || !imageElementRef.current) {
      return selectedImage || '';
    }

    try {
      const container = containerRef.current;
      const img = imageElementRef.current;
      const rect = container.getBoundingClientRect();

      const outputWidth = 720;
      const outputHeight = 960; // 3:4 aspect ratio
      const canvas = document.createElement('canvas');
      canvas.width = outputWidth;
      canvas.height = outputHeight;
      const ctx = canvas.getContext('2d');

      if (!ctx) return selectedImage;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, outputWidth, outputHeight);

      const scaleRatio = outputWidth / rect.width;

      ctx.save();
      // Center origin + user pan offset
      ctx.translate(
        outputWidth / 2 + pan.x * scaleRatio,
        outputHeight / 2 + pan.y * scaleRatio
      );
      ctx.scale(zoom, zoom);

      // Determine initial object-cover fit
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const containerAspect = rect.width / rect.height;
      let baseW = rect.width;
      let baseH = rect.height;

      if (imgAspect > containerAspect) {
        baseH = rect.height;
        baseW = baseH * imgAspect;
      } else {
        baseW = rect.width;
        baseH = baseW / imgAspect;
      }

      ctx.drawImage(
        img,
        (-baseW / 2) * scaleRatio,
        (-baseH / 2) * scaleRatio,
        baseW * scaleRatio,
        baseH * scaleRatio
      );
      ctx.restore();

      return canvas.toDataURL('image/jpeg', 0.92);
    } catch (e) {
      console.error('Failed to crop adjusted canvas image', e);
      return selectedImage;
    }
  };

  const runAnalysis = async () => {
    if (!selectedImage) return;

    // Use adjusted/centered crop of the user's photo
    const imageToSend = generateAdjustedImage();

    setIsLoading(true);
    setAnalysisStep(0);

    const stepInterval = setInterval(() => {
      setAnalysisStep((prev) => {
        if (prev < stepMessages.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1200);

    try {
      const response = await fetch('/api/analyze-personal-color', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imageToSend,
          options: {
            makeupStatus,
            lighting,
          },
        }),
      });

      const data = await response.json();
      clearInterval(stepInterval);

      if (data.success && data.result) {
        onDiagnosisComplete(data.result, imageToSend);
      } else {
        throw new Error(data.error || '진단 분석에 실패했습니다.');
      }
    } catch (err: any) {
      clearInterval(stepInterval);
      console.error('Diagnosis failed:', err);
      alert('진단 중 일시적인 오류가 발생했습니다. 다시 시도해주세요.');
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Hidden native camera & file inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={nativeCameraInputRef}
        onChange={handleFileChange}
        accept="image/*"
        capture="user"
        className="hidden"
      />

      {/* Title & Introduction */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>K-Beauty 4계절 12타입 AI 정밀 분석</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
          내 얼굴에 가장 어울리는 <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500">인생 컬러</span>를 찾아보세요
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-stone-600 max-w-xl mx-auto">
          사진 한 장으로 피부 언더톤, 명도, 채도, 눈동자와 모발 색상을 분석하고
          인생 화장품과 베스트 스타일링을 추천해 드립니다.
        </p>
      </div>

      {/* Mode Selection Tabs */}
      <div className="flex items-center justify-center p-1 bg-stone-200/70 rounded-xl max-w-md mx-auto mb-6">
        <button
          onClick={() => {
            stopCamera();
            setMode('upload');
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
            mode === 'upload' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>사진 업로드</span>
        </button>

        <button
          onClick={() => {
            setMode('camera');
            setCameraError(null);
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
            mode === 'camera' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>카메라 촬영</span>
        </button>

        <button
          onClick={() => {
            stopCamera();
            setMode('sample');
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
            mode === 'sample' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>샘플 모델 체험</span>
        </button>
      </div>

      {/* Main Interactive Stage */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden p-5 sm:p-8">
        {/* Loading Overlay */}
        {isLoading ? (
          <div className="py-16 text-center">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-rose-100 animate-pulse"></div>
              <div className="absolute inset-0 rounded-full border-4 border-rose-500 border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-rose-500 animate-bounce" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-stone-900 mb-2">
              AI 컬러 컨설턴트가 분석 중입니다
            </h3>
            <p className="text-sm text-rose-600 font-medium h-6 transition-all duration-300">
              {stepMessages[analysisStep]}
            </p>

            <div className="w-full max-w-xs mx-auto bg-stone-100 rounded-full h-2 mt-6 overflow-hidden">
              <div
                className="bg-gradient-to-r from-rose-400 to-pink-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((analysisStep + 1) / stepMessages.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-stone-600 mt-4">
              정확한 진단을 위해 조정된 얼굴 영역을 다각도로 분석하고 있습니다 (약 4~7초 소요)
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Image Adjuster & Camera View */}
            <div className="md:col-span-7 flex flex-col items-center justify-center">
              {/* Camera Mode (When no photo chosen yet) */}
              {mode === 'camera' && !selectedImage ? (
                <div className="w-full max-w-sm flex flex-col items-center space-y-4">
                  {cameraSubMode === 'webcam' && cameraActive ? (
                    /* Live Webcam Stream View */
                    <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-black shadow-inner">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover transform -scale-x-100"
                      />
                      {/* Face Oval Guide */}
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                        <div className="w-52 h-72 border-2 border-dashed border-white/80 rounded-[50%] shadow-lg"></div>
                      </div>
                      <div className="absolute top-3 left-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] py-1 px-3 rounded-lg text-center">
                        얼굴을 타원형에 맞춘 후 하단 촬영 버튼을 눌러주세요
                      </div>
                      <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={() => {
                            stopCamera();
                            setCameraSubMode('native');
                          }}
                          className="px-3 py-1.5 bg-black/60 text-white text-xs rounded-lg"
                        >
                          닫기
                        </button>
                        <button
                          type="button"
                          onClick={handleCaptureFromCamera}
                          className="w-16 h-16 rounded-full bg-white border-4 border-rose-500 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                          title="촬영하기"
                        >
                          <div className="w-10 h-10 rounded-full bg-rose-500"></div>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Camera Launcher Card (100% Reliable Smartphone & Desktop Launcher) */
                    <div className="w-full aspect-[3/4] rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50/80 p-6 flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center shadow-sm">
                        <Camera className="w-8 h-8 text-rose-500" />
                      </div>

                      <div>
                        <h4 className="text-base font-extrabold text-stone-900 mb-1">
                          카메라로 얼굴 촬영하기
                        </h4>
                        <p className="text-xs text-stone-500 max-w-[240px] mx-auto leading-relaxed">
                          스마트폰 기본 카메라로 바로 촬영하거나 PC 웹캠을 연결하여 사진을 찍을 수 있습니다.
                        </p>
                      </div>

                      {/* Primary Button: 1-Click Native Phone Camera */}
                      <button
                        type="button"
                        onClick={() => nativeCameraInputRef.current?.click()}
                        className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-98 transition-all"
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>스마트폰 카메라로 바로 촬영하기</span>
                      </button>

                      {/* Secondary Button: Live Webcam (Desktop) */}
                      <button
                        type="button"
                        onClick={() => {
                          setCameraSubMode('webcam');
                          startWebcam();
                        }}
                        disabled={cameraLoading}
                        className="w-full py-2.5 px-4 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                      >
                        <Video className="w-4 h-4 text-stone-500" />
                        <span>{cameraLoading ? '웹캠 연결 중...' : '실시간 웹캠 화면 켜기'}</span>
                      </button>

                      {cameraError && (
                        <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[11px] text-left flex items-start gap-1.5 leading-snug">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                          <span>{cameraError}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : selectedImage ? (
                /* Selected / Taken Image Adjuster Frame */
                <div className="w-full max-w-sm flex flex-col items-center">
                  {/* Interactive Centering Canvas Frame */}
                  <div
                    ref={containerRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    onWheel={handleWheel}
                    className={`relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-stone-100 border-2 border-stone-300 shadow-md touch-none select-none ${
                      isDragging ? 'cursor-grabbing' : 'cursor-grab'
                    }`}
                  >
                    {/* The draggable, zoomable image */}
                    <img
                      ref={imageElementRef}
                      src={selectedImage}
                      alt="진단 대상 사진"
                      draggable={false}
                      className="w-full h-full object-cover pointer-events-none transition-transform duration-75 origin-center will-change-transform"
                      style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                      }}
                    />

                    {/* Face Centering Oval Guideline */}
                    {showFaceGuide && (
                      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                        <div className="w-48 h-64 sm:w-52 sm:h-72 border-2 border-dashed border-rose-500/80 rounded-[50%] shadow-[0_0_12px_rgba(244,63,94,0.3)] relative">
                          {/* Eye line subtle helper */}
                          <div className="absolute top-[38%] inset-x-4 border-t border-dashed border-rose-400/50"></div>
                          {/* Vertical center axis */}
                          <div className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 border-l border-dashed border-rose-400/40"></div>
                        </div>
                      </div>
                    )}

                    {/* Top Guide Pill Notification */}
                    <div className="absolute top-2.5 inset-x-3 flex items-center justify-between pointer-events-none">
                      <div className="bg-black/60 backdrop-blur-sm text-white text-[10px] sm:text-[11px] py-1 px-2.5 rounded-full flex items-center gap-1 shadow-sm">
                        <Move className="w-3 h-3 text-rose-300 animate-pulse" />
                        <span>손가락/마우스로 얼굴을 중앙에 맞춰주세요</span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowFaceGuide(!showFaceGuide);
                        }}
                        className="pointer-events-auto bg-black/60 hover:bg-black/80 text-white text-[10px] p-1.5 rounded-full shadow-sm"
                        title={showFaceGuide ? '가이드라인 숨기기' : '가이드라인 표시'}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Retake / Change photo button in bottom overlay */}
                    <div className="absolute bottom-2.5 right-2.5 pointer-events-auto">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedImage(null);
                          if (mode === 'camera') {
                            setCameraSubMode('native');
                          }
                        }}
                        className="px-2.5 py-1 bg-white/95 hover:bg-white text-stone-800 text-[11px] font-semibold rounded-lg shadow-sm border border-stone-200"
                      >
                        다시 찍기 / 변경
                      </button>
                    </div>
                  </div>

                  {/* Position & Zoom Controls Bar */}
                  <div className="w-full mt-3 p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                    <div className="flex items-center justify-between text-xs text-stone-600">
                      <span className="font-bold flex items-center gap-1 text-stone-800 text-[11px]">
                        <ZoomIn className="w-3.5 h-3.5 text-rose-500" />
                        <span>확대 / 축소</span>
                      </span>
                      <span className="text-[11px] font-mono text-stone-500">
                        {Math.round(zoom * 100)}%
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setZoom((prev) => Math.max(0.8, prev - 0.15))}
                        className="p-1 rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
                        title="축소"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="range"
                        min="0.8"
                        max="2.5"
                        step="0.05"
                        value={zoom}
                        onChange={(e) => setZoom(parseFloat(e.target.value))}
                        className="flex-1 accent-rose-500 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => setZoom((prev) => Math.min(2.5, prev + 0.15))}
                        className="p-1 rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
                        title="확대"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={resetPanAndZoom}
                        className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 shrink-0"
                        title="초기 위치로 되돌리기"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>중앙 초기화</span>
                      </button>
                    </div>

                    <p className="text-[10px] text-stone-600 text-center leading-tight">
                      💡 눈, 코, 입이 붉은 점선 타원 안에 오도록 사진을 드래그해 맞추면 최고 정확도로 진단됩니다.
                    </p>
                  </div>
                </div>
              ) : (
                /* Upload Mode (Empty State) */
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full max-w-sm aspect-[3/4] rounded-2xl border-2 border-dashed border-stone-300 hover:border-rose-400 bg-stone-50/70 hover:bg-rose-50/20 transition-all cursor-pointer flex flex-col items-center justify-center p-6 text-center group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white border border-stone-200 group-hover:border-rose-300 flex items-center justify-center shadow-sm mb-4 group-hover:scale-105 transition-transform">
                    <Upload className="w-7 h-7 text-rose-500" />
                  </div>
                  <h4 className="text-base font-bold text-stone-900 mb-1">
                    사진을 클릭하여 업로드하세요
                  </h4>
                  <p className="text-xs text-stone-500 max-w-[220px]">
                    자연광에서 찍은 정면 얼굴 사진일수록 가장 정확한 결과를 얻을 수 있습니다.
                  </p>
                  <span className="mt-4 px-3.5 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-medium group-hover:bg-rose-600 transition-colors">
                    내 앨범에서 선택
                  </span>
                </div>
              )}
            </div>

            {/* Right: Quick Options, Sample Models & Action Button */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-6">
              {/* Sample model selector if mode is sample */}
              {mode === 'sample' && (
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-2">
                    빠른 체험을 위한 샘플 모델 선택
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {SAMPLE_PHOTOS.map((sample) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => handleSelectSample(sample)}
                        className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${
                          selectedImage === sample.imageUrl
                            ? 'border-rose-500 bg-rose-50/50 ring-2 ring-rose-200'
                            : 'border-stone-200 hover:border-stone-300 bg-stone-50'
                        }`}
                      >
                        <img
                          src={sample.imageUrl}
                          alt={sample.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div className="overflow-hidden">
                          <p className="text-xs font-bold text-stone-900 truncate">
                            {sample.name}
                          </p>
                          <p className="text-[10px] text-rose-600 font-medium">
                            {sample.seasonHint}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Diagnosis Context Options */}
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1.5">
                    현재 메이크업 상태
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['생얼 (No Makeup)', '가벼운 톤업', '풀메이크업'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setMakeupStatus(status)}
                        className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                          makeupStatus === status
                            ? 'bg-rose-50 border-rose-300 text-rose-700 font-bold'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1.5">
                    촬영 조명 환경
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['자연광 (창가)', '실내 백색등', '노란 백열등'].map((light) => (
                      <button
                        key={light}
                        type="button"
                        onClick={() => setLighting(light)}
                        className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition-all ${
                          lighting === light
                            ? 'bg-rose-50 border-rose-300 text-rose-700 font-bold'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {light}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Consultant Tip Callout */}
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-amber-900 text-xs flex items-start gap-2.5">
                  <Sun className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-amber-950">정확도 98%를 위한 촬영 꿀팁</p>
                    <p className="mt-0.5 text-stone-700 leading-relaxed">
                      그림자가 지지 않는 자연광 창가에서 이마와 턱선이 드러난 정면 사진을 찍고, 가이드라인 타원형 안에 눈과 입을 맞춰주세요.
                    </p>
                  </div>
                </div>
              </div>

              {/* Start Diagnosis Button */}
              <div className="pt-2">
                <button
                  type="button"
                  disabled={!selectedImage || isLoading}
                  onClick={runAnalysis}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
                    !selectedImage || isLoading
                      ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white hover:opacity-95 hover:shadow-lg active:scale-[0.99]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>조정된 사진으로 AI 진단 시작하기</span>
                </button>
                <p className="text-center text-[11px] text-stone-600 mt-2">
                  진단 결과는 마이페이지에 자동으로 안전하게 기록됩니다.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
