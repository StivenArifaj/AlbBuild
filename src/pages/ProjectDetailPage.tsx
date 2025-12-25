import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, User, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectDetail {
  id: string;
  title: string;
  category: string;
  location: string;
  year: number;
  client: string;
  duration: string;
  description: string;
  challenge: string;
  solution: string;
  results: string;
  features: string[];
  gallery: string[];
  mainImage: string;
}

const projectsData: ProjectDetail[] = [
  {
    id: "1",
    title: "Kompleks Banimi Panorama",
    category: "Banesa",
    location: "Tiranë",
    year: 2023,
    client: "Panorama Development",
    duration: "24 muaj",
    description: "Kompleksi i banimit 'Panorama' është një zhvillim modern rezidencial që kombinon komoditetin, elegancën dhe qëndrueshmërinë. I vendosur në një zonë strategjike të Tiranës, kompleksi përbëhet nga 120 apartamente të ndryshme dhe hapësira komerciale në katin përdhe.",
    challenge: "Sfida kryesore ishte integrimi i teknologjive të qëndrueshme dhe efikase të energjisë në një hapësirë urbane të kufizuar, duke ruajtur njëkohësisht estetikën moderne dhe funksionalitetin optimal për banorët.",
    solution: "Zbatuam një qasje të integruar projektimi që përfshinte panele diellore në çati, sistem të avancuar izolimi, dhe dritare me efikasitet të lartë energjetik. Hapësirat e përbashkëta u dizajnuan për të maksimizuar ndriçimin natyral dhe për të krijuar një ndjenjë komuniteti mes banorëve.",
    results: "Kompleksi 'Panorama' u bë shembull i ndërtimit të qëndrueshëm në Tiranë, duke arritur një certifikim të lartë për efikasitet energjetik. Të gjitha njësitë u shitën brenda 6 muajve nga përfundimi, duke treguar popullaritetin dhe suksesin e projektit.",
    features: [
      "120 apartamente me 1-3 dhoma gjumi",
      "Hapësira të gjelbëruara dhe zona lojërash",
      "Parking nëntokësor me 150 vende",
      "Sistem i avancuar sigurie",
      "Panele diellore dhe sisteme efikase energjie",
      "Dyqane dhe kafene në katin përdhe"
    ],
    gallery: [
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
      "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg",
      "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg",
      "https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg"
    ],
    mainImage: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
  },
  {
    id: "2",
    title: "Qendër Tregtare 'Adriatik'",
    category: "Komerciale",
    location: "Durrës",
    year: 2022,
    client: "Adriatik Invest",
    duration: "30 muaj",
    description: "Qendra Tregtare 'Adriatik' është një destinacion kryesor për blerje dhe argëtim në qytetin bregdetar të Durrësit. Me një sipërfaqe totale prej 45,000 m², kjo qendër moderne ofron një përzierje të dyqaneve të markave të njohura, restoranteve, dhe hapësirave argëtuese.",
    challenge: "Projekti paraqiste sfida të konsiderueshme për shkak të vendndodhjes së tij bregdetare, që kërkonte zgjidhje të veçanta për rezistencën ndaj kushteve të motit dhe ndikimeve të kripës së detit. Gjithashtu, duhej të sigurojmë që ndërtesa të integrohej harmonishëm me peizazhin bregdetar.",
    solution: "Përdorëm materiale të rezistueshme ndaj korrozionit dhe teknologji ndërtimi të specializuara për zonat bregdetare. Dizajni i fasadës përfshiu elemente të transparencës për të maksimizuar pamjet e detit, ndërsa struktura u projektua për të rezistuar ndaj erërave të forta dhe ndikimeve të tjera mjedisore.",
    results: "Qendra Adriatik u bë shpejt një atraksion kryesor për banorët lokalë dhe turistët, duke tërhequr mbi 5 milionë vizitorë në vitin e parë të operimit. Projekti gjithashtu fitoi një çmim për dizajn të qëndrueshëm dhe integrim me mjedisin bregdetar.",
    features: [
      "120 njësi tregtare dhe restorantet",
      "Kinema me 8 salla",
      "Parking me 1200 vende",
      "Zonë argëtimi për fëmijë",
      "Terrasë panoramike me pamje nga deti",
      "Sisteme të avancuara për kursim energjie"
    ],
    gallery: [
      "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg",
      "https://images.pexels.com/photos/1579739/pexels-photo-1579739.jpeg",
      "https://images.pexels.com/photos/2610756/pexels-photo-2610756.jpeg",
      "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg"
    ],
    mainImage: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg"
  },
  {
    id: "3",
    title: "Fabrika e Prodhimit 'Teknika'",
    category: "Industriale",
    location: "Fier",
    year: 2021,
    client: "Teknika Industries",
    duration: "18 muaj",
    description: "Fabrika e Prodhimit 'Teknika' është një objekt industrial modern i specializuar në prodhimin e komponentëve elektronikë. Me një sipërfaqe prej 12,000 m², objekti kombinon hapësirat e prodhimit, magazinimit dhe zyrat administrative në një kompleks të integruar.",
    challenge: "Projekti kërkonte krijimin e një mjedisi të kontrolluar me standarde të rrepta për pastërtinë dhe kontrollin e temperaturës për proceset e prodhimit, duke balancuar njëkohësisht nevojat për efikasitet operacional dhe qëndrueshmëri mjedisore.",
    solution: "Implementuam sisteme të avancuara HVAC me filtra specialë për të siguruar një mjedis me kontroll të rreptë të pluhurit dhe temperaturës. Dizajni i objektit u zhvillua me fokus në efikasitetin e energjisë, duke përfshirë ndriçim LED, izolim të përmirësuar dhe sisteme të rikuperimit të nxehtësisë.",
    results: "Fabrika 'Teknika' arriti standardet e kërkuara të industrisë për mjediset e prodhimit të komponentëve elektronikë dhe reduktoi kostot e energjisë me 30% krahasuar me objektet e ngjashme. Objekti i ri lejoi kompaninë të rrisë kapacitetin e prodhimit me 50% dhe të përmirësojë cilësinë e produkteve.",
    features: [
      "Zona prodhimi me kontroll të rreptë të mjedisit",
      "Magazina automatike me sistem modern inventari",
      "Laborator testimi me pajisje të avancuara",
      "Zona administrative dhe zyra",
      "Kantinë për punonjësit",
      "Sisteme të avancuara të sigurisë dhe monitorimit"
    ],
    gallery: [
      "https://images.pexels.com/photos/1093323/pexels-photo-1093323.jpeg",
      "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg",
      "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg",
      "https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg"
    ],
    mainImage: "https://images.pexels.com/photos/1093323/pexels-photo-1093323.jpeg"
  },
  {
    id: "4",
    title: "Rinovim i Hotelit 'Delfini'",
    category: "Rinovime",
    location: "Vlorë",
    year: 2023,
    client: "Delfini Resort Group",
    duration: "12 muaj",
    description: "Rinovimi i Hotelit 'Delfini' përfshinte transformimin e plotë të një hoteli ekzistues bregdetar me 30 vjet histori në një destinacion modern luksoz. Projekti mbuloi rinovimin e 80 dhomave, restoranteve, zonave të përbashkëta dhe ameniteteve të jashtme.",
    challenge: "Sfida kryesore ishte ruajtja e karakterit historik dhe identitetit të hotelit, ndërsa përditësohej infrastruktura dhe dizajni për të plotësuar pritshmëritë e larta të turistëve modernë. Gjithashtu, punimet duhej të realizoheshin në një periudhë të shkurtër jashtë sezonit turistik.",
    solution: "Zbatuam një qasje të fazuar që lejonte rinovimin e plotë brenda afatit të ngushtë. Dizajni i ri respektoi elementet tradicionale të hotelit, duke i kombinuar ato me materiale moderne dhe teknologji të avancuara. Infrastruktura u përditësua plotësisht, duke përfshirë sistemet elektrike, hidraulike dhe HVAC.",
    results: "Hoteli 'Delfini' i rinovuar u rihap me sukses për sezonin turistik dhe u prit shumë mirë nga klientët dhe kritikët e industrisë. Vlerësimi mesatar i kënaqësisë së klientëve u rrit me 35%, dhe hoteli arriti të rrisë çmimin mesatar të dhomave me 40%, duke përmirësuar ndjeshëm përfitueshmërinë.",
    features: [
      "80 dhoma dhe suita të rinovuara plotësisht",
      "Restorant panoramik me pamje nga deti",
      "Spa dhe qendër fitnesi moderne",
      "Pishinë e jashtme e ridizajnuar",
      "Bar në çati me pamje panoramike",
      "Sisteme të reja energjitike efikase"
    ],
    gallery: [
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
      "https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg",
      "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg",
      "https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg"
    ],
    mainImage: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"
  }
];

