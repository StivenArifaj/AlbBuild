import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Home, ArrowLeft } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Faqja nuk u gjet - AlbBuild Construction';
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center py-20">
      <div className="container">
        <div className="max-w-lg mx-auto text-center">
          <AlertCircle size={80} className="text-blue-industrial mx-auto mb-6" />
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-4">Faqja nuk u gjet</h2>
          <p className="text-gray-600 mb-8">
            Faqja që po kërkoni nuk ekziston ose është zhvendosur.
            Ju lutemi kontrolloni URL-në ose kthehuni në faqen kryesore.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/" className="btn btn-primary inline-flex items-center justify-center">
              <Home size={18} className="mr-2" />
              Kthehu në Kryefaqe
            </Link>
            <button 
              onClick={() => window.history.back()} 
              className="btn btn-outline inline-flex items-center justify-center"
            >
              <ArrowLeft size={18} className="mr-2" />
              Kthehu Prapa
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;