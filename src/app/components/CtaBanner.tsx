import React from 'react';
import Link from 'next/link';
import { ScanLine, ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-20" aria-labelledby="cta-heading">
      <div className="section-container">
        <div className="gradient-hero rounded-3xl px-8 py-16 lg:px-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 blob-accent opacity-20 pointer-events-none" aria-hidden="true" />
          <div className="relative z-10">
            <h2 id="cta-heading" className="text-section-title text-white mb-4">
              Ready to make Braille accessible?
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              Start scanning Braille documents instantly — no registration, no downloads, no barriers.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/braille-scanner" className="btn-accent text-base px-8 py-4">
                <ScanLine size={18} aria-hidden="true" />
                Start Scanning Now
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/hackathon-presentation" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-all duration-150">
                View Presentation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}