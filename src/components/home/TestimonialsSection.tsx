import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  position: string;
  company: string;
}

const testimonials: TestimonialProps[] = [
  {
    quote: "AlbBuild realizoi projektin tonë familjar me cilësi të lartë dhe sipas afateve të përcaktuara. Komunikimi ishte i shkëlqyer dhe rezultati përfundimtar tejkaloi pritshmëritë tona.",
    author: "Artan Beqiri",
    position: "Pronar",
    company: "Shtëpi private, Durrës"
  },
  {
    quote: "Jam shumë i kënaqur me shërbimin profesional të AlbBuild. Ekipi punoi me saktësi, transparencë dhe vëmendje ndaj detajeve. Do t'i rekomandoja me kënaqësi.",
    author: "Elona Hoxha",
    position: "Drejtoreshë Ekzekutive",
    company: "EH Consulting"
  },
  {
    quote: "Rinovimi i objektit tonë u realizua me eficiencë të lartë dhe pa ndërprerje të aktivitetit të biznesit. AlbBuild tregoi profesionalizëm në çdo aspekt të projektit.",
    author: "Dritan Mati",
    position: "Menaxher",
    company: "MatiFashion"
  },
  {
    quote: "Bashkëpunimi me AlbBuild ishte zgjedhja më e mirë për projektin tonë industrial. Kanë njohuri të thellë teknike dhe zgjidhje kreative për çdo problem.",
    author: "Lediona Braho",
    position: "Pronare",
    company: "AgriPro Industries"
  }
];

const TestimonialCard: React.FC<TestimonialProps> = ({ quote, author, position, company }) => {
  return (
    <div className="px-4">
      <div className="bg-white rounded-lg shadow-md p-8 h-full">
        <Quote size={48} className="text-gold opacity-20 mb-4" />
        <p className="text-gray-700 mb-6 italic">{quote}</p>
        <div>
          <h4 className="font-semibold text-gray-900">{author}</h4>
          <p className="text-gray-600 text-sm">{position}, {company}</p>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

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
          <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">Çfarë Thonë Klientët Tanë</h2>
          <p className="section-subtitle mx-auto">
            Kënaqësia e klientëve është prioriteti ynë kryesor. Lexoni më poshtë disa nga opinionet e tyre për projektet tona.
          </p>
        </motion.div>

        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              position={testimonial.position}
              company={testimonial.company}
            />
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TestimonialsSection;