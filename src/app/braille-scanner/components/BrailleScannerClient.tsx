'use client';
import React, { useState, useRef, useCallback } from 'react';
import CameraPanel from './CameraPanel';
import UploadPanel from './UploadPanel';
import PreviewPanel from './PreviewPanel';
import DetectionResults from './DetectionResults';
import TextConversionPanel from './TextConversionPanel';
import SpeechOutputPanel from './SpeechOutputPanel';
import GuidanceOverlay from './GuidanceOverlay';
import { toast } from 'sonner';

export type ScanStatus = 'idle' | 'capturing' | 'processing' | 'detected' | 'translating' | 'complete' | 'error';

export interface DetectionResult {
  cellsDetected: number;
  confidence: number;
  processingMs: number;
  boundingBoxes: Array<{ x: number; y: number; w: number; h: number; char: string; conf: number }>;
  translatedText: string;
}

const MOCK_DETECTION: DetectionResult = {
  cellsDetected: 18,
  confidence: 96.4,
  processingMs: 847,
  boundingBoxes: [
    { x: 12, y: 8, w: 14, h: 18, char: 'H', conf: 98.1 },
    { x: 30, y: 8, w: 14, h: 18, char: 'e', conf: 97.3 },
    { x: 48, y: 8, w: 14, h: 18, char: 'l', conf: 99.0 },
    { x: 66, y: 8, w: 14, h: 18, char: 'l', conf: 99.0 },
    { x: 84, y: 8, w: 14, h: 18, char: 'o', conf: 95.8 },
    { x: 108, y: 8, w: 14, h: 18, char: 'W', conf: 94.2 },
    { x: 126, y: 8, w: 14, h: 18, char: 'o', conf: 96.7 },
    { x: 144, y: 8, w: 14, h: 18, char: 'r', conf: 97.1 },
    { x: 162, y: 8, w: 14, h: 18, char: 'l', conf: 98.5 },
    { x: 180, y: 8, w: 14, h: 18, char: 'd', conf: 96.9 },
    { x: 12, y: 34, w: 14, h: 18, char: 'T', conf: 93.4 },
    { x: 30, y: 34, w: 14, h: 18, char: 'h', conf: 97.8 },
    { x: 48, y: 34, w: 14, h: 18, char: 'i', conf: 98.2 },
    { x: 66, y: 34, w: 14, h: 18, char: 's', conf: 95.6 },
    { x: 90, y: 34, w: 14, h: 18, char: 'i', conf: 96.1 },
    { x: 108, y: 34, w: 14, h: 18, char: 's', conf: 97.4 },
    { x: 132, y: 34, w: 14, h: 18, char: 'A', conf: 92.8 },
    { x: 150, y: 34, w: 14, h: 18, char: 'I', conf: 94.5 },
  ],
  translatedText: 'Hello World. This is AI-powered Braille recognition. The text has been successfully decoded from the embossed Braille pattern.',
};

export default function BrailleScannerClient() {
  const [activeInput, setActiveInput] = useState<'camera' | 'upload'>('upload');
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [guidanceMessage, setGuidanceMessage] = useState('Position Braille document in frame');
  const processingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runMockDetection = useCallback((imageSrc: string) => {
    setScanStatus('processing');
    setGuidanceMessage('Processing image...');

    // Backend integration point: POST /api/braille/detect with image blob
    processingTimerRef.current = setTimeout(() => {
      setScanStatus('detected');
      setGuidanceMessage('Braille cells detected! Translating...');
      setTimeout(() => {
        setScanStatus('translating');
        setTimeout(() => {
          setScanStatus('complete');
          setDetectionResult(MOCK_DETECTION);
          setExtractedText(MOCK_DETECTION.translatedText);
          setGuidanceMessage('Scan complete — text ready');
          toast.success(`Scan complete — ${MOCK_DETECTION.cellsDetected} cells detected at ${MOCK_DETECTION.confidence}% confidence`);
        }, 600);
      }, 500);
    }, 1200);
  }, []);

  const handleImageUpload = useCallback((src: string) => {
    setPreviewSrc(src);
    setDetectionResult(null);
    setExtractedText('');
    runMockDetection(src);
  }, [runMockDetection]);

  const handleCapture = useCallback((src: string) => {
    setPreviewSrc(src);
    setDetectionResult(null);
    setExtractedText('');
    runMockDetection(src);
  }, [runMockDetection]);

  const handleReset = useCallback(() => {
    if (processingTimerRef.current) clearTimeout(processingTimerRef.current);
    setScanStatus('idle');
    setPreviewSrc(null);
    setDetectionResult(null);
    setExtractedText('');
    setGuidanceMessage('Position Braille document in frame');
  }, []);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* Left Column: Input + Preview */}
      <div className="xl:col-span-2 flex flex-col gap-6">
        {/* Input Mode Tabs */}
        <div className="flex gap-1 p-1 bg-muted rounded-xl w-fit" role="tablist" aria-label="Input method">
          {(['upload', 'camera'] as const).map(mode => (
            <button
              key={`input-tab-${mode}`}
              role="tab"
              aria-selected={activeInput === mode}
              onClick={() => { setActiveInput(mode); handleReset(); }}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 capitalize ${
                activeInput === mode
                  ? 'bg-card text-primary shadow-sm border border-border'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {mode === 'upload' ? 'Upload Image' : 'Live Camera'}
            </button>
          ))}
        </div>

        {/* Input Panel */}
        <div role="tabpanel" aria-label={activeInput === 'upload' ? 'Image upload panel' : 'Camera panel'}>
          {activeInput === 'upload' ? (
            <UploadPanel onImageUpload={handleImageUpload} scanStatus={scanStatus} />
          ) : (
            <CameraPanel onCapture={handleCapture} scanStatus={scanStatus} guidanceMessage={guidanceMessage} setGuidanceMessage={setGuidanceMessage} />
          )}
        </div>

        {/* Preview + Detection */}
        {previewSrc && (
          <PreviewPanel
            src={previewSrc}
            scanStatus={scanStatus}
            detectionResult={detectionResult}
            onReset={handleReset}
          />
        )}

        {/* Guidance */}
        <GuidanceOverlay message={guidanceMessage} status={scanStatus} />
      </div>

      {/* Right Column: Results */}
      <div className="flex flex-col gap-6">
        <DetectionResults detectionResult={detectionResult} scanStatus={scanStatus} />
        <TextConversionPanel text={extractedText} onTextChange={setExtractedText} scanStatus={scanStatus} />
        <SpeechOutputPanel text={extractedText} />
      </div>
    </div>
  );
}