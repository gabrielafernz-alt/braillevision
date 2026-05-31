import React from 'react';
import Link from 'next/link';
import { ScanLine, Volume2, ArrowRight, CheckCircle } from 'lucide-react';

const braillePattern = [
  [true, false],
  [true, true],
  [true, false],
  [false, true],
  [true, true],
  [true, false],
];

export default function HeroSection() {
  return (
    <section
      className="gradient-hero relative overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 blob-accent opacity-30 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-80 h-80 blob-primary opacity-20 pointer-events-none" aria-hidden="true" />
      {/* Braille dot pattern background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true">
        <div className="scanner-grid w-full h-full" />
      </div>
      <div className="section-container py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              AI-Powered Braille Recognition
            </div>

            <h1
              id="hero-heading"
              className="text-hero-xl text-white mb-6"
            >
              Making Braille{' '}
              <span className="text-accent">Accessible</span>{' '}
              for Everyone
            </h1>

            <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-xl">
              BrailleVision AI uses computer vision to instantly convert physical embossed Braille into English text and natural speech — empowering visually impaired individuals, caregivers, and educators worldwide.
            </p>

            <ul className="flex flex-col gap-3 mb-10" aria-label="Key features">
              {[
                'Real-time Braille cell detection via webcam',
                'Instant translation to English text',
                'Natural text-to-speech playback',
              ]?.map(feature => (
                <li key={`hero-feature-${feature}`} className="flex items-start gap-2.5 text-white/80 text-sm">
                  <CheckCircle size={18} className="text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Link href="/braille-scanner" className="btn-accent text-base px-6 py-3.5">
                <ScanLine size={18} aria-hidden="true" />
                Start Scanning
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/about-page" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-all duration-150">
                <Volume2 size={18} aria-hidden="true" />
                Learn More
              </Link>
            </div>
          </div>

          {/* Right: Visual Demo */}
          <div className="relative flex items-center justify-center animate-slide-in-right" aria-label="Braille scanning demo visualization">
            {/* Mock scanner UI */}
            <div className="relative w-full max-w-md">
              {/* Camera frame */}
              <div className="bg-foreground/90 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
                {/* Camera header */}
                <div className="flex items-center justify-between px-4 py-3 bg-foreground/60 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-danger" aria-hidden="true" />
                    <span className="w-3 h-3 rounded-full bg-warning" aria-hidden="true" />
                    <span className="w-3 h-3 rounded-full bg-accent" aria-hidden="true" />
                  </div>
                  <span className="text-white/60 text-xs font-mono-data">LIVE FEED — 1080p</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                    <span className="text-accent text-xs font-semibold">REC</span>
                  </div>
                </div>

                {/* Camera view area */}
                <div className="relative bg-zinc-900 h-52 flex items-center justify-center overflow-hidden">
                  {/* Scan line animation */}
                  <div className="scan-line" aria-hidden="true" />

                  {/* Corner guides */}
                  <div className="guidance-overlay" aria-hidden="true">
                    <div className="corner-tl" />
                    <div className="corner-tr" />
                    <div className="corner-bl" />
                    <div className="corner-br" />
                  </div>

                  {/* Mock Braille dots */}
                  <div className="relative z-10" aria-label="Detected Braille cells">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-2 p-4 bg-white/5 rounded-lg border border-white/10">
                      {braillePattern?.map((row, ri) => (
                        <React.Fragment key={`braille-row-${ri}`}>
                          {row?.map((filled, ci) => (
                            <div
                              key={`braille-dot-${ri}-${ci}`}
                              className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                                filled
                                  ? 'bg-accent border-accent shadow-accent'
                                  : 'bg-transparent border-white/30'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Detection badge */}
                  <div className="absolute bottom-3 right-3 status-badge-success" aria-live="polite">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                    Braille Detected
                  </div>
                </div>

                {/* Result panel */}
                <div className="px-4 py-3 bg-foreground/40 border-t border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/50 text-xs font-medium uppercase tracking-wider">Translated Text</span>
                    <span className="font-mono-data text-accent text-xs">96.2% confidence</span>
                  </div>
                  <p className="text-white font-semibold text-sm">"Hello, my name is Sarah."</p>
                </div>
              </div>

              {/* Floating status card */}
              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl px-4 py-3 shadow-card-lg border border-border flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
                  <Volume2 size={16} className="text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">Speaking now...</p>
                  <p className="text-xs text-muted-foreground">Natural voice · 1.0x speed</p>
                </div>
              </div>

              {/* Floating confidence card */}
              <div className="absolute -top-4 -right-4 bg-card rounded-xl px-4 py-3 shadow-card-lg border border-border">
                <p className="text-xs text-muted-foreground mb-1">Cells Detected</p>
                <p className="font-mono-data text-2xl font-bold text-primary">24</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 40 C360 0 1080 0 1440 40 L1440 40 L0 40 Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}