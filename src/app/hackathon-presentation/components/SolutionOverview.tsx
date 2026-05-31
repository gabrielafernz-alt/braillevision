import React from 'react';
import { Lightbulb, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const solutionFeatures = [
  'Camera-based Braille scanning — no specialist hardware required',
  'AI cell detection with 96%+ accuracy on Grade 1 and Grade 2 Braille',
  'Instant English translation with editable text output',
  'Natural text-to-speech with speed and voice controls',
  'Full accessibility mode: high contrast, large text, keyboard navigation',
  'Runs in any modern browser — no installation, no registration',
  'Free for individuals, NGOs, and educational institutions',
  'WCAG 2.1 AA compliant from day one',
];

export default function SolutionOverview() {
  return (
    <section className="py-20 bg-secondary/40" aria-labelledby="solution-heading">
      <div className="section-container">
        <div className="flex items-start gap-4 mb-10">
          <div className="w-10 h-10 rounded-xl bg-success-bg flex items-center justify-center flex-shrink-0">
            <Lightbulb size={20} className="text-accent" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-1">Slide 02</p>
            <h2 id="solution-heading" className="text-section-title text-foreground">Our Solution</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              BrailleVision AI is a browser-based assistive technology platform that uses computer vision and AI to convert any physical embossed Braille document into English text and speech — instantly, accurately, and for free.
            </p>
            <ul className="flex flex-col gap-3" aria-label="Solution features">
              {solutionFeatures?.map(f => (
                <li key={`sol-feat-${f?.slice(0, 20)}`} className="flex items-start gap-2.5 text-sm text-foreground">
                  <CheckCircle2 size={16} className="text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <div className="app-card border-l-4 border-accent">
              <h3 className="text-sm font-700 text-foreground mb-2">Why this works</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Unlike dedicated Braille display hardware (which costs $2,000–$6,000), BrailleVision AI runs on any smartphone camera or laptop webcam. The entire pipeline — from image capture to speech output — runs client-side in the browser, meaning no data ever leaves the user's device by default.
              </p>
            </div>
            <div className="app-card border-l-4 border-primary">
              <h3 className="text-sm font-700 text-foreground mb-2">Target deployment</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Schools for the blind, NGO field workers, hospital bedside assistants, public libraries, and individual caregivers at home. Any context where someone encounters Braille without the ability to read it.
              </p>
            </div>
            <Link href="/braille-scanner" className="btn-accent justify-center">
              Try the Live Scanner
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}