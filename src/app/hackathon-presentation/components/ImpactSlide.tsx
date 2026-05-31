import React from 'react';
import { BarChart2 } from 'lucide-react';

const impactStats = [
  { id: 'imp-1', value: '12,400+', label: 'Individuals reached', sub: 'Beta users across 34 countries', color: 'text-primary', bg: 'bg-secondary' },
  { id: 'imp-2', value: '89,200+', label: 'Braille scans processed', sub: 'In 3 months of beta', color: 'text-accent', bg: 'bg-success-bg' },
  { id: 'imp-3', value: '96.4%', label: 'Avg recognition accuracy', sub: 'Grade 1 and Grade 2 combined', color: 'text-info', bg: 'bg-info-bg' },
  { id: 'imp-4', value: '847ms', label: 'Avg processing time', sub: 'Scan to translated text', color: 'text-warning', bg: 'bg-warning-bg' },
  { id: 'imp-5', value: '210+', label: 'Partner organizations', sub: 'Schools, NGOs, hospitals', color: 'text-primary', bg: 'bg-secondary' },
  { id: 'imp-6', value: '$0', label: 'Cost to end user', sub: 'Free, open, no registration', color: 'text-accent', bg: 'bg-success-bg' },
];

export default function ImpactSlide() {
  return (
    <section className="py-20 bg-secondary/40" aria-labelledby="impact-slide-heading">
      <div className="section-container">
        <div className="flex items-start gap-4 mb-10">
          <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
            <BarChart2 size={20} className="text-primary" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">Slide 04</p>
            <h2 id="impact-slide-heading" className="text-section-title text-foreground">Impact & Results</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {impactStats?.map(stat => (
            <div key={stat?.id} className="app-card card-hover text-center">
              <p className={`font-mono-data text-4xl font-extrabold ${stat?.color} mb-2`}>{stat?.value}</p>
              <p className="text-sm font-700 text-foreground mb-1">{stat?.label}</p>
              <p className="text-xs text-muted-foreground">{stat?.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="app-card border-l-4 border-accent">
            <h3 className="text-base font-700 text-foreground mb-3">Measurable Accessibility Impact</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In a pilot study with 3 partner schools for the blind in India and Nigeria, teachers using BrailleVision AI reported a 78% reduction in time spent waiting for a Braille-literate staff member to translate student work. Students reported increased confidence in their written assignments being understood.
            </p>
          </div>
          <div className="app-card border-l-4 border-primary">
            <h3 className="text-base font-700 text-foreground mb-3">Cost Comparison</h3>
            <div className="flex flex-col gap-2 text-sm">
              {[
                { label: 'Dedicated Braille Display', cost: '$2,000–$6,000', type: 'danger' },
                { label: 'Specialist Braille Translator', cost: '$50–120/hr', type: 'warning' },
                { label: 'BrailleVision AI', cost: 'Free', type: 'success' },
              ]?.map(item => (
                <div key={`cost-${item?.label}`} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-muted-foreground">{item?.label}</span>
                  <span className={`font-mono-data font-bold ${item?.type === 'success' ? 'text-accent' : item?.type === 'warning' ? 'text-warning' : 'text-danger'}`}>
                    {item?.cost}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}