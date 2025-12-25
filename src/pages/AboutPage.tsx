import React, { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero';
import CompanyHistory from '../components/about/CompanyHistory';
import TeamSection from '../components/about/TeamSection';
import ValuesSection from '../components/about/ValuesSection';
import CTASection from '../components/home/CTASection';

const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Rreth Nesh - AlbBuild Construction';
  }, []);

  return (
    <>
      <AboutHero />
      <CompanyHistory />
      <ValuesSection />
      <TeamSection />
      <CTASection />
    </>
  );
};

export default AboutPage;