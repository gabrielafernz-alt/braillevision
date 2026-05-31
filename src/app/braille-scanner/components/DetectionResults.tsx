'use client';
import React from 'react';
import { Grid3X3, Loader2 } from 'lucide-react';
import { ScanStatus, DetectionResult } from './BrailleScannerClient';

interface DetectionResultsProps {
  detectionResult: DetectionResult | null;
  scanStatus: ScanStatus;
}

export default function DetectionResults({ detectionResult, scanStatus }: DetectionResultsProps) {
  const isProcessing = ['processing', 'detected', 'translating'].includes(scanStatus);

  return (
    <div className="app-card">
      <h2 className="text-base font-700 text-foreground flex items-center gap-2 mb-4">
        <Grid3X3 size={18} className="text-primary" aria-hidden="true" />
        Detection Results
      </h2>

      {isProcessing && (
        <div className="flex flex-col items-center justify-center py-8 gap-3" role="status" aria-live="polite">
          <Loader2 size={28} className="animate-spin text-primary" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">Analyzing Braille patterns...</p>
        </div>
      )}

      {!isProcessing && !detectionResult && (
        <div className="flex flex-col items-center justify-center py-8 gap-2 text-center">
          <Grid3X3 size={32} className="text-muted-foreground/40" aria-hidden="true" />
          <p className="text-sm font-semibold text-muted-foreground">No scan results yet</p>
          <p className="text-xs text-muted-foreground">Upload an image or capture a camera frame to begin</p>
        </div>
      )}

      {detectionResult && scanStatus === 'complete' && (
        <div className="flex flex-col gap-3">
          {/* Confidence bar */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-muted-foreground">Recognition Confidence</span>
              <span className="font-mono-data font-bold text-accent">{detectionResult.confidence}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden" role="progressbar" aria-valuenow={detectionResult.confidence} aria-valuemin={0} aria-valuemax={100} aria-label={`Confidence ${detectionResult.confidence}%`}>
              <div
                className="h-full bg-accent rounded-full transition-all duration-700"
                style={{ width: `${detectionResult.confidence}%` }}
              />
            </div>
          </div>

          {/* Cell table */}
          <div className="mt-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Detected Cells</p>
            <div className="max-h-48 overflow-y-auto rounded-lg border border-border">
              <table className="w-full text-xs" aria-label="Detected Braille cells">
                <thead className="bg-muted sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Char</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground">Position</th>
                    <th className="px-3 py-2 text-right font-semibold text-muted-foreground">Conf.</th>
                  </tr>
                </thead>
                <tbody>
                  {detectionResult.boundingBoxes.map((box, idx) => (
                    <tr key={`cell-row-${box.char}-${idx}`} className="border-t border-border hover:bg-muted/40 transition-colors">
                      <td className="px-3 py-2 font-mono-data font-bold text-primary">{box.char}</td>
                      <td className="px-3 py-2 font-mono-data text-muted-foreground">
                        {box.x},{box.y}
                      </td>
                      <td className="px-3 py-2 font-mono-data text-right">
                        <span className={box.conf >= 95 ? 'text-accent' : box.conf >= 85 ? 'text-warning' : 'text-danger'}>
                          {box.conf}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}