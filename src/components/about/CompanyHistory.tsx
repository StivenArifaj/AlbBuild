import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const CompanyHistory: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Column */}
          <div>
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="section-title">Historia Jonë</h2>
              <p className="section-subtitle">
                Prej më shumë se 15 vitesh, AlbBuild po ndërton me ekspertizë dhe pasion projekte të suksesshme në Shqipëri.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4 text-gray-600"
            >
              <p>
                AlbBuild u themelua në vitin 2010 nga një grup inxhinierësh me përvojë në fushën e ndërtimit. Ajo që filloi si një kompani e vogël me fokus në rinovime, sot është shndërruar në një nga kompanitë më të besueshme në sektorin e ndërtimit në Shqipëri.
              </p>
              <p>
                Gjatë viteve kemi zgjeruar fushën e aktivitetit duke përfshirë ndërtimin e objekteve rezidenciale, industriale dhe komerciale, duke ruajtur gjithmonë vlerat tona themelore: cilësia, integriteti dhe përsosmëria.
              </p>
              <p>
                Sot, ekipi ynë prej më shumë se 120 profesionistësh të talentuar, duke përfshirë inxhinierë, arkitektë dhe punëtorë të kualifikuar, vazhdon t'i shërbejë me përkushtim klientëve tanë, duke sjellë inovacion dhe ekspertizë në çdo projekt.
              </p>
            </motion.div>

            {/* Key Milestones */}
            <div className="mt-8 space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center"
              >
                <div className="w-16 text-right font-bold text-gold">2010</div>
                <div className="ml-4 w-px h-4 bg-gold"></div>
                <div className="ml-4">Themelimi i AlbBuild Construction</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center"
              >
                <div className="w-16 text-right font-bold text-gold">2013</div>
                <div className="ml-4 w-px h-4 bg-gold"></div>
                <div className="ml-4">Kompletimi i projektit të parë të madh rezidencial</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex items-center"
              >
                <div className="w-16 text-right font-bold text-gold">2017</div>
                <div className="ml-4 w-px h-4 bg-gold"></div>
                <div className="ml-4">Zgjerimi në projektet industriale dhe komerciale</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex items-center"
              >
                <div className="w-16 text-right font-bold text-gold">2020</div>
                <div className="ml-4 w-px h-4 bg-gold"></div>
                <div className="ml-4">Implementimi i teknologjive të reja për ndërtim të qëndrueshëm</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="flex items-center"
              >
                <div className="w-16 text-right font-bold text-gold">2023</div>
                <div className="ml-4 w-px h-4 bg-gold"></div>
                <div className="ml-4">Arritja e mbi 100 projekteve të suksesshme</div>
              </motion.div>
            </div>
          </div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img 
              src="https://images.pexels.com/photos/585418/pexels-photo-585418.jpeg" 
              alt="AlbBuild History" 
              className="rounded-lg shadow-lg w-full h-auto object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-blue-industrial text-white py-6 px-8 rounded-lg shadow-lg hidden md:block">
              <div className="text-4xl font-bold">100+</div>
              <div className="font-medium">Projekte të Realizuara</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompanyHistory;