import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 'testimonial-priya',
    quote: "BrailleVision AI has transformed how I help my students. I can now quickly understand what they\'ve written in Braille without needing specialist training myself.",
    name: 'Priya Nambiar',
    role: 'Special Education Teacher',
    org: 'National Institute for the Visually Handicapped, Dehradun',
    initials: 'PN',
    color: 'bg-secondary text-primary',
  },
  {
    id: 'testimonial-james',
    quote: "As a caregiver, I was always frustrated I couldn't read the labels my daughter put on her belongings. This tool gave me a window into her world.",
    name: 'James Okafor',
    role: 'Parent & Caregiver',
    org: 'Lagos School for the Blind, Nigeria',
    initials: 'JO',
    color: 'bg-success-bg text-accent',
  },
  {
    id: 'testimonial-meera',
    quote: "The speech quality is exceptional. For someone who relies on TTS daily, the natural voice makes a huge difference in comprehension and comfort.",
    name: 'Meera Krishnaswamy',
    role: 'Visually Impaired User',
    org: 'Chennai, India',
    initials: 'MK',
    color: 'bg-info-bg text-info',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20" aria-labelledby="testimonials-heading">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="status-badge-neutral mb-4 inline-flex">Testimonials</span>
          <h2 id="testimonials-heading" className="text-section-title text-foreground mb-4">
            Trusted by educators and caregivers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials?.map(t => (
            <blockquote key={t?.id} className="app-card card-hover flex flex-col gap-4">
              <Quote size={28} className="text-muted/80" aria-hidden="true" />
              <p className="text-sm text-foreground leading-relaxed flex-1 italic">
                "{t?.quote}"
              </p>
              <footer className="flex items-center gap-3 pt-3 border-t border-border">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${t?.color}`} aria-hidden="true">
                  {t?.initials}
                </div>
                <div>
                  <cite className="not-italic text-sm font-semibold text-foreground">{t?.name}</cite>
                  <p className="text-xs text-muted-foreground">{t?.role}</p>
                  <p className="text-xs text-muted-foreground">{t?.org}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}