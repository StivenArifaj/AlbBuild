import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, HardHat } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClasses = ({ isActive }: { isActive: boolean }) => 
    `px-3 py-2 text-sm font-medium transition-colors duration-300 ${
      isActive 
        ? 'text-gold' 
        : isScrolled 
          ? 'text-gray-900 hover:text-gold' 
          : 'text-white hover:text-gold'
    }`;

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <HardHat size={32} className={isScrolled ? 'text-blue-industrial' : 'text-gold'} />
          <span className={`ml-2 text-xl font-bold font-montserrat ${
            isScrolled ? 'text-gray-900' : 'text-white'
          }`}>
            AlbBuild
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          <NavLink to="/" className={navLinkClasses}>Kryefaqja</NavLink>
          <NavLink to="/about" className={navLinkClasses}>Rreth Nesh</NavLink>
          <NavLink to="/services" className={navLinkClasses}>Shërbimet</NavLink>
          <NavLink to="/projects" className={navLinkClasses}>Projektet</NavLink>
          <NavLink to="/contact" className={navLinkClasses}>Kontakt</NavLink>
          <Link to="/contact" className={`btn ${isScrolled ? 'btn-primary' : 'btn-secondary'} ml-4`}>
            Kërko Ofertë
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X size={24} className={isScrolled ? 'text-gray-900' : 'text-white'} />
          ) : (
            <Menu size={24} className={isScrolled ? 'text-gray-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-white absolute w-full left-0 shadow-md transition-all duration-300 overflow-hidden ${
        isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="container py-4 flex flex-col space-y-4">
          <NavLink to="/" className="px-3 py-2 text-gray-900 hover:text-gold" onClick={toggleMenu}>Kryefaqja</NavLink>
          <NavLink to="/about" className="px-3 py-2 text-gray-900 hover:text-gold" onClick={toggleMenu}>Rreth Nesh</NavLink>
          <NavLink to="/services" className="px-3 py-2 text-gray-900 hover:text-gold" onClick={toggleMenu}>Shërbimet</NavLink>
          <NavLink to="/projects" className="px-3 py-2 text-gray-900 hover:text-gold" onClick={toggleMenu}>Projektet</NavLink>
          <NavLink to="/contact" className="px-3 py-2 text-gray-900 hover:text-gold" onClick={toggleMenu}>Kontakt</NavLink>
          <Link to="/contact" className="btn btn-primary w-full text-center" onClick={toggleMenu}>
            Kërko Ofertë
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;