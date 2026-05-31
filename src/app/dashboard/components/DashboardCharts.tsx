'use client';
import React from 'react';
import dynamic from 'next/dynamic';

const ConfidenceChart = dynamic(() => import('./ConfidenceChart'), { ssr: false });
const ProcessingTimeChart = dynamic(() => import('./ProcessingTimeChart'), { ssr: false });

export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
      <ConfidenceChart />
      <ProcessingTimeChart />
    </div>
  );
}