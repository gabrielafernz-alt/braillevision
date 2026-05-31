'use client';
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts';

const data = [
  { date: 'May 1', ms: 1340 },
  { date: 'May 5', ms: 1180 },
  { date: 'May 8', ms: 1520 },
  { date: 'May 11', ms: 1090 },
  { date: 'May 14', ms: 980 },
  { date: 'May 17', ms: 1240 },
  { date: 'May 20', ms: 870 },
  { date: 'May 23', ms: 1100 },
  { date: 'May 26', ms: 1050 },
  { date: 'May 29', ms: 920 },
  { date: 'May 31', ms: 847 },
];

interface TooltipPayload {
  value: number;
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
      <p className="font-mono-data text-base font-bold text-primary">{payload[0].value}ms</p>
      <p className="text-xs text-muted-foreground">Processing Time</p>
    </div>
  );
}

export default function ProcessingTimeChart() {
  return (
    <div className="app-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-700 text-foreground">Avg Processing Time per Scan</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Milliseconds per scan session — May 2026</p>
        </div>
        <span className="status-badge-success">Improving</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} tickFormatter={v => `${v}ms`} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="ms" radius={[4, 4, 0, 0]}>
            {data.map((entry, idx) => (
              <Cell
                key={`bar-cell-${idx}`}
                fill={entry.ms > 1300 ? 'var(--warning)' : entry.ms < 1000 ? 'var(--accent)' : 'var(--primary)'}
                opacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}