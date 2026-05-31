import React from 'react';
import { Users, ScanLine, Globe2, BookOpen } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const stats = [
  {
    id: 'stat-users',
    icon: Users,
    value: '12,400+',
    label: 'Users Helped',
    description: 'Across 34 countries',
    color: 'text-primary',
    bg: 'bg-secondary',
  },
  {
    id: 'stat-scans',
    icon: ScanLine,
    value: '89,200+',
    label: 'Braille Scans',
    description: 'Processed successfully',
    color: 'text-accent',
    bg: 'bg-success-bg',
  },
  {
    id: 'stat-countries',
    icon: Globe2,
    value: '34',
    label: 'Countries',
    description: 'Active deployments',
    color: 'text-info',
    bg: 'bg-info-bg',
  },
  {
    id: 'stat-schools',
    icon: BookOpen,
    value: '210+',
    label: 'Schools & NGOs',
    description: 'Partner organizations',
    color: 'text-warning',
    bg: 'bg-warning-bg',
  },
];

export default function ImpactStats() {
  return (
    <section className="py-12 border-b border-border" aria-labelledby="impact-heading">
      <div className="section-container">
        <p className="sr-only" id="impact-heading">Impact statistics</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats?.map(stat => {
            const Icon = stat?.icon;
            return (
              <div key={stat?.id} className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${stat?.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={22} className={stat?.color} aria-hidden="true" />
                </div>
                <div>
                  <p className={`text-2xl font-extrabold font-mono-data ${stat?.color}`} aria-label={`${stat?.value} ${stat?.label}`}>
                    {stat?.value}
                  </p>
                  <p className="text-sm font-semibold text-foreground">{stat?.label}</p>
                  <p className="text-xs text-muted-foreground">{stat?.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}