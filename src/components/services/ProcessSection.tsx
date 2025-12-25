import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  delay: number;
}

const steps = [
  {
    number: 1,
    title: "Konsultimi Fillestar",
    description: "Takohemi për të diskutuar nevojat, idetë dhe objektivat e projektit tuaj."
  },
  {
    number: 2,
    title: "Planifikimi dhe Dizajni",
    description: "Zhvillojmë planin e detajuar të projektit, duke përfshirë vizatimet, specifikimet dhe buxhetin."
  },
  {
    number: 3,
    title: "Propozimi dhe Kontrata",
    description: "Paraqesim propozimin tonë të detajuar dhe pas miratimit, nënshkruajmë kontratën për fillimin e punimeve."
  },
  {
    number: 4,
    title: "Zbatimi i Projektit",
    description: "Ekipi ynë i specializuar fillon punën sipas planit të miratuar, duke respektuar çdo detaj."
  },
  {
    number: 5,
    title: "Kontrolli i Cilësisë",
    description: "Kryejmë inspektime të rregullta për të siguruar që çdo aspekt i punës plotëson standardet tona të larta."
  },
  {
    number: 6,
    title: "Dorëzimi",
    description: "Pas përfundimit, dorëzojmë projektin dhe sigurojmë që çdo gjë është sipas pritshmërive tuaja."
  }
];

const ProcessStep: React.FC<ProcessStepProps> = ({ number, title, description, delay }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay }}
      className="relative"
    >
      {/* Connecting Line */}
      {number < steps.length && (
        <div className="absolute top-10 left-10 w-full h-0.5 bg-gray-300 hidden md:block"></div>
      )}
      
      <div className="relative z-10 flex flex-col items-center text-center p-4">
        <div className="flex items-center justify-center w-20 h-20 bg-blue-industrial text-white rounded-full text-2xl font-bold mb-4">
          {number}
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
};

const ProcessSection: React.FC = () => {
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
          <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">Procesi Ynë i Punës</h2>
          <p className="section-subtitle mx-auto">
            Metodologjia jonë e strukturuar siguron transparencë, efikasitet dhe rezultate të qëndrueshme për çdo projekt.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              number={step.number}
              title={step.title}
              description={step.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;