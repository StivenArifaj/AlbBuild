import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Lightbulb, 
  CheckSquare, 
  Users, 
  Leaf 
} from 'lucide-react';

interface ValueItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const ValueItem: React.FC<ValueItemProps> = ({ icon, title, description, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center p-6"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-industrial mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

const ValuesSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: <CheckSquare size={32} />,
      title: "Cilësia",
      description: "Angazhohemi për standarde të larta cilësie në çdo aspekt të punës sonë, nga materialet deri te zbatimi."
    },
    {
      icon: <Users size={32} />,
      title: "Bashkëpunimi",
      description: "Punojmë ngushtë me klientët, duke i përfshirë ata në çdo fazë të projektit për të siguruar rezultate optimale."
    },
    {
      icon: <Lightbulb size={32} />,
      title: "Inovacioni",
      description: "Kërkojmë vazhdimisht teknologji dhe metoda të reja për të përmirësuar proceset dhe rezultatet tona."
    },
    {
      icon: <Leaf size={32} />,
      title: "Qëndrueshmëria",
      description: "Integrojmë praktika të qëndrueshme në projektet tona për të minimizuar ndikimin mjedisor dhe për të kursyer energji."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">Vlerat Tona</h2>
          <p className="section-subtitle mx-auto">
            Vlerat tona udhëheqin çdo vendim dhe veprim që ndërmarrim. Ato janë themeli i kulturës sonë të kompanisë dhe qasjes ndaj punës.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <ValueItem
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;