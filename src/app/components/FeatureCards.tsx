import React from 'react';
import { Camera, FileText, Volume2, Contrast, Zap, Shield } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const features = [
  {
    id: 'feat-camera',
    icon: Camera,
    title: 'Live Camera Scanning',
    description: 'Point your camera at any embossed Braille document. Real-time detection with guided alignment overlays ensures accurate cell capture every time.',
    badge: 'Core Feature',
    badgeType: 'success',
    color: 'text-primary',
    bg: 'bg-secondary',
  },
  {
    id: 'feat-translate',
    icon: FileText,
    title: 'Instant Translation',
    description: 'Detected Braille cells are decoded using our AI translation engine, supporting Grade 1 and Grade 2 Braille with 96%+ accuracy across standard documents.',
    badge: 'AI-Powered',
    badgeType: 'info',
    color: 'text-info',
    bg: 'bg-info-bg',
  },
  {
    id: 'feat-tts',
    icon: Volume2,
    title: 'Natural Text-to-Speech',
    description: 'Translated text is read aloud using natural voices. Control speed, pause, resume, and choose from multiple voice profiles to suit personal preference.',
    badge: 'Accessibility',
    badgeType: 'success',
    color: 'text-accent',
    bg: 'bg-success-bg',
  },
  {
    id: 'feat-contrast',
    icon: Contrast,
    title: 'Full Accessibility Mode',
    description: 'High contrast mode, large text, keyboard navigation, and screen reader compatibility built in from day one — not bolted on as an afterthought.',
    badge: 'WCAG 2.1 AA',
    badgeType: 'warning',
    color: 'text-warning',
    bg: 'bg-warning-bg',
  },
  {
    id: 'feat-speed',
    icon: Zap,
    title: 'Fast Processing',
    description: 'Average scan-to-text pipeline completes in under 1.2 seconds. Optimized image preprocessing reduces noise and improves cell boundary detection.',
    badge: 'Performance',
    badgeType: 'info',
    color: 'text-info',
    bg: 'bg-info-bg',
  },
  {
    id: 'feat-privacy',
    icon: Shield,
    title: 'Privacy First',
    description: 'All image processing runs client-side where possible. No Braille content or personal documents are stored on our servers without explicit consent.',
    badge: 'Privacy',
    badgeType: 'neutral',
    color: 'text-muted-foreground',
    bg: 'bg-muted',
  },
];

const badgeClass: Record<string, string> = {
  success: 'status-badge-success',
  info: 'status-badge-info',
  warning: 'status-badge-warning',
  neutral: 'status-badge-neutral',
};

export default function FeatureCards() {
  return (
    <section className="py-20" aria-labelledby="features-heading">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="status-badge-success mb-4 inline-flex">Features</span>
          <h2 id="features-heading" className="text-section-title text-foreground mb-4">
            Everything you need for Braille accessibility
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A complete toolkit designed with visually impaired users, caregivers, and educators at the center of every decision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {features.map(feature => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.id}
                className="app-card card-hover group"
                aria-labelledby={`${feature.id}-title`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl ${feature.bg} flex items-center justify-center`}>
                    <Icon size={20} className={feature.color} aria-hidden="true" />
                  </div>
                  <span className={badgeClass[feature.badgeType]}>{feature.badge}</span>
                </div>
                <h3 id={`${feature.id}-title`} className="text-base font-700 text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}