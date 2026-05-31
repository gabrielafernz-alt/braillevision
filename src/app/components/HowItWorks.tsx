import React from 'react';
import { Camera, Cpu, Grid3X3, Languages, Volume2, ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const steps = [
  {
    id: 'step-capture',
    step: '01',
    icon: Camera,
    title: 'Capture',
    description: 'Position camera over Braille document. Guidance overlay aligns the frame automatically.',
    color: 'text-primary',
    bg: 'bg-secondary',
  },
  {
    id: 'step-process',
    step: '02',
    icon: Cpu,
    title: 'Process',
    description: 'Image preprocessing: grayscale conversion, noise reduction, contrast enhancement.',
    color: 'text-info',
    bg: 'bg-info-bg',
  },
  {
    id: 'step-detect',
    step: '03',
    icon: Grid3X3,
    title: 'Detect',
    description: 'AI model identifies individual Braille cells and maps dot patterns with bounding boxes.',
    color: 'text-warning',
    bg: 'bg-warning-bg',
  },
  {
    id: 'step-translate',
    step: '04',
    icon: Languages,
    title: 'Translate',
    description: 'Dot patterns decoded against Braille alphabet. Grade 1 and Grade 2 contractions supported.',
    color: 'text-accent',
    bg: 'bg-success-bg',
  },
  {
    id: 'step-speak',
    step: '05',
    icon: Volume2,
    title: 'Speak',
    description: 'Translated English text is rendered as natural speech. Speed and voice are user-controlled.',
    color: 'text-primary',
    bg: 'bg-secondary',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-secondary/40" aria-labelledby="how-heading">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="status-badge-info mb-4 inline-flex">How It Works</span>
          <h2 id="how-heading" className="text-section-title text-foreground mb-4">
            From camera to speech in under 2 seconds
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A five-stage computer vision pipeline transforms physical Braille into accessible spoken English.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-0">
          {steps?.map((step, idx) => {
            const Icon = step?.icon;
            return (
              <React.Fragment key={step?.id}>
                <div className="flex-1 flex flex-col items-center text-center p-6 app-card card-hover min-w-0">
                  <div className={`w-14 h-14 rounded-2xl ${step?.bg} flex items-center justify-center mb-4`}>
                    <Icon size={24} className={step?.color} aria-hidden="true" />
                  </div>
                  <span className="font-mono-data text-xs font-semibold text-muted-foreground mb-1">{step?.step}</span>
                  <h3 className="text-base font-700 text-foreground mb-2">{step?.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step?.description}</p>
                </div>
                {idx < steps?.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center px-1 flex-shrink-0" aria-hidden="true">
                    <ArrowRight size={18} className="text-muted-foreground" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}