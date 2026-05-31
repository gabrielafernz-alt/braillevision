import React from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const roadmapItems = [
  {
    id: 'road-1',
    quarter: 'Q1 2026',
    status: 'complete',
    title: 'Core Braille Scanner MVP',
    description: 'Camera capture, image upload, Grade 1 Braille detection, basic TTS output.',
  },
  {
    id: 'road-2',
    quarter: 'Q2 2026',
    status: 'complete',
    title: 'Grade 2 Braille Support',
    description: 'Full Grade 2 contraction library, improved CNN model accuracy to 96%+.',
  },
  {
    id: 'road-3',
    quarter: 'Q3 2026',
    status: 'in-progress',
    title: 'Mobile App (iOS & Android)',
    description: 'Native camera access, offline processing, haptic feedback on detection.',
  },
  {
    id: 'road-4',
    quarter: 'Q4 2026',
    status: 'planned',
    title: 'Multi-language Braille',
    description: 'Support for Hindi Braille, Arabic Braille, Spanish Braille, and 10 additional scripts.',
  },
  {
    id: 'road-5',
    quarter: 'Q1 2027',
    status: 'planned',
    title: 'Real-time Video Scanning',
    description: 'Continuous frame analysis without manual capture — point and read like a live translator.',
  },
  {
    id: 'road-6',
    quarter: 'Q2 2027',
    status: 'planned',
    title: 'Braille Authoring Tool',
    description: 'Type English text and generate a printable Braille document — bidirectional translation.',
  },
];

const statusConfig = {
  complete: { icon: CheckCircle2, color: 'text-accent', bg: 'bg-success-bg', label: 'Complete', badge: 'status-badge-success' },
  'in-progress': { icon: Clock, color: 'text-warning', bg: 'bg-warning-bg', label: 'In Progress', badge: 'status-badge-warning' },
  planned: { icon: Circle, color: 'text-muted-foreground', bg: 'bg-muted', label: 'Planned', badge: 'status-badge-neutral' },
};

export default function Roadmap() {
  return (
    <section className="py-20 bg-secondary/40" aria-labelledby="roadmap-heading">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="status-badge-warning mb-4 inline-flex">Roadmap</span>
          <h2 id="roadmap-heading" className="text-section-title text-foreground mb-4">
            Where we're headed
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A transparent look at what's been built, what's in progress, and what's coming next.
          </p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {roadmapItems.map(item => {
            const cfg = statusConfig[item.status as keyof typeof statusConfig];
            const Icon = cfg.icon;
            return (
              <div key={item.id} className="app-card flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <Icon size={18} className={cfg.color} aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <span className="font-mono-data text-xs text-muted-foreground">{item.quarter}</span>
                    <h3 className="text-sm font-700 text-foreground">{item.title}</h3>
                    <span className={cfg.badge}>{cfg.label}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}