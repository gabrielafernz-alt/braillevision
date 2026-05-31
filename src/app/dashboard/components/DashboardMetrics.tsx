import React from 'react';
import { ScanLine, Grid3X3, Type, Clock, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const metrics = [
  {
    id: 'metric-images',
    icon: ScanLine,
    label: 'Images Processed',
    value: '2,847',
    change: '+12.4%',
    changeDir: 'up',
    period: 'vs last 30 days',
    iconBg: 'bg-secondary',
    iconColor: 'text-primary',
    valueBg: '',
    spanCol: false,
  },
  {
    id: 'metric-cells',
    icon: Grid3X3,
    label: 'Braille Cells Detected',
    value: '51,240',
    change: '+8.7%',
    changeDir: 'up',
    period: 'vs last 30 days',
    iconBg: 'bg-success-bg',
    iconColor: 'text-accent',
    valueBg: '',
    spanCol: false,
  },
  {
    id: 'metric-chars',
    icon: Type,
    label: 'Characters Recognized',
    value: '183,920',
    change: '+15.2%',
    changeDir: 'up',
    period: 'vs last 30 days',
    iconBg: 'bg-info-bg',
    iconColor: 'text-info',
    valueBg: '',
    spanCol: true,
  },
  {
    id: 'metric-confidence',
    icon: TrendingUp,
    label: 'Avg Recognition Confidence',
    value: '94.8%',
    change: '-1.3%',
    changeDir: 'down',
    period: 'vs last 30 days',
    iconBg: 'bg-warning-bg',
    iconColor: 'text-warning',
    valueBg: 'border-l-4 border-warning',
    alert: 'Below 95% target threshold',
    spanCol: false,
  },
  {
    id: 'metric-time',
    icon: Clock,
    label: 'Avg Processing Time',
    value: '1.14s',
    change: '-0.08s',
    changeDir: 'up',
    period: 'improvement vs last week',
    iconBg: 'bg-secondary',
    iconColor: 'text-primary',
    valueBg: '',
    spanCol: false,
  },
];

export default function DashboardMetrics() {
  return (
    <section aria-labelledby="metrics-heading" className="mb-8">
      <h2 id="metrics-heading" className="sr-only">Key performance metrics</h2>
      {/* Grid plan: 5 cards → col-span-2 hero + 2 + 2 across two rows */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 gap-5">
        {metrics?.map(metric => {
          const Icon = metric?.icon;
          const isNegativeAlert = metric?.changeDir === 'down' && metric?.id === 'metric-confidence';
          return (
            <article
              key={metric?.id}
              className={`metric-card ${metric?.spanCol ? 'sm:col-span-2 xl:col-span-2' : ''} ${metric?.valueBg} ${isNegativeAlert ? 'bg-warning-bg/40' : ''}`}
              aria-labelledby={`${metric?.id}-label`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${metric?.iconBg} flex items-center justify-center`}>
                  <Icon size={18} className={metric?.iconColor} aria-hidden="true" />
                </div>
                {isNegativeAlert && (
                  <div className="flex items-center gap-1 text-xs text-warning font-semibold" role="alert">
                    <AlertTriangle size={13} aria-hidden="true" />
                    Below target
                  </div>
                )}
              </div>
              <p id={`${metric?.id}-label`} className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{metric?.label}</p>
              <p className="font-mono-data text-3xl font-extrabold text-foreground mb-2" aria-label={`${metric?.label}: ${metric?.value}`}>
                {metric?.value}
              </p>
              <div className="flex items-center gap-1.5 text-xs">
                {metric?.changeDir === 'up' ? (
                  <TrendingUp size={13} className="text-accent" aria-hidden="true" />
                ) : (
                  <TrendingDown size={13} className="text-danger" aria-hidden="true" />
                )}
                <span className={`font-semibold ${metric?.changeDir === 'up' ? 'text-accent' : 'text-danger'}`}>
                  {metric?.change}
                </span>
                <span className="text-muted-foreground">{metric?.period}</span>
              </div>
              {metric?.alert && (
                <p className="text-xs text-warning mt-1.5 font-medium">{metric?.alert}</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}