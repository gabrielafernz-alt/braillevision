import React from 'react';
import Link from 'next/link';
import { ScanLine, ExternalLink, Play } from 'lucide-react';

export default function LiveDemoArea() {
  return (
    <section className="py-20" aria-labelledby="demo-heading">
      <div className="section-container">
        <div className="flex items-start gap-4 mb-10">
          <div className="w-10 h-10 rounded-xl bg-info-bg flex items-center justify-center flex-shrink-0">
            <Play size={20} className="text-info" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-info uppercase tracking-widest mb-1">Slide 03</p>
            <h2 id="demo-heading" className="text-section-title text-foreground">Live Demonstration</h2>
          </div>
        </div>

        <div className="gradient-hero rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 blob-accent opacity-20 pointer-events-none" aria-hidden="true" />
          <div className="relative z-10">
            <div className="w-20 h-20 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-6">
              <ScanLine size={36} className="text-white" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-4">Open the Live Scanner</h3>
            <p className="text-white/70 text-base mb-8 max-w-lg mx-auto">
              Upload any Braille image or use your webcam to demonstrate real-time detection, translation, and text-to-speech output live during the presentation.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/braille-scanner" className="btn-accent text-base px-8 py-4">
                <ScanLine size={18} aria-hidden="true" />
                Open Braille Scanner
                <ExternalLink size={15} aria-hidden="true" />
              </Link>
              <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-all duration-150">
                View Analytics Dashboard
              </Link>
            </div>
          </div>
        </div>

        {/* Demo checklist */}
        <div className="mt-8 app-card">
          <h3 className="text-sm font-700 text-foreground mb-4">Demo Script — Suggested Steps</h3>
          <ol className="flex flex-col gap-3 text-sm text-muted-foreground" aria-label="Demo steps">
            {[
              'Navigate to the Braille Scanner page',
              'Select "Upload Image" tab and drag in a sample Braille JPG',
              'Observe the detection processing overlay and guidance messages',
              'Review the detected cells table and bounding box overlay on the preview',
              'Read the extracted English text in the conversion panel',
              'Click "Speak" and demonstrate the TTS playback with speed control',
              'Toggle High Contrast mode from the Accessibility menu in the navbar',
              'Switch to "Live Camera" tab and demonstrate real-time camera guidance',
            ]?.map((step, idx) => (
              <li key={`demo-step-${idx + 1}`} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}