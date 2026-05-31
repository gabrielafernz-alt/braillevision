import React from 'react';
import { Users } from 'lucide-react';

const teamMembers = [
  {
    id: 'team-1',
    name: 'Arjun Mehta',
    role: 'ML Engineer',
    focus: 'CNN model training, ONNX export, OpenCV pipeline',
    initials: 'AM',
    color: 'bg-secondary text-primary',
  },
  {
    id: 'team-2',
    name: 'Priya Sundaram',
    role: 'Full-Stack Developer',
    focus: 'Next.js frontend, camera API, accessibility implementation',
    initials: 'PS',
    color: 'bg-success-bg text-accent',
  },
  {
    id: 'team-3',
    name: 'Kwame Asante',
    role: 'Accessibility Specialist',
    focus: 'WCAG compliance, screen reader testing, UX for blind users',
    initials: 'KA',
    color: 'bg-info-bg text-info',
  },
  {
    id: 'team-4',
    name: 'Leila Nazari',
    role: 'Braille Expert & QA',
    focus: 'Braille standards, test dataset curation, Grade 2 validation',
    initials: 'LN',
    color: 'bg-warning-bg text-warning',
  },
];

export default function TeamSection() {
  return (
    <section className="py-20" aria-labelledby="team-heading">
      <div className="section-container">
        <div className="flex items-start gap-4 mb-10">
          <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
            <Users size={20} className="text-primary" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">Slide 05</p>
            <h2 id="team-heading" className="text-section-title text-foreground">The Team</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {teamMembers?.map(member => (
            <div key={member?.id} className="app-card card-hover text-center">
              <div className={`w-16 h-16 rounded-2xl ${member?.color} flex items-center justify-center mx-auto mb-4 text-xl font-extrabold`} aria-hidden="true">
                {member?.initials}
              </div>
              <h3 className="text-base font-700 text-foreground mb-0.5">{member?.name}</h3>
              <p className="text-sm font-semibold text-primary mb-3">{member?.role}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{member?.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}