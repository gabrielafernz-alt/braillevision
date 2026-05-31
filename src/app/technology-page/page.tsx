import React from 'react';
import AppLayout from '@/components/AppLayout';
import TechHero from './components/TechHero';
import ArchitecturePipeline from './components/ArchitecturePipeline';
import TechStackCards from './components/TechStackCards';
import PerformanceBenchmarks from './components/PerformanceBenchmarks';
import APIOverview from './components/APIOverview';

export default function TechnologyPage() {
  return (
    <AppLayout>
      <TechHero />
      <ArchitecturePipeline />
      <TechStackCards />
      <PerformanceBenchmarks />
      <APIOverview />
    </AppLayout>
  );
}