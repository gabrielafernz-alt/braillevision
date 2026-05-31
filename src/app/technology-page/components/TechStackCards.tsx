import React from 'react';

const techStack = [
  {
    id: 'tech-opencv',
    name: 'OpenCV',
    category: 'Image Processing',
    version: '4.8.0',
    description: 'Handles grayscale conversion, Gaussian blur, adaptive thresholding, and contour detection for Braille dot boundary extraction.',
    features: ['Adaptive thresholding', 'Morphological ops', 'Contour detection', 'Perspective correction'],
    badge: 'status-badge-info',
    badgeLabel: 'Core Library',
  },
  {
    id: 'tech-yolo',
    name: 'AI Detection Module',
    category: 'Deep Learning',
    version: 'YOLOv8-nano',
    description: 'Lightweight convolutional neural network fine-tuned on a dataset of 50,000+ Braille cell images. Runs in-browser via ONNX Runtime Web.',
    features: ['Cell bounding box detection', 'Dot presence classification', '6-class per cell', 'ONNX Runtime Web'],
    badge: 'status-badge-warning',
    badgeLabel: 'AI Model',
  },
  {
    id: 'tech-decoder',
    name: 'Braille Decoder',
    category: 'Translation Engine',
    version: 'UEB 3.0',
    description: 'Rule-based decoder implementing the Unified English Braille standard. Handles Grade 1 (letter-by-letter) and Grade 2 (contraction-based) translation.',
    features: ['Grade 1 & 2 support', '250+ contractions', 'Number indicator', 'Capital indicator'],
    badge: 'status-badge-success',
    badgeLabel: 'Standards-Based',
  },
  {
    id: 'tech-tts',
    name: 'Accessibility Layer',
    category: 'Output & UX',
    version: 'Web Speech API',
    description: 'Browser-native TTS with fallback to server-side synthesis. ARIA live regions announce detection status for screen readers. Full keyboard navigation.',
    features: ['Web Speech API', 'ARIA live regions', 'Keyboard nav', 'WCAG 2.1 AA'],
    badge: 'status-badge-neutral',
    badgeLabel: 'Accessibility',
  },
];

export default function TechStackCards() {
  return (
    <section className="py-20 bg-secondary/40" aria-labelledby="stack-heading">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="status-badge-neutral mb-4 inline-flex">Technology Stack</span>
          <h2 id="stack-heading" className="text-section-title text-foreground mb-4">
            Components powering BrailleVision AI
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techStack?.map(tech => (
            <article key={tech?.id} className="app-card card-hover" aria-labelledby={`${tech?.id}-name`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-0.5">{tech?.category}</p>
                  <h3 id={`${tech?.id}-name`} className="text-lg font-extrabold text-foreground">{tech?.name}</h3>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className={tech?.badge}>{tech?.badgeLabel}</span>
                  <span className="font-mono-data text-xs text-muted-foreground">{tech?.version}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{tech?.description}</p>
              <ul className="grid grid-cols-2 gap-2">
                {tech?.features?.map(feature => (
                  <li key={`${tech?.id}-feat-${feature?.slice(0, 10)}`} className="flex items-center gap-2 text-xs text-foreground font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}