const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const fetchProject = () => {
      setLoading(true);
      const foundProject = projectsData.find(p => p.id === id);
      
      setTimeout(() => {
        setProject(foundProject || null);
        setLoading(false);
      }, 500);
    };

    fetchProject();
  }, [id]);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} - AlbBuild Construction`;
    } else {
      document.title = 'Projekt Detaje - AlbBuild Construction';
    }
  }, [project]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-industrial border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Projekti nuk u gjet</h2>
        <p className="mb-6">Na vjen keq, projekti që po kërkoni nuk ekziston ose është hequr.</p>
        <Link to="/projects" className="btn btn-primary">
          Kthehu te Projektet
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gray-900 text-white">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${project.mainImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50"></div>
        </div>

        {/* Content */}
        <div className="container relative z-10">
          <Link to="/projects" className="inline-flex items-center text-white hover:text-gold mb-6 transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            Kthehu te Projektet
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-gold text-gray-900 px-3 py-1 rounded-full text-sm mb-4">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{project.title}</h1>
            <div className="flex flex-wrap gap-6 text-gray-200">
              <div className="flex items-center">
                <MapPin size={18} className="mr-2 text-gold" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center">
                <Calendar size={18} className="mr-2 text-gold" />
                <span>{project.year}</span>
              </div>
              <div className="flex items-center">
                <User size={18} className="mr-2 text-gold" />
                <span>{project.client}</span>
              </div>
              <div className="flex items-center">
                <Clock size={18} className="mr-2 text-gold" />
                <span>Kohëzgjatja: {project.duration}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold mb-4">Përshkrimi i Projektit</h2>
                <p className="text-gray-700 mb-8">{project.description}</p>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">Sfida</h3>
                  <p className="text-gray-700">{project.challenge}</p>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">Zgjidhja</h3>
                  <p className="text-gray-700">{project.solution}</p>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">Rezultatet</h3>
                  <p className="text-gray-700">{project.results}</p>
                </div>
              </motion.div>

              {/* Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-12"
              >
                <h2 className="text-2xl font-bold mb-6">Galeria e Projektit</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.gallery.map((image, index) => (
                    <div key={index} className="rounded-lg overflow-hidden shadow-md">
                      <img 
                        src={image} 
                        alt={`${project.title} - Imazhi ${index + 1}`} 
                        className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-gray-50 p-6 rounded-lg shadow-md sticky top-24"
              >
                <h3 className="text-xl font-semibold mb-4">Detaje Projekti</h3>
                
                <ul className="space-y-4 mb-8">
                  <li className="flex">
                    <span className="text-gray-600 w-1/3">Kategoria:</span>
                    <span className="font-medium">{project.category}</span>
                  </li>
                  <li className="flex">
                    <span className="text-gray-600 w-1/3">Vendndodhja:</span>
                    <span className="font-medium">{project.location}</span>
                  </li>
                  <li className="flex">
                    <span className="text-gray-600 w-1/3">Viti:</span>
                    <span className="font-medium">{project.year}</span>
                  </li>
                  <li className="flex">
                    <span className="text-gray-600 w-1/3">Klienti:</span>
                    <span className="font-medium">{project.client}</span>
                  </li>
                  <li className="flex">
                    <span className="text-gray-600 w-1/3">Kohëzgjatja:</span>
                    <span className="font-medium">{project.duration}</span>
                  </li>
                </ul>

                <h3 className="text-lg font-semibold mb-3">Karakteristikat Kryesore</h3>
                <ul className="space-y-2 mb-8">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <ChevronRight size={18} className="text-gold mr-2 mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" className="btn btn-primary w-full text-center">
                  Kërko një Projekt të Ngjashëm
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Section would go here */}
    </>
  );
};

export default ProjectDetailPage;