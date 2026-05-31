import React from 'react';
import { Camera, SlidersHorizontal, Grid3X3, Languages, Volume2, ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const pipelineStages = [
  {
    id: 'cv-stage-1',
    icon: Camera,
    title: 'Image Capture',
    tech: 'WebRTC / File API',
    description: 'Webcam stream or uploaded JPEG/PNG. Frame extraction at 1080p for optimal dot resolution. Minimum 300 DPI recommended for embossed Braille.',
    color: 'text-primary',
    bg: 'bg-secondary',
  },
  {
    id: 'cv-stage-2',
    icon: SlidersHorizontal,
    title: 'Preprocessing',
    tech: 'OpenCV.js',
    description: 'Grayscale conversion → Gaussian blur for noise reduction → Adaptive thresholding → Morphological operations to enhance dot boundaries.',
    color: 'text-info',
    bg: 'bg-info-bg',
  },
  {
    id: 'cv-stage-3',
    icon: Grid3X3,
    title: 'Cell Detection',
    tech: 'YOLO / CNN Model',
    description: 'Convolutional neural network identifies individual Braille cell boundaries. Each 2×3 dot grid is extracted with a bounding box and confidence score.',
    color: 'text-warning',
    bg: 'bg-warning-bg',
  },
  {
    id: 'cv-stage-4',
    icon: Languages,
    title: 'Translation',
    tech: 'Braille Decoder',
    description: 'Dot pattern within each cell is mapped to the Unified English Braille code table. Grade 1 and Grade 2 contractions are resolved in context.',
    color: 'text-accent',
    bg: 'bg-success-bg',
  },
  {
    id: 'cv-stage-5',
    icon: Volume2,
    title: 'Speech Output',
    tech: 'Web Speech API',
    description: 'Translated English text is passed to the browser TTS engine. Server-side fallback available for environments without Web Speech API support.',
    color: 'text-primary',
    bg: 'bg-secondary',
  },
];

export default function CVPipeline() {
  return (
    <section className="py-20" aria-labelledby="pipeline-heading">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="status-badge-info mb-4 inline-flex">Computer Vision Pipeline</span>
          <h2 id="pipeline-heading" className="text-section-title text-foreground mb-4">
            How the technology works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Five sequential processing stages transform a raw image of embossed Braille into readable English text and natural speech.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {pipelineStages?.map((stage, idx) => {
            const Icon = stage?.icon;
            return (
              <div key={stage?.id} className="app-card card-hover">
                <div className="flex items-start gap-5">
                  <div className="flex flex-col items-center gap-2 flex-shrink-0">
                    <div className={`w-12 h-12 rounded-2xl ${stage?.bg} flex items-center justify-center`}>
                      <Icon size={22} className={stage?.color} aria-hidden="true" />
                    </div>
                    {idx < pipelineStages?.length - 1 && (
                      <div className="w-0.5 h-4 bg-border" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                      <span className="font-mono-data text-xs text-muted-foreground">Stage {idx + 1}</span>
                      <h3 className="text-base font-700 text-foreground">{stage?.title}</h3>
                      <span className="status-badge-neutral">{stage?.tech}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{stage?.description}</p>
                  </div>
                  <ArrowRight size={18} className="text-muted-foreground/40 flex-shrink-0 hidden lg:block mt-3" aria-hidden="true" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}