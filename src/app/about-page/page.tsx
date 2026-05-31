import React from 'react';
import AppLayout from '@/components/AppLayout';
import BrailleExplainer from './components/BrailleExplainer';
import AccessibilityMission from './components/AccessibilityMission';
import CVPipeline from './components/CVPipeline';
import Roadmap from './components/Roadmap';
import Partners from './components/Partners';

export default function AboutPage() {
  return (
    <AppLayout>
      {/* Hero */}
      <section className="gradient-hero py-16" aria-labelledby="about-hero-heading">
        <div className="section-container text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-6">
            About BrailleVision AI
          </span>
          <h1 id="about-hero-heading" className="text-hero-xl text-white mb-4">
            Why Accessibility Matters
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            285 million people worldwide are visually impaired. BrailleVision AI exists to remove one more barrier — making written Braille instantly accessible to everyone.
          </p>
        </div>
      </section>

      <BrailleExplainer />
      <AccessibilityMission />
      <CVPipeline />
      <Roadmap />
      <Partners />
    </AppLayout>
  );
}