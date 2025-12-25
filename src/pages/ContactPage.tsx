import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/contact/ContactForm';
import ContactInfo from '../components/contact/ContactInfo';
import ContactMap from '../components/contact/ContactMap';

const ContactPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Kontakt - AlbBuild Construction';
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gray-900 text-white">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/327533/pexels-photo-327533.jpeg')`,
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Na Kontaktoni</h1>
            <div className="w-20 h-1 bg-gold mb-8"></div>
            <p className="text-lg text-gray-200 max-w-2xl">
              Jemi këtu për t'ju ndihmuar me çdo pyetje, kërkesë për ofertë, ose informacion shtesë për shërbimet tona. Na kontaktoni dhe do t'ju përgjigjem sa më shpejt.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            
            {/* Contact Info */}
            <div>
              <ContactInfo />
            </div>
          </div>
          
          {/* Map */}
          <div className="mt-16">
            <ContactMap />
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;