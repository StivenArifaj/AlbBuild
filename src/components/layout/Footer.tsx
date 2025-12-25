import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HardHat, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Linkedin, 
  ChevronRight 
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <HardHat size={32} className="text-gold" />
              <span className="ml-2 text-xl font-bold font-montserrat">AlbBuild</span>
            </div>
            <p className="text-gray-400 mb-6">
              Ndërtojmë me Besim, Cilësi dhe Përkushtim që nga viti 2010.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-montserrat">Linqe të Shpejta</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Kryefaqja
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Rreth Nesh
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Shërbimet
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Projektet
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-montserrat">Shërbimet Tona</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Ndërtim Banesash
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Objekte Industriale
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Rinovime
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Konsulencë Inxhinierike
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-gold transition-colors flex items-center">
                  <ChevronRight size={16} className="mr-1" />
                  Mbikëqyrje Projekti
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-montserrat">Na Kontaktoni</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="text-gold mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  Rruga "Myslym Shyri", Nr. 42<br />
                  Tiranë, Shqipëri
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-gold mr-3 flex-shrink-0" />
                <a href="tel:+355691234567" className="text-gray-400 hover:text-gold transition-colors">
                  +355 69 123 4567
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-gold mr-3 flex-shrink-0" />
                <a href="mailto:info@AlbBuild.al" className="text-gray-400 hover:text-gold transition-colors">
                  info@AlbBuild.al
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-800 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AlbBuild Construction. Të gjitha të drejtat e rezervuara.
          </p>
          <div className="flex space-x-4 text-sm text-gray-400">
            <Link to="/privacy-policy" className="hover:text-gold transition-colors">
              Politika e Privatësisë
            </Link>
            <Link to="/terms" className="hover:text-gold transition-colors">
              Kushtet e Përdorimit
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;