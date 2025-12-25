import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already consented
    const hasConsented = localStorage.getItem('cookieConsent');
    
    if (!hasConsented) {
      // Show cookie consent after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'true');
    setIsVisible(false);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50 animate-fade-in">
      <div className="container py-4 px-4 mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0 md:mr-8">
            <p className="text-gray-800 text-sm">
              Kjo faqe përdor cookies për të përmirësuar eksperiencën tuaj. Duke vazhduar të përdorni faqen, ju pranoni përdorimin e cookies në përputhje me Politikën tonë të Privatësisë.
            </p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={handleAccept}
              className="btn btn-primary py-2 px-4 text-sm"
            >
              Pranoj
            </button>
            <button 
              onClick={handleClose}
              className="p-2 text-gray-500 hover:text-gray-700"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;