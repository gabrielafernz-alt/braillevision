import React from 'react';
import { Rocket, Smartphone, Globe2, Pen, Wifi, BookMarked } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const enhancements = [
  {
    id: 'future-1',
    icon: Smartphone,
    title: 'Native Mobile App',
    description: 'iOS and Android apps with offline processing, haptic feedback on cell detection, and optimized camera pipeline for mobile sensors.',
    quarter: 'Q3 2026',
    badge: 'status-badge-warning',
  },
  {
    id: 'future-2',
    icon: Globe2,
    title: 'Multi-language Braille',
    description: 'Hindi Braille, Arabic Braille, Spanish Braille, and 10+ additional Braille codes for global accessibility coverage.',
    quarter: 'Q4 2026',
    badge: 'status-badge-neutral',
  },
  {
    id: 'future-3',
    icon: Wifi,
    title: 'Real-time Video Mode',
    description: 'Continuous frame analysis without manual capture — hold your camera over a document and read as you scan.',
    quarter: 'Q1 2027',
    badge: 'status-badge-neutral',
  },
  {
    id: 'future-4',
    icon: Pen,
    title: 'Braille Authoring Tool',
    description: 'Type English text and generate a printable embossed Braille document — bidirectional translation for complete accessibility.',
    quarter: 'Q2 2027',
    badge: 'status-badge-neutral',
  },
  {
    id: 'future-5',
    icon: BookMarked,
    title: 'Curriculum Integration',
    description: 'LMS plugins for Moodle and Google Classroom. Teachers upload Braille assignments and get instant English transcripts.',
    quarter: 'Q3 2027',
    badge: 'status-badge-neutral',
  },
  {
    id: 'future-6',
    icon: Rocket,
    title: 'Edge Deployment',
    description: 'Raspberry Pi and low-cost hardware deployment for schools with unreliable internet. Fully offline Braille scanner device.',
    quarter: 'Q4 2027',
    badge: 'status-badge-neutral',
  },
];

export default function FutureEnhancements() {
  return (
    <section className="py-20 bg-secondary/40" aria-labelledby="future-heading">
      <div className="section-container">
        <div className="flex items-start gap-4 mb-10">
          <div className="w-10 h-10 rounded-xl bg-success-bg flex items-center justify-center flex-shrink-0">
            <Rocket size={20} className="text-accent" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-1">Slide 06</p>
            <h2 id="future-heading" className="text-section-title text-foreground">Future Enhancements</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">
          {enhancements?.map(item => {
            const Icon = item?.icon;
            return (
              <div key={item?.id} className="app-card card-hover">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <Icon size={18} className="text-primary" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={item?.badge}>{item?.quarter}</span>
                  </div>
                </div>
                <h3 className="text-sm font-700 text-foreground mb-2">{item?.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item?.description}</p>
              </div>
            );
          })}
        </div>

        {/* Closing slide */}
        <div className="gradient-hero rounded-3xl px-8 py-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 blob-accent opacity-20 pointer-events-none" aria-hidden="true" />
          <div className="relative z-10">
            <h3 className="text-2xl font-extrabold text-white mb-4">
              "Technology should remove barriers, not create them."
            </h3>
            <p className="text-white/70 text-base mb-6 max-w-xl mx-auto">
              BrailleVision AI is our contribution to a world where the written word is accessible to everyone — regardless of sight.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <span className="status-badge-success">Open Source</span>
              <span className="status-badge-info">WCAG 2.1 AA</span>
              <span className="status-badge-warning">Free Forever</span>
              <span className="status-badge-neutral">Browser Native</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}