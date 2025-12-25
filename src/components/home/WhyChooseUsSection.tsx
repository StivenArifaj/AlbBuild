import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  CheckCircle, 
  Clock, 
  Shield, 
  Award, 
  Zap 
} from 'lucide-react';

interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, title, description, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-start"
    >
      <div className="text-gold mr-4 mt-1">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
};

const WhyChooseUsSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: <Shield size={28} />,
      title: "Cilësi e Garantuar",
      description: "Çdo projekt realizohet me materiale cilësore dhe punë të kualifikuar për rezultate që zgjasin."
    },
    {
      icon: <Clock size={28} />,
      title: "Afate të Respektuara",
      description: "Jemi të përkushtuar ndaj planifikimit të saktë dhe respektimit të afateve të projektit."
    },
    {
      icon: <Award size={28} />,
      title: "Eksperiencë 15+ Vjeçare",
      description: "Me përvojë të gjatë në treg, kemi zhvilluar ekspertizë në shumë lloje projektesh ndërtimi."
    },
    {
      icon: <CheckCircle size={28} />,
      title: "Projekte të Certifikuara",
      description: "Të gjitha projektet tona ndjekin standardet evropiane të sigurisë dhe cilësisë."
    },
    {
      icon: <Zap size={28} />,
      title: "Efikasitet Energjetik",
      description: "Implementojmë zgjidhje të qëndrueshme që kursejnë energji dhe respektojnë mjedisin."
    }
  ];

  return (
    <section className="py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg" 
                alt="Construction professionals" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
                style={{ maxHeight: '600px' }}
              />
              <div className="absolute -bottom-6 -right-6 bg-gold text-gray-900 py-6 px-8 rounded-lg shadow-lg hidden md:block">
                <div className="text-4xl font-bold">15+</div>
                <div className="font-medium">Vite Eksperiencë</div>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="section-title">Pse të na Zgjidhni</h2>
              <p className="section-subtitle">
                AlbBuild është një partner i besueshëm që ndërthur ekspertizën teknike me përkushtimin ndaj klientit. Çdo projekt trajtohet me vëmendje dhe profesionalizëm.
              </p>
            </motion.div>

            <div className="space-y-8 mt-8">
              {features.map((feature, index) => (
                <FeatureItem
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;