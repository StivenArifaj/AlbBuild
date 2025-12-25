import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Linkedin, Facebook } from 'lucide-react';

interface TeamMemberProps {
  name: string;
  position: string;
  image: string;
  delay: number;
}

const teamMembers: TeamMemberProps[] = [
  {
    name: "Arben Maloku",
    position: "CEO & Themelues",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
    delay: 0.1
  },
  {
    name: "Elira Haxhiu",
    position: "Drejtoreshë Operacionale",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
    delay: 0.2
  },
  {
    name: "Besnik Hoxha",
    position: "Kryeinxhinier",
    image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg",
    delay: 0.3
  },
  {
    name: "Teuta Berisha",
    position: "Arkitekte Kryesore",
    image: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg",
    delay: 0.4
  }
];

const TeamMember: React.FC<TeamMemberProps> = ({ name, position, image, delay }) => {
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
      className="group"
    >
      <div className="relative overflow-hidden rounded-lg shadow-md">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-80 object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex space-x-3 mb-4">
              <a href="#" className="text-white hover:text-gold transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-white hover:text-gold transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="text-gray-600">{position}</p>
      </div>
    </motion.div>
  );
};

const TeamSection: React.FC = () => {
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
          <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">Ekipi Drejtues</h2>
          <p className="section-subtitle mx-auto">
            Profesionistët tanë të talentuar janë forca shtytëse pas çdo projekti të suksesshëm. Njihuni me ekipin që po transformon vizionet në realitet.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <TeamMember
              key={index}
              name={member.name}
              position={member.position}
              image={member.image}
              delay={member.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;