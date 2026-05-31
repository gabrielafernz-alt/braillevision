import React from 'react';
import { Eye, Globe, Heart, BookOpen } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const stats = [
  { id: 'acc-stat-1', icon: Eye, value: '285M', label: 'Visually impaired worldwide', color: 'text-danger', bg: 'bg-danger-bg' },
  { id: 'acc-stat-2', icon: Globe, value: '43M', label: 'Completely blind individuals', color: 'text-warning', bg: 'bg-warning-bg' },
  { id: 'acc-stat-3', icon: BookOpen, value: '90%', label: 'Of blind children lack Braille access', color: 'text-primary', bg: 'bg-secondary' },
  { id: 'acc-stat-4', icon: Heart, value: '1 in 5', label: 'Caregivers can read Braille', color: 'text-accent', bg: 'bg-success-bg' },
];

export default function AccessibilityMission() {
  return (
    <section className="py-20 bg-secondary/40" aria-labelledby="mission-heading">
      <div className="section-container">
        <div className="text-center mb-14">
          <span className="status-badge-danger mb-4 inline-flex">The Problem</span>
          <h2 id="mission-heading" className="text-section-title text-foreground mb-4">
            Accessibility gaps that technology can close
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Millions of people interact with Braille documents daily — but the gap between sighted and non-sighted access to written information remains vast.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {stats?.map(stat => {
            const Icon = stat?.icon;
            return (
              <div key={stat?.id} className="app-card text-center">
                <div className={`w-12 h-12 rounded-2xl ${stat?.bg} flex items-center justify-center mx-auto mb-3`}>
                  <Icon size={22} className={stat?.color} aria-hidden="true" />
                </div>
                <p className={`font-mono-data text-3xl font-extrabold ${stat?.color} mb-1`}>{stat?.value}</p>
                <p className="text-xs text-muted-foreground font-medium">{stat?.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="app-card border-l-4 border-accent">
            <h3 className="text-lg font-700 text-foreground mb-3">Our Mission</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              BrailleVision AI believes that every written document — whether a school textbook, a pharmacy label, a restaurant menu, or a legal notice — should be instantly accessible to anyone who holds it, regardless of whether they can read Braille.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We build for caregivers who want to understand their loved ones' written notes. For teachers who want to read back what students have written. For volunteers in NGOs who work daily with visually impaired communities. For the visually impaired themselves — giving them a tool to verify what they've written.
            </p>
          </div>
          <div className="app-card border-l-4 border-primary">
            <h3 className="text-lg font-700 text-foreground mb-3">Our Commitment to Accessibility</h3>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              {[
                'WCAG 2.1 AA compliance across every screen',
                'Screen reader compatibility with ARIA roles throughout',
                'Full keyboard navigation — no mouse required',
                'High contrast mode for low-vision users',
                'Large text mode for enhanced readability',
                'Voice guidance status messages during scanning',
                'Free forever for individual users and NGOs',
              ]?.map(item => (
                <li key={`commitment-${item?.slice(0, 20)}`} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}