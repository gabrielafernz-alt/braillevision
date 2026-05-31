import React from 'react';

export default function TechHero() {
  return (
    <section className="gradient-hero py-16" aria-labelledby="tech-hero-heading">
      <div className="section-container text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-6">
          Technology Deep Dive
        </span>
        <h1 id="tech-hero-heading" className="text-hero-xl text-white mb-4">
          The Architecture Behind BrailleVision AI
        </h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          A modular computer vision pipeline combining OpenCV image preprocessing, deep learning cell detection, rule-based Braille decoding, and Web Speech API output.
        </p>
      </div>
    </section>
  );
}