import React from 'react';
import AppLayout from '@/components/AppLayout';
import BrailleScannerClient from './components/BrailleScannerClient';

export default function BrailleScannerPage() {
  return (
    <AppLayout>
      <div className="section-container py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="status-badge-success">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              Scanner Ready
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight">Braille Scanner</h1>
          <p className="text-muted-foreground mt-1.5 text-base">
            Capture or upload a Braille image. The AI will detect cells, translate to English, and read the text aloud.
          </p>
        </div>
        <BrailleScannerClient />
      </div>
    </AppLayout>
  );
}