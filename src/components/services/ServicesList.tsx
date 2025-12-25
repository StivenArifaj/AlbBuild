import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Building,
  Building2,
  Hammer,
  Lightbulb,
  HardHat,
  Ruler
} from 'lucide-react';

interface ServiceItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  image: string;
  reverse?: boolean;
  index: number;
}

const services = [
  {
    icon: <Building2 size={48} />,
    title: "Ndërtim Banesash",
    description: "Ndërtojmë banesa cilësore, nga shtëpi individuale deri te komplekse të mëdha banimi, me fokus në komoditet, funksionalitet dhe vlerë afatgjatë.",
    features: [
      "Ndërtim i shtëpive individuale",
      "Komplekse banimi shumëkatëshe",
      "Vila ekskluzive",
      "Ambiente të përbashkëta",
      "Sisteme inteligjente ndërtesash"
    ],
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
  },
  {
    icon: <Building size={48} />,
    title: "Objekte Industriale",
    description: "Projektojmë dhe ndërtojmë objekte industriale që plotësojnë nevojat specifike të biznesit tuaj, duke optimizuar hapësirën, funksionalitetin dhe efikasitetin.",
    features: [
      "Fabrika dhe uzina prodhuese",
      "Magazina dhe qendra logjistike",
      "Hapësira administrative industriale",
      "Sisteme të avancuara ventilimi",
      "Siguri dhe pajtueshmëri me standardet"
    ],
    image: "https://images.pexels.com/photos/1093323/pexels-photo-1093323.jpeg"
  },
  {
    icon: <Hammer size={48} />,
    title: "Rinovime",
    description: "Transformojmë hapësirat ekzistuese për t'i dhënë jetë të re ndërtesës suaj, duke përmirësuar funksionalitetin, efikasitetin energjetik dhe vlerën estetike.",
    features: [
      "Rinovime të plota dhe të pjesshme",
      "Përditësime për efikasitet energjetik",
      "Rimodelime kuzhine dhe banjo",
      "Zgjetime dhe ndryshime planimetrike",
      "Restaurime të ndërtesave historike"
    ],
    image: "https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg"
  },
  {
    icon: <Lightbulb size={48} />,
    title: "Këshillim Inxhinierik",
    description: "Ekipi ynë i inxhinierëve ofron ekspertizë të specializuar në çdo aspekt të projektit tuaj, duke siguruar zgjidhje optimale teknike dhe ekonomike.",
    features: [
      "Analiza strukturore",
      "Këshillim për sistemet MEP",
      "Efikasitet energjetik",
      "Konsulencë për materiale",
      "Vlerësim i projekteve ekzistuese"
    ],
    image: "https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg"
  },
  {
    icon: <HardHat size={48} />,
    title: "Mbikëqyrje Projekti",
    description: "Sigurojmë që projekti juaj të zbatohet sipas specifikimeve, standardeve dhe rregulloreve në fuqi, duke garantuar cilësi dhe respektim të afateve.",
    features: [
      "Mbikëqyrje ditore e kantierit",
      "Kontrolli i cilësisë",
      "Raportim i rregullt i progresit",
      "Koordinim i nënkontraktorëve",
      "Zgjidhje e shpejtë e problemeve"
    ],
    image: "https://www.pexels.com/photo/engineer-designing-theme-park-ride-3862373/"
  },
  {
    icon: <Ruler size={48} />,
    title: "Projektim Arkitektonik",
    description: "Krijojmë dizajne inovative dhe funksionale që pasqyrojnë nevojat, stilin dhe vizionin tuaj, duke kombinuar estetikën me zgjidhje praktike.",
    features: [
      "Projektim i personalizuar",
      "Planifikim hapësinor",
      "Dizajn i qëndrueshëm",
      "Vizualizime 3D",
      "Projektim për efikasitet energjetik"
    ],
    image: "https://images.pexels.com/photos/271667/pexels-photo-271667.jpeg"
  }
];

const ServiceItem: React.FC<ServiceItemProps> = ({ icon, title, description, features, image, reverse = false, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 items-center mb-16`}
    >
      {/* Image */}
      <div className="w-full lg:w-1/2">
        <div className="rounded-lg overflow-hidden shadow-lg">
          <img
            src={image}
            alt={title}
            className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
            style={{ maxHeight: '400px' }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2">
        <div className="flex items-center mb-4">
          <div className="text-gold mr-4">{icon}</div>
          <h3 className="text-2xl font-bold">{title}</h3>
        </div>
        <p className="text-gray-600 mb-6">{description}</p>

        <h4 className="font-semibold text-lg mb-3">Çfarë përfshin:</h4>
        <ul className="space-y-2 mb-6">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start">
              <span className="text-gold mr-2">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <a href="#" className="btn btn-primary">
          Më shumë detaje
        </a>
      </div>
    </motion.div>
  );
};

const ServicesList: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container">
        {services.map((service, index) => (
          <ServiceItem
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
            features={service.features}
            image={service.image}
            reverse={index % 2 !== 0}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};

export default ServicesList;