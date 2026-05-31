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

export default function BrailleScannerClient() {
  const [activeInput, setActiveInput] = useState<'camera' | 'upload'>('upload');
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [guidanceMessage, setGuidanceMessage] = useState('Position Braille document in frame');
  const abortControllerRef = useRef<AbortController | null>(null);

  const runBrailleInterpretation = useCallback(async (imageSrc: string) => {
    setScanStatus('processing');
    setGuidanceMessage('Analyzing image with AI...');

    const startTime = Date.now();

    // Cancel any previous in-flight request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    try {
      setScanStatus('detected');
      setGuidanceMessage('Braille cells detected! Translating...');

      const response = await fetch('/api/braille/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageDataUrl: imageSrc }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`Interpretation failed: ${response.statusText}`);
      }

      setScanStatus('translating');
      setGuidanceMessage('Finalising translation...');

      const data = await response.json();
      const processingMs = Date.now() - startTime;

      if (data.error) {
        throw new Error(data.error);
      }

      const translatedText: string = data.translatedText ?? '';
      const cellsDetected: number = data.cellsDetected ?? 0;
      const confidence: number = data.confidence ?? 0;

      // Build lightweight bounding boxes for visual overlay based on detected cell count
      const boundingBoxes = Array.from({ length: Math.min(cellsDetected, 20) }, (_, i) => ({
        x: 12 + (i % 10) * 20,
        y: 8 + Math.floor(i / 10) * 28,
        w: 14,
        h: 18,
        char: translatedText[i] ?? '·',
        conf: confidence,
      }));

      const result: DetectionResult = {
        cellsDetected,
        confidence,
        processingMs,
        boundingBoxes,
        translatedText,
      };

      setScanStatus('complete');
      setDetectionResult(result);
      setExtractedText(translatedText);
      setGuidanceMessage('Scan complete — text ready');

      if (translatedText && cellsDetected > 0) {
        toast.success(`Scan complete — ${cellsDetected} cells detected at ${confidence.toFixed(1)}% confidence`);
      } else if (!translatedText || translatedText.toLowerCase().includes('no braille')) {
        toast.warning('No Braille detected in this image. Try a clearer photo.');
        setGuidanceMessage('No Braille detected — try a clearer image');
      } else {
        toast.success('Scan complete');
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return;
      console.error('Braille interpretation error:', err);
      setScanStatus('error');
      setGuidanceMessage('Interpretation failed — please try again');
      toast.error('Could not interpret the Braille image. Please try again.');
    }
  }, []);

  const handleImageUpload = useCallback((src: string) => {
    setPreviewSrc(src);
    setDetectionResult(null);
    setExtractedText('');
    runBrailleInterpretation(src);
  }, [runBrailleInterpretation]);

  const handleCapture = useCallback((src: string) => {
    setPreviewSrc(src);
    setDetectionResult(null);
    setExtractedText('');
    runBrailleInterpretation(src);
  }, [runBrailleInterpretation]);

  const handleReset = useCallback(() => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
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