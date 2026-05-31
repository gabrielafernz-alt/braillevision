'use client';
import React from 'react';
import { MoveUp, MoveDown, MoveLeft, MoveRight, CheckCircle2, Loader2, AlertCircle, ScanLine } from 'lucide-react';
import { ScanStatus } from './BrailleScannerClient';
import Icon from '@/components/ui/AppIcon';


interface GuidanceOverlayProps {
  message: string;
  status: ScanStatus;
}

const guidanceIcons: Record<string, React.ElementType> = {
  'Move camera closer': MoveUp,
  'Move camera farther': MoveDown,
  'Tilt camera left': MoveLeft,
  'Tilt camera right': MoveRight,
  'Braille Detected': CheckCircle2,
  'Scan complete': CheckCircle2,
  'Processing': Loader2,
  default: ScanLine,
};

const statusColors: Record<ScanStatus, string> = {
  idle: 'bg-secondary border-border text-foreground',
  capturing: 'bg-info-bg border-info/20 text-info',
  processing: 'bg-info-bg border-info/20 text-info',
  detected: 'bg-success-bg border-success/20 text-accent',
  translating: 'bg-warning-bg border-warning/20 text-warning',
  complete: 'bg-success-bg border-success/20 text-accent',
  error: 'bg-danger-bg border-danger/20 text-danger',
};

const guidanceMessages = [
  { id: 'guide-closer', icon: MoveUp, label: 'Move Closer', color: 'text-info', bg: 'bg-info-bg' },
  { id: 'guide-farther', icon: MoveDown, label: 'Move Farther', color: 'text-warning', bg: 'bg-warning-bg' },
  { id: 'guide-left', icon: MoveLeft, label: 'Tilt Left', color: 'text-primary', bg: 'bg-secondary' },
  { id: 'guide-right', icon: MoveRight, label: 'Tilt Right', color: 'text-primary', bg: 'bg-secondary' },
  { id: 'guide-detected', icon: CheckCircle2, label: 'Braille Detected', color: 'text-accent', bg: 'bg-success-bg' },
  { id: 'guide-complete', icon: CheckCircle2, label: 'Scan Complete', color: 'text-accent', bg: 'bg-success-bg' },
];

export default function GuidanceOverlay({ message, status }: GuidanceOverlayProps) {
  const isProcessing = ['processing', 'detected', 'translating'].includes(status);
  const colorClass = statusColors[status];

  return (
    <div className="app-card">
      <h2 className="text-sm font-700 text-muted-foreground uppercase tracking-wider mb-3">Camera Guidance</h2>

      {/* Current status message */}
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border mb-4 ${colorClass}`} role="status" aria-live="assertive" aria-label={`Camera guidance: ${message}`}>
        {isProcessing ? (
          <Loader2 size={18} className="animate-spin flex-shrink-0" aria-hidden="true" />
        ) : status === 'complete' ? (
          <CheckCircle2 size={18} className="flex-shrink-0" aria-hidden="true" />
        ) : status === 'error' ? (
          <AlertCircle size={18} className="flex-shrink-0" aria-hidden="true" />
        ) : (
          <ScanLine size={18} className="flex-shrink-0" aria-hidden="true" />
        )}
        <span className="text-sm font-semibold">{message}</span>
      </div>

      {/* Guidance quick-reference */}
      <div className="grid grid-cols-3 gap-2">
        {guidanceMessages.map(g => {
          const Icon = g.icon;
          return (
            <div key={g.id} className={`flex flex-col items-center gap-1.5 p-2.5 rounded-lg ${g.bg}`} aria-label={g.label}>
              <Icon size={16} className={g.color} aria-hidden="true" />
              <span className="text-xs font-medium text-muted-foreground text-center leading-tight">{g.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}