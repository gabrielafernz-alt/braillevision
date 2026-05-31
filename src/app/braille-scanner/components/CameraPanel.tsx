'use client';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Camera, CameraOff, Aperture, AlertCircle } from 'lucide-react';
import { ScanStatus } from './BrailleScannerClient';

interface CameraPanelProps {
  onCapture: (src: string) => void;
  scanStatus: ScanStatus;
  guidanceMessage: string;
  setGuidanceMessage: (msg: string) => void;
}

export default function CameraPanel({ onCapture, scanStatus, guidanceMessage, setGuidanceMessage }: CameraPanelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const isProcessing = ['processing', 'detected', 'translating'].includes(scanStatus);

  const startCamera = useCallback(async () => {
    setCameraError(null);
    try {
      // Backend integration point: request getUserMedia with environment-facing camera
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
      setGuidanceMessage('Camera active — position Braille document in frame');
    } catch {
      setCameraError('Camera access denied. Please allow camera permission in your browser settings.');
    }
  }, [setGuidanceMessage]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraActive(false);
    setGuidanceMessage('Camera stopped');
  }, [setGuidanceMessage]);

  const captureFrame = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    onCapture(dataUrl);
  }, [onCapture]);

  useEffect(() => {
    return () => { stopCamera(); };
  }, [stopCamera]);

  return (
    <div className="app-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-700 text-foreground flex items-center gap-2">
          <Camera size={18} className="text-primary" aria-hidden="true" />
          Live Camera
        </h2>
        {cameraActive && (
          <span className="status-badge-success">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            Live
          </span>
        )}
      </div>

      {cameraError ? (
        <div className="flex items-start gap-3 p-4 bg-danger-bg border border-danger/20 rounded-xl text-sm text-danger" role="alert">
          <AlertCircle size={18} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold mb-0.5">Camera unavailable</p>
            <p>{cameraError}</p>
          </div>
        </div>
      ) : (
        <div className="relative bg-zinc-900 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            muted
            playsInline
            aria-label="Camera feed"
          />
          {!cameraActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/60">
              <CameraOff size={40} aria-hidden="true" />
              <p className="text-sm font-medium">Camera not started</p>
            </div>
          )}
          {cameraActive && (
            <div className="guidance-overlay" aria-hidden="true">
              <div className="corner-tl" />
              <div className="corner-tr" />
              <div className="corner-bl" />
              <div className="corner-br" />
              {isProcessing && <div className="scan-line" />}
            </div>
          )}
          <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
        </div>
      )}

      <div className="flex gap-3 mt-4 flex-wrap">
        {!cameraActive ? (
          <button onClick={startCamera} className="btn-primary flex-1" aria-label="Start camera">
            <Camera size={16} aria-hidden="true" />
            Start Camera
          </button>
        ) : (
          <>
            <button onClick={captureFrame} disabled={isProcessing} className="btn-accent flex-1 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Capture frame for Braille detection">
              <Aperture size={16} aria-hidden="true" />
              {isProcessing ? 'Processing...' : 'Capture Frame'}
            </button>
            <button onClick={stopCamera} className="btn-outline" aria-label="Stop camera">
              <CameraOff size={16} aria-hidden="true" />
              Stop
            </button>
          </>
        )}
      </div>
    </div>
  );
}