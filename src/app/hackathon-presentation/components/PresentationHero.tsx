import React from 'react';
import { Trophy, Calendar, Clock } from 'lucide-react';

export default function PresentationHero() {
  return (
    <section className="gradient-hero py-20 relative overflow-hidden" aria-labelledby="pres-hero-heading">
      <div className="absolute inset-0 blob-accent opacity-20 pointer-events-none" aria-hidden="true" />
      <div className="section-container text-center relative z-10">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-semibold mb-8">
          <Trophy size={16} className="text-accent" aria-hidden="true" />
          Hackathon Presentation Mode
        </div>
        <h1 id="pres-hero-heading" className="text-hero-xl text-white mb-6">
          BrailleVision AI
        </h1>
        <p className="text-xl text-white/80 font-medium mb-2">
          AI-Powered Braille-to-Speech for an Accessible World
        </p>
        <p className="text-white/60 text-base max-w-2xl mx-auto mb-10">
          A computer vision platform that converts physical embossed Braille into English text and natural speech — serving visually impaired individuals, caregivers, and educators globally.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <Calendar size={15} aria-hidden="true" />
            <span>Submitted: 31 May 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={15} aria-hidden="true" />
            <span>Build time: 48 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <Trophy size={15} aria-hidden="true" />
            <span>Track: Accessibility & Inclusion</span>
          </div>
        </div>
      </div>
    </section>
  );
}