import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, RefreshCw, Sparkles, CheckCircle2, AlertCircle, Sun, HelpCircle, Image as ImageIcon } from 'lucide-react';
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
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [makeupStatus, setMakeupStatus] = useState<string>('생얼 (No Makeup)');
  const [lighting, setLighting] = useState<string>('자연광 (Natural Light)');
  const [analysisStep, setAnalysisStep] = useState<number>(0);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Analysis step animation messages
  const stepMessages = [
    '얼굴 랜드마크 및 피부 영역을 감지하고 있습니다...',
    '피부 톤, 쿨/웜 언더톤 및 명도/채도를 정밀 분석 중입니다...',
    '눈동자 홍채 색상과 자연 모발의 톤을 추출하고 있습니다...',
    '4계절 12타입 퍼스널 컬러 판별 및 베스트 컬러를 매칭 중입니다...',
    '피부 톤에 딱 맞는 올리브영 & 백화점 인생 화장품을 선별하고 있습니다...',
  ];

  // Stop camera when unmounting or switching modes
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (mediaStreamRef.current) {
        stopCamera();
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
        audio: false,
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraError('카메라 접근 권한이 없거나 지원되지 않습니다. 사진 업로드 방식을 이용해주세요.');
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setCameraActive(false);
  };

  const handleCaptureFromCamera = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Mirror the capture horizontally to match what user sees
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setSelectedImage(dataUrl);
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
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: SamplePhoto) => {
    setSelectedImage(sample.imageUrl);
  };

  const runAnalysis = async () => {
    if (!selectedImage) return;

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
          image: selectedImage,
          options: {
            makeupStatus,
            lighting,
          },
        }),
      });

      const data = await response.json();
      clearInterval(stepInterval);

      if (data.success && data.result) {
        onDiagnosisComplete(data.result, selectedImage);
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
            startCamera();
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
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden p-6 sm:p-8">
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
              정확한 진단을 위해 피부 픽셀과 혈색을 다각도로 계산하고 있습니다 (약 4~7초 소요)
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Image / Camera Capture View */}
            <div className="md:col-span-7 flex flex-col items-center justify-center">
              {mode === 'camera' && cameraActive ? (
                <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden bg-black shadow-inner">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover transform -scale-x-100"
                  />
                  {/* Face Oval Guide */}
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="w-48 h-64 border-2 border-dashed border-white/80 rounded-[50%] shadow-lg"></div>
                  </div>
                  <div className="absolute top-3 left-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] py-1 px-3 rounded-lg text-center">
                    얼굴을 점선 타원형에 맞추고 정면을 바라봐주세요
                  </div>
                  <div className="absolute bottom-4 inset-x-0 flex justify-center">
                    <button
                      onClick={handleCaptureFromCamera}
                      className="w-16 h-16 rounded-full bg-white border-4 border-rose-500 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                    >
                      <div className="w-10 h-10 rounded-full bg-rose-500"></div>
                    </button>
                  </div>
                </div>
              ) : selectedImage ? (
                <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 group">
                  <img
                    src={selectedImage}
                    alt="진단 대상 사진"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        setSelectedImage(null);
                        if (mode === 'camera') startCamera();
                      }}
                      className="px-3 py-1.5 bg-white/90 hover:bg-white text-stone-900 text-xs font-semibold rounded-lg shadow"
                    >
                      다시 선택하기
                    </button>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-stone-800 text-xs px-2.5 py-1 rounded-md font-medium shadow-sm flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    사진 준비 완료
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full max-w-sm aspect-[3/4] rounded-2xl border-2 border-dashed border-stone-300 hover:border-rose-400 bg-stone-50/70 hover:bg-rose-50/20 transition-all cursor-pointer flex flex-col items-center justify-center p-6 text-center group"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <div className="w-16 h-16 rounded-2xl bg-white border border-stone-200 group-hover:border-rose-300 flex items-center justify-center shadow-sm mb-4 group-hover:scale-105 transition-transform">
                    <Upload className="w-7 h-7 text-rose-500" />
                  </div>
                  <h4 className="text-base font-bold text-stone-900 mb-1">
                    사진을 클릭하여 업로드하세요
                  </h4>
                  <p className="text-xs text-stone-500 max-w-[220px]">
                    자연광에서 찍은 정면 얼굴 사진일수록 가장 정확한 결과를 얻을 수 있습니다.
                  </p>
                  <span className="mt-4 px-3 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-medium group-hover:bg-rose-600 transition-colors">
                    내 앨범에서 선택
                  </span>
                </div>
              )}

              {cameraError && (
                <p className="mt-3 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {cameraError}
                </p>
              )}
            </div>

            {/* Right: Quick Options, Sample Models & Action Button */}
            <div className="md:col-span-5 flex flex-col justify-between h-full space-y-6">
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
                      그림자가 지지 않는 자연광 창가에서 이마와 턱선이 드러난 정면 사진을 찍으면 본연의 언더톤을 가장 잘 감지합니다.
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
                  <span>AI 퍼스널 컬러 진단 시작하기</span>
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
