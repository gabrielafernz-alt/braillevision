'use client';
import React from 'react';
import { X, Loader2 } from 'lucide-react';
import { ScanStatus, DetectionResult } from './BrailleScannerClient';
import AppImage from '@/components/ui/AppImage';

interface PreviewPanelProps {
  src: string;
  scanStatus: ScanStatus;
  detectionResult: DetectionResult | null;
  onReset: () => void;
}

const statusLabels: Record<ScanStatus, { label: string; badge: string }> = {
  idle: { label: 'Idle', badge: 'status-badge-neutral' },
  capturing: { label: 'Capturing...', badge: 'status-badge-info' },
  processing: { label: 'Processing image...', badge: 'status-badge-info' },
  detected: { label: 'Braille cells detected!', badge: 'status-badge-success' },
  translating: { label: 'Translating...', badge: 'status-badge-warning' },
  complete: { label: 'Scan complete', badge: 'status-badge-success' },
  error: { label: 'Detection failed', badge: 'status-badge-danger' },
};

export default function PreviewPanel({ src, scanStatus, detectionResult, onReset }: PreviewPanelProps) {
  const isProcessing = ['processing', 'detected', 'translating'].includes(scanStatus);
  const statusInfo = statusLabels[scanStatus];

  return (
    <div className="app-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-700 text-foreground">Preview</h2>
        <div className="flex items-center gap-2">
          <span className={statusInfo.badge} role="status" aria-live="polite">
            {isProcessing && <Loader2 size={11} className="animate-spin" aria-hidden="true" />}
            {statusInfo.label}
          </span>
          <button
            onClick={onReset}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-danger hover:bg-danger-bg transition-colors"
            aria-label="Clear preview and reset scanner"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden bg-muted">
        <AppImage
          src={src}
          alt="Uploaded Braille document for scanning"
          width={800}
          height={400}
          className="w-full object-contain max-h-64"
        />

        {/* Bounding box overlay for detected cells */}
        {scanStatus === 'complete' && detectionResult && (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 220 70"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {detectionResult.boundingBoxes.map((box, idx) => (
              <g key={`bbox-${box.char}-${idx}`}>
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  fill="rgba(22,163,74,0.15)"
                  stroke="#16A34A"
                  strokeWidth="0.8"
                  rx="1"
                />
                <text
                  x={box.x + box.w / 2}
                  y={box.y - 1.5}
                  textAnchor="middle"
                  fontSize="4"
                  fill="#16A34A"
                  fontFamily="monospace"
                >
                  {box.char}
                </text>
              </g>
            ))}
          </svg>
        )}

        {isProcessing && (
          <div className="absolute inset-0 bg-foreground/20 flex items-center justify-center" aria-live="polite" aria-label="Processing in progress">
            <div className="bg-card rounded-xl px-5 py-3 flex items-center gap-3 shadow-card-lg">
              <Loader2 size={18} className="animate-spin text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-foreground">{statusInfo.label}</span>
            </div>
          </div>
        )}
      </div>

      {detectionResult && scanStatus === 'complete' && (
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-secondary rounded-xl">
            <p className="font-mono-data text-lg font-bold text-primary">{detectionResult.cellsDetected}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Cells Found</p>
          </div>
          <div className="text-center p-3 bg-success-bg rounded-xl">
            <p className="font-mono-data text-lg font-bold text-accent">{detectionResult.confidence}%</p>
            <p className="text-xs text-muted-foreground mt-0.5">Confidence</p>
          </div>
          <div className="text-center p-3 bg-info-bg rounded-xl">
            <p className="font-mono-data text-lg font-bold text-info">{detectionResult.processingMs}ms</p>
            <p className="text-xs text-muted-foreground mt-0.5">Process Time</p>
          </div>
        </div>
      )}
    </div>
  );
}