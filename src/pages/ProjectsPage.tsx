import React, { useEffect } from 'react';
import ProjectsHero from '../components/projects/ProjectsHero';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import CTASection from '../components/home/CTASection';

const ProjectsPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Projektet - AlbBuild Construction';
  }, []);

  return (
    <>
      <ProjectsHero />
      <ProjectsGrid />
      <CTASection />
    </>
  );
};

export default ProjectsPage;