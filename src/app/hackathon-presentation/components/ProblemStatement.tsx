import React from 'react';
import { AlertTriangle, Users, BookOpen, HeartHandshake } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const problemPoints = [
  {
    id: 'prob-1',
    icon: Users,
    stat: '285 million',
    label: 'people worldwide are visually impaired',
    color: 'text-danger',
    bg: 'bg-danger-bg',
  },
  {
    id: 'prob-2',
    icon: BookOpen,
    stat: '90%',
    label: 'of blind children in developing countries lack access to Braille materials',
    color: 'text-warning',
    bg: 'bg-warning-bg',
  },
  {
    id: 'prob-3',
    icon: HeartHandshake,
    stat: '1 in 5',
    label: 'caregivers and family members can read Braille — leaving most unable to help',
    color: 'text-primary',
    bg: 'bg-secondary',
  },
];

export default function ProblemStatement() {
  return (
    <section className="py-20" aria-labelledby="problem-heading">
      <div className="section-container">
        <div className="flex items-start gap-4 mb-10">
          <div className="w-10 h-10 rounded-xl bg-danger-bg flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={20} className="text-danger" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-danger uppercase tracking-widest mb-1">Slide 01</p>
            <h2 id="problem-heading" className="text-section-title text-foreground">The Problem</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {problemPoints?.map(p => {
            const Icon = p?.icon;
            return (
              <div key={p?.id} className="app-card card-hover">
                <div className={`w-12 h-12 rounded-2xl ${p?.bg} flex items-center justify-center mb-4`}>
                  <Icon size={22} className={p?.color} aria-hidden="true" />
                </div>
                <p className={`font-mono-data text-3xl font-extrabold ${p?.color} mb-2`}>{p?.stat}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{p?.label}</p>
              </div>
            );
          })}
        </div>

        <div className="app-card border-l-4 border-danger bg-danger-bg/30">
          <h3 className="text-base font-700 text-foreground mb-2">The Core Gap</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Braille is the primary literacy tool for millions of visually impaired people — yet the vast majority of sighted caregivers, teachers, and family members cannot read it. When a visually impaired student hands a teacher a Braille-written assignment, or when a blind person's medication label is in Braille, there is no fast, free, universally accessible tool to bridge that gap. Existing solutions require expensive specialist hardware, trained operators, or institutional access that most communities in the developing world simply don't have.
          </p>
        </div>
      </div>
    </section>
  );
}