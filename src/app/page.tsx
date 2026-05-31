import React from 'react';
import AppLayout from '@/components/AppLayout';
import HeroSection from './components/HeroSection';
import ImpactStats from './components/ImpactStats';
import FeatureCards from './components/FeatureCards';
import HowItWorks from './components/HowItWorks';
import TestimonialsSection from './components/TestimonialsSection';
import CtaBanner from './components/CtaBanner';

export default function HomePage() {
  return (
    <AppLayout>
      <HeroSection />
      <ImpactStats />
      <FeatureCards />
      <HowItWorks />
      <TestimonialsSection />
      <CtaBanner />
    </AppLayout>
  );
}