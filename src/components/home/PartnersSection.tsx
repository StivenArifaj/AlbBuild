import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const partners = [
  { name: 'ConstructCo', logo: 'https://via.placeholder.com/150x80?text=Partner+1' },
  { name: 'BuildTech', logo: 'https://via.placeholder.com/150x80?text=Partner+2' },
  { name: 'EngineeringPro', logo: 'https://via.placeholder.com/150x80?text=Partner+3' },
  { name: 'ArchDesign', logo: 'https://via.placeholder.com/150x80?text=Partner+4' },
  { name: 'MaterialsPlus', logo: 'https://via.placeholder.com/150x80?text=Partner+5' },
  { name: 'SafetyFirst', logo: 'https://via.placeholder.com/150x80?text=Partner+6' },
];

const PartnersSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Partnerët Tanë të Besuar</h2>
          <div className="w-20 h-1 bg-gold mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex justify-center"
            >
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`} 
                className="max-h-16 filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;