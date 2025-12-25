import React, { useEffect } from 'react';
import ServicesHero from '../components/services/ServicesHero';
import ServicesList from '../components/services/ServicesList';
import ProcessSection from '../components/services/ProcessSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTASection from '../components/home/CTASection';

const ServicesPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Shërbimet - AlbBuild Construction';
  }, []);

  return (
    <>
      <ServicesHero />
      <ServicesList />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
};

export default ServicesPage;