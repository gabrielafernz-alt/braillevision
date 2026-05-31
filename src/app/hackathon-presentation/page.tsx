import React from 'react';
import AppLayout from '@/components/AppLayout';
import PresentationHero from './components/PresentationHero';
import ProblemStatement from './components/ProblemStatement';
import SolutionOverview from './components/SolutionOverview';
import LiveDemoArea from './components/LiveDemoArea';
import ImpactSlide from './components/ImpactSlide';
import TeamSection from './components/TeamSection';
import FutureEnhancements from './components/FutureEnhancements';

export default function HackathonPresentationPage() {
  return (
    <AppLayout>
      <PresentationHero />
      <ProblemStatement />
      <SolutionOverview />
      <LiveDemoArea />
      <ImpactSlide />
      <TeamSection />
      <FutureEnhancements />
    </AppLayout>
  );
}