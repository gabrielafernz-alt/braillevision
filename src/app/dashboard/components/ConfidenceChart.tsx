'use client';
import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine
} from 'recharts';

const data = [
  { date: 'May 1', confidence: 93.2 },
  { date: 'May 5', confidence: 94.8 },
  { date: 'May 8', confidence: 91.4 },
  { date: 'May 11', confidence: 95.6 },
  { date: 'May 14', confidence: 96.1 },
  { date: 'May 17', confidence: 94.3 },
  { date: 'May 20', confidence: 97.2 },
  { date: 'May 23', confidence: 93.8 },
  { date: 'May 26', confidence: 95.1 },
  { date: 'May 29', confidence: 94.8 },
  { date: 'May 31', confidence: 94.8 },
];

interface TooltipPayload {
  value: number;
  name: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-xl px-4 py-3 shadow-card-lg">
      <p className="text-xs font-semibold text-muted-foreground mb-1">{label}</p>
      <p className="font-mono-data text-base font-bold text-accent">{payload[0].value}%</p>
      <p className="text-xs text-muted-foreground">Recognition Confidence</p>
    </div>
  );
}

export default function ConfidenceChart() {
  return (
    <div className="app-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-700 text-foreground">Recognition Confidence Trend</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Daily average confidence score — May 2026</p>
        </div>
        <span className="status-badge-warning">Target: 95%</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="confidenceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} />
          <YAxis domain={[88, 100]} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} tickFormatter={v => `${v}%`} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={95} stroke="var(--warning)" strokeDasharray="4 4" strokeWidth={1.5} label={{ value: '95% target', position: 'right', fontSize: 10, fill: 'var(--warning)' }} />
          <Area type="monotone" dataKey="confidence" stroke="var(--accent)" strokeWidth={2} fill="url(#confidenceGrad)" dot={{ fill: 'var(--accent)', r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: 'var(--accent)' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}