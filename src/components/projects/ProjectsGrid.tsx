import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectsFilter from './ProjectsFilter';

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: number;
  image: string;
}

const projects: Project[] = [
  {
    id: "1",
    title: "Kompleks Banimi Panorama",
    category: "Banesa",
    location: "Tiranë",
    year: 2023,
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
  },
  {
    id: "2",
    title: "Qendër Tregtare 'Adriatik'",
    category: "Komerciale",
    location: "Durrës",
    year: 2022,
    image: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg"
  },
  {
    id: "3",
    title: "Fabrika e Prodhimit 'Teknika'",
    category: "Industriale",
    location: "Fier",
    year: 2021,
    image: "https://images.pexels.com/photos/1093323/pexels-photo-1093323.jpeg"
  },
  {
    id: "4",
    title: "Rinovim i Hotelit 'Delfini'",
    category: "Rinovime",
    location: "Vlorë",
    year: 2023,
    image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"
  },
  {
    id: "5",
    title: "Rezidencë Private 'Kodra'",
    category: "Banesa",
    location: "Sarandë",
    year: 2022,
    image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg"
  },
  {
    id: "6",
    title: "Qendër Logjistike 'EuroTrans'",
    category: "Industriale",
    location: "Tiranë",
    year: 2021,
    image: "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg"
  },
  {
    id: "7",
    title: "Rinovim i Objektit Historik",
    category: "Rinovime",
    location: "Berat",
    year: 2020,
    image: "https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg"
  },
  {
    id: "8",
    title: "Kompleks Zyrash 'Business Park'",
    category: "Komerciale",
    location: "Shkodër",
    year: 2022,
    image: "https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg"
  },
  {
    id: "9",
    title: "Vilë Malore 'Pisha'",
    category: "Banesa",
    location: "Korçë",
    year: 2021,
    image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg"
  }
];

const ProjectsGrid: React.FC = () => {
  const categories = ["Të Gjitha", "Banesa", "Komerciale", "Industriale", "Rinovime"];
  const [activeCategory, setActiveCategory] = useState("Të Gjitha");

  const filteredProjects = activeCategory === "Të Gjitha" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="py-20">
      <div className="container">
        <ProjectsFilter 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <AnimatePresence>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group overflow-hidden rounded-lg shadow-md"
              >
                <Link to={`/projects/${project.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <span className="text-gold bg-gray-900/60 px-3 py-1 rounded-full text-sm inline-block mb-2 w-max">
                        {project.category}
                      </span>
                      <h3 className="text-white text-xl font-semibold">{project.title}</h3>
                      <div className="text-gray-300 mt-2">
                        <span className="mr-4">{project.location}</span>
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 bg-white">
                    <div className="text-sm text-gold mb-2">{project.category}</div>
                    <h3 className="text-xl font-semibold group-hover:text-blue-industrial transition-colors">
                      {project.title}
                    </h3>
                    <div className="text-gray-600 mt-2 flex justify-between">
                      <span>{project.location}</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectsGrid;