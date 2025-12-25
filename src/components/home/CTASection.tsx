import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const CTASection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg')`,
        }}
      >
        <div className="absolute inset-0 bg-blue-industrial/90"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Gati për të Nisur Projektin Tuaj të Radhës?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-gray-100">
            Na kontaktoni sot për një konsultë falas dhe një vlerësim të projektit tuaj. Ekipi ynë është gati t'ju ndihmojë të realizoni vizionin tuaj.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link 
              to="/contact" 
              className="btn btn-secondary px-8 py-3 text-base"
            >
              Na Kontaktoni
            </Link>
            <Link 
              to="/projects" 
              className="btn border-2 border-white text-white hover:bg-white hover:text-blue-industrial flex items-center justify-center"
            >
              Shiko Projektet <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;