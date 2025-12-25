import React from 'react';
import { motion } from 'framer-motion';

const AboutHero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gray-900 text-white">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/2138126/pexels-photo-2138126.jpeg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Rreth Nesh</h1>
          <div className="w-20 h-1 bg-gold mb-8"></div>
          <p className="text-lg text-gray-200 max-w-2xl">
            AlbBuild Construction është një kompani ndërtimi me përvojë 15+ vjeçare në tregun shqiptar, e përkushtuar për të ofruar shërbime ndërtimi me cilësi të lartë, besueshmëri dhe profesionalizëm.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;