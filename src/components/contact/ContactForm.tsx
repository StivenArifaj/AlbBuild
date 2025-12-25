import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  service: string;
}

const ContactForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    // Here you would typically send the data to your server or a third-party service
    alert('Mesazhi u dërgua me sukses! Do t\'ju kontaktojmë së shpejti.');
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-lg p-8"
    >
      <h3 className="text-2xl font-bold mb-6">Na Dërgoni një Mesazh</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Emri i Plotë *
            </label>
            <input
              type="text"
              id="name"
              className={`input-field ${errors.name ? 'border-red-500' : ''}`}
              {...register('name', { required: 'Emri është i detyrueshëm' })}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              type="email"
              id="email"
              className={`input-field ${errors.email ? 'border-red-500' : ''}`}
              {...register('email', { 
                required: 'Email-i është i detyrueshëm',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Adresa e email-it nuk është e vlefshme',
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Numri i Telefonit
            </label>
            <input
              type="tel"
              id="phone"
              className="input-field"
              {...register('phone')}
            />
          </div>
          
          <div>
            <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
              Shërbimi që ju Intereson
            </label>
            <select
              id="service"
              className="input-field"
              {...register('service')}
            >
              <option value="">Zgjidhni një shërbim</option>
              <option value="Ndërtim Banesash">Ndërtim Banesash</option>
              <option value="Objekte Industriale">Objekte Industriale</option>
              <option value="Rinovime">Rinovime</option>
              <option value="Këshillim Inxhinierik">Këshillim Inxhinierik</option>
              <option value="Mbikëqyrje Projekti">Mbikëqyrje Projekti</option>
              <option value="Tjetër">Tjetër</option>
            </select>
          </div>
        </div>
        
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
            Subjekti *
          </label>
          <input
            type="text"
            id="subject"
            className={`input-field ${errors.subject ? 'border-red-500' : ''}`}
            {...register('subject', { required: 'Subjekti është i detyrueshëm' })}
          />
          {errors.subject && (
            <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Mesazhi *
          </label>
          <textarea
            id="message"
            rows={5}
            className={`input-field ${errors.message ? 'border-red-500' : ''}`}
            {...register('message', { required: 'Mesazhi është i detyrueshëm' })}
          ></textarea>
          {errors.message && (
            <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
          )}
        </div>
        
        <div>
          <button
            type="submit"
            className="btn btn-primary w-full flex items-center justify-center"
          >
            Dërgo Mesazhin <Send size={18} className="ml-2" />
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default ContactForm;