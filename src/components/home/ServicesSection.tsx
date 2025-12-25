import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Building2, 
  Factory, 
  Hammer, 
  Users, 
  ArrowRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, delay }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: delay }}
      className="card p-6 hover:shadow-lg"
    >
      <div className="text-gold mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <Link to="/services" className="text-blue-industrial hover:text-blue-700 inline-flex items-center font-medium">
        Lexo më shumë <ArrowRight size={16} className="ml-1" />
      </Link>
    </motion.div>
  );
};

const ServicesSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 bg-gray-50">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">Shërbimet Tona</h2>
          <p className="section-subtitle mx-auto">
            Ofrojmë zgjidhje të plota në fushën e ndërtimit, duke kombinuar ekspertizën teknike me përkushtimin ndaj cilësisë.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ServiceCard
            icon={<Building2 size={48} />}
            title="Ndërtim Banesash"
            description="Realizojmë ndërtime cilësore për banesa individuale dhe kolektive, duke respektuar afatet dhe buxhetin."
            delay={0.1}
          />
          <ServiceCard
            icon={<Factory size={48} />}
            title="Objekte Industriale"
            description="Projektojmë dhe ndërtojmë objekte industriale funksionale dhe të qëndrueshme sipas standardeve më të larta."
            delay={0.2}
          />
          <ServiceCard
            icon={<Hammer size={48} />}
            title="Rinovime"
            description="Transformojmë dhe rijetësojmë hapësirat ekzistuese me rinovimet tona të plota ose të pjesshme."
            delay={0.3}
          />
          <ServiceCard
            icon={<Users size={48} />}
            title="Këshillim Inxhinierik"
            description="Ofrojmë ekspertizë teknike dhe këshillim profesional për projekte të çdo madhësie dhe kompleksiteti."
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;