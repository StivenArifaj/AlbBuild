import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Instagram, 
  Linkedin 
} from 'lucide-react';

const ContactInfo: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-blue-industrial text-white rounded-lg shadow-lg p-8 h-full"
    >
      <h3 className="text-2xl font-bold mb-6">Informacione Kontakti</h3>
      
      <div className="space-y-6">
        <div className="flex items-start">
          <MapPin size={24} className="text-gold mr-4 mt-1" />
          <div>
            <h4 className="font-semibold mb-1">Adresa</h4>
            <p>
              Rruga "Myslym Shyri", Nr. 42<br />
              Tiranë, Shqipëri
            </p>
          </div>
        </div>
        
        <div className="flex items-start">
          <Phone size={24} className="text-gold mr-4 mt-1" />
          <div>
            <h4 className="font-semibold mb-1">Telefon</h4>
            <p>+355 69 123 4567</p>
            <p>+355 42 345 678</p>
          </div>
        </div>
        
        <div className="flex items-start">
          <Mail size={24} className="text-gold mr-4 mt-1" />
          <div>
            <h4 className="font-semibold mb-1">Email</h4>
            <p>info@AlbBuild.al</p>
            <p>oferta@AlbBuild.al</p>
          </div>
        </div>
        
        <div className="flex items-start">
          <Clock size={24} className="text-gold mr-4 mt-1" />
          <div>
            <h4 className="font-semibold mb-1">Orari i Punës</h4>
            <p>E Hënë - E Premte: 08:00 - 17:00</p>
            <p>E Shtunë: 09:00 - 13:00</p>
            <p>E Dielë: Mbyllur</p>
          </div>
        </div>
      </div>
      
      <div className="mt-8">
        <h4 className="font-semibold mb-3">Na Ndiqni</h4>
        <div className="flex space-x-4">
          <a href="#" className="text-white hover:text-gold transition-colors" aria-label="Facebook">
            <Facebook size={24} />
          </a>
          <a href="#" className="text-white hover:text-gold transition-colors" aria-label="Instagram">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-white hover:text-gold transition-colors" aria-label="LinkedIn">
            <Linkedin size={24} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactInfo;