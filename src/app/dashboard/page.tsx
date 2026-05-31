import React from 'react';
import AppLayout from '@/components/AppLayout';
import DashboardMetrics from './components/DashboardMetrics';
import ScanHistoryTable from './components/ScanHistoryTable';
import DashboardCharts from './components/DashboardCharts';

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="section-container py-8">
        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-foreground tracking-tight">Analytics Dashboard</h1>
            <p className="text-muted-foreground mt-1.5 text-base">
              Scan performance, recognition accuracy, and usage trends — last updated 31 May 2026, 10:46 AM
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="status-badge-success">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              Live Data
            </span>
          </div>
        </div>
        <DashboardMetrics />
        <DashboardCharts />
        <ScanHistoryTable />
      </div>
    </AppLayout>
  );
}