import React from 'react';
import { Camera, Cpu, Grid3X3, BookOpen, Volume2, ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const stages = [
  { id: 'arch-1', icon: Camera, label: 'Camera / Upload', sublabel: 'WebRTC · File API', color: 'text-primary', bg: 'bg-secondary', border: 'border-primary/30' },
  { id: 'arch-2', icon: Cpu, label: 'Image Processing', sublabel: 'OpenCV.js', color: 'text-info', bg: 'bg-info-bg', border: 'border-info/30' },
  { id: 'arch-3', icon: Grid3X3, label: 'Braille Detection', sublabel: 'CNN / YOLO', color: 'text-warning', bg: 'bg-warning-bg', border: 'border-warning/30' },
  { id: 'arch-4', icon: BookOpen, label: 'Cell Segmentation & Translation', sublabel: 'UEB Decoder', color: 'text-accent', bg: 'bg-success-bg', border: 'border-accent/30' },
  { id: 'arch-5', icon: Volume2, label: 'Text-to-Speech', sublabel: 'Web Speech API', color: 'text-primary', bg: 'bg-secondary', border: 'border-primary/30' },
];

export default function ArchitecturePipeline() {
  return (
    <section className="py-20" aria-labelledby="arch-heading">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="status-badge-info mb-4 inline-flex">Architecture</span>
          <h2 id="arch-heading" className="text-section-title text-foreground mb-4">
            Full System Pipeline
          </h2>
        </div>

        {/* Pipeline diagram */}
        <div className="flex flex-col lg:flex-row items-stretch gap-0 overflow-x-auto pb-4">
          {stages?.map((stage, idx) => {
            const Icon = stage?.icon;
            return (
              <React.Fragment key={stage?.id}>
                <div className={`flex flex-col items-center text-center p-6 bg-card border-2 ${stage?.border} rounded-2xl min-w-[160px] flex-1 shadow-card`}>
                  <div className={`w-14 h-14 rounded-2xl ${stage?.bg} flex items-center justify-center mb-3`}>
                    <Icon size={24} className={stage?.color} aria-hidden="true" />
                  </div>
                  <span className="font-mono-data text-xs text-muted-foreground mb-1">Stage {idx + 1}</span>
                  <p className="text-sm font-700 text-foreground mb-1">{stage?.label}</p>
                  <span className="status-badge-neutral text-[10px]">{stage?.sublabel}</span>
                </div>
                {idx < stages?.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center px-1 flex-shrink-0" aria-hidden="true">
                    <div className="pipeline-connector" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Data flow description */}
        <div className="mt-10 app-card bg-secondary/60">
          <h3 className="text-sm font-700 text-foreground mb-3 flex items-center gap-2">
            <ArrowRight size={16} className="text-primary" aria-hidden="true" />
            Data Flow Summary
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Raw image input (JPEG/PNG or live video frame) → OpenCV grayscale + threshold + morphological operations → CNN forward pass producing cell bounding boxes + dot presence probabilities → UEB lookup table maps 6-bit dot pattern to character → assembled character string passed to Web Speech API utterance with user-selected voice and rate.
          </p>
        </div>
      </div>
    </section>
  );
}