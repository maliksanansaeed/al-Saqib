import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Search, 
  ArrowRight, 
  Star, 
  Compass, 
  Users, 
  Plane, 
  Play, 
  ChevronRight, 
  Clock, 
  Globe2, 
  Shield,
  HelpCircle,
  MessageSquare,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';
import { getSettings } from '../../lib/storage';

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [activeService, setActiveService] = useState(0);
  const [sections, setSections] = useState<any[]>([]);

  useEffect(() => {
    const fetchSections = async () => {
      const settings = await getSettings();
      if (settings['homepage_sections']) {
        setSections(settings['homepage_sections']);
      }
    };
    fetchSections();
  }, []);

  // Standard fallback sections in case settings are empty
  const defaultServices = [
    { 
      id: '01', 
      title: 'Premium Umrah', 
      subtitle: 'Spiritual Journeys',
      desc: 'Embark on a soul-enriching journey with our 5-star Haram-view accommodations, VIP transport, and dedicated ground concierge.', 
      img: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=2000&auto=format&fit=crop'
    },
    { 
      id: '02', 
      title: 'Luxury Tours', 
      subtitle: 'Curated Escapes',
      desc: 'Exclusive access to the world\'s most breathtaking destinations. Private villas, helicopter transfers, and bespoke itineraries.', 
      img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2000&auto=format&fit=crop'
    },
    { 
      id: '03', 
      title: 'Private Aviation', 
      subtitle: 'First Class & Charters',
      desc: 'Seamless global connectivity. Fly in absolute comfort with premium commercial airlines or book a private charter.', 
      img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop'
    },
    { 
      id: '04', 
      title: 'Global Visas', 
      subtitle: 'Concierge Services',
      desc: 'Expedited processing for Visit, Work, and Student visas. We handle the bureaucracy so you can focus on the destination.', 
      img: 'https://images.unsplash.com/photo-1554224155-6726b3e48079?q=80&w=2000&auto=format&fit=crop'
    }
  ];

  // If sections are not loaded or empty, render standard hardcoded page
  const hasCustomSections = sections && sections.length > 0;

  if (!hasCustomSections) {
    return (
      <div className="w-full bg-navy-950 overflow-hidden" ref={containerRef}>
        
        {/* 1. Ultra-Premium Hero Section */}
        <section className="relative min-h-screen xl:h-screen w-full flex flex-col justify-between pt-24 pb-0 overflow-hidden">
          <motion.div 
            style={{ y, opacity }}
            className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          >
            <div className="absolute inset-0 bg-navy-950/40 z-10" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-transparent to-navy-950 z-20" />
            <img 
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2940&auto=format&fit=crop" 
              alt="Hero Background" 
              className="w-full h-full object-cover filter contrast-125 saturate-110"
            />
          </motion.div>

          <div className="absolute inset-0 z-20 pointer-events-none hidden xl:block">
            <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/10" />
            <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/10" />
            <div className="absolute bottom-32 left-0 right-0 h-[1px] bg-white/10" />
          </div>

          <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-30 w-full flex-1 flex flex-col justify-center py-12 xl:py-20">
            <div className="flex flex-col items-start max-w-5xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="flex items-center gap-4 mb-6 md:mb-8"
              >
                <div className="w-12 h-[1px] bg-orange-500" />
                <span className="text-orange-400 font-sans tracking-[0.4em] text-[10px] md:text-xs uppercase font-bold">
                  Beyond Boundaries
                </span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem] font-serif text-white leading-[0.95] tracking-tight mb-6 md:mb-8"
              >
                Masterpieces <br />
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-gold-400">Of Travel.</span>
              </motion.h1>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="flex flex-col sm:flex-row gap-6 lg:gap-8 items-start sm:items-center w-full justify-between"
              >
                <p className="text-white/60 text-base md:text-lg lg:text-xl font-light max-w-xl leading-relaxed">
                  Elevating your journey with world-class aviation, exclusive retreats, and deeply spiritual Umrah experiences.
                </p>
                
                <Link to="/services" className="relative overflow-hidden group bg-transparent border border-white/20 hover:border-orange-500 text-white px-8 py-4 rounded-full font-sans text-xs tracking-widest uppercase transition-all duration-500 flex-shrink-0">
                  <span className="relative z-10 flex items-center gap-3">
                    Start Your Journey <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
                  </span>
                  <div className="absolute inset-0 h-full w-0 bg-orange-500 transition-all duration-500 ease-out group-hover:w-full z-0" />
                </Link>
              </motion.div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="w-full z-40 bg-navy-950/90 backdrop-blur-2xl border-t border-white/10 py-6 relative"
          >
            <div className="container mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-wrap md:flex-nowrap w-full md:w-auto gap-6 md:gap-8">
                <div className="flex-1 min-w-[120px] cursor-pointer group" onClick={() => window.location.href = '/services'}>
                  <span className="block text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1 group-hover:text-orange-400 transition-colors">Destination</span>
                  <span className="text-white font-medium text-sm md:text-base">Where are you going?</span>
                </div>
                <div className="w-[1px] h-10 bg-white/10 hidden md:block" />
                <div className="flex-1 min-w-[120px] cursor-pointer group" onClick={() => window.location.href = '/services'}>
                  <span className="block text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1 group-hover:text-orange-400 transition-colors">Dates</span>
                  <span className="text-white font-medium text-sm md:text-base">Add dates</span>
                </div>
                <div className="w-[1px] h-10 bg-white/10 hidden md:block" />
                <div className="flex-1 min-w-[120px] cursor-pointer group" onClick={() => window.location.href = '/services'}>
                  <span className="block text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1 group-hover:text-orange-400 transition-colors">Guests</span>
                  <span className="text-white font-medium text-sm md:text-base">2 Guests</span>
                </div>
              </div>
              
              <Link to="/services" className="w-full md:w-auto bg-white text-navy-950 hover:bg-orange-500 hover:text-white px-10 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3">
                <Search className="w-4 h-4" /> Discover
              </Link>
            </div>
          </motion.div>
        </section>

        {/* 2. Expanding Accordion Services */}
        <section className="py-20 md:py-24 lg:py-28 bg-navy-950 relative border-t border-white/5 z-20">
          <div className="container mx-auto px-6 md:px-12 mb-16">
            <div className="flex items-center gap-4 mb-4">
              <span className="w-2 h-2 bg-orange-500 rounded-full" />
              <span className="text-white/60 font-sans tracking-[0.2em] text-xs uppercase">Our Expertise</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-white">
              Curated <span className="italic text-white/50">Experiences</span>
            </h2>
          </div>

          <div className="w-full h-[800px] md:h-[600px] flex flex-col md:flex-row overflow-hidden">
            {defaultServices.map((service, index) => {
              const isActive = activeService === index;
              return (
                <div
                  key={service.id}
                  className={`relative h-full cursor-pointer transition-all duration-700 ease-[0.16,1,0.3,1] ${isActive ? 'md:flex-[3] flex-[2]' : 'md:flex-1 flex-1'}`}
                  onClick={() => setActiveService(index)}
                  onMouseEnter={() => setActiveService(index)}
                >
                  <div className="absolute inset-0 overflow-hidden">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-full object-cover filter grayscale-[20%]"
                    />
                    <div className={`absolute inset-0 transition-opacity duration-700 ${isActive ? 'bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent' : 'bg-navy-950/60'}`} />
                  </div>

                  <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end">
                    <div className="flex items-baseline gap-4 mb-4">
                      <span className="text-orange-500 font-serif text-xl md:text-3xl">{service.id}</span>
                      <h3 className="text-white font-serif text-2xl md:text-4xl">{service.title}</h3>
                    </div>
                    
                    <div className={`overflow-hidden transition-all duration-700 ease-[0.16,1,0.3,1] ${isActive ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <span className="text-gold-400 font-sans tracking-widest text-[10px] uppercase block mb-4">
                        {service.subtitle}
                      </span>
                      <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-md mb-8">
                        {service.desc}
                      </p>
                      <Link to={service.title.includes('Umrah') ? '/umrah' : service.title.includes('Visa') ? '/visa' : '/services'} className="flex items-center gap-3 text-white font-sans text-xs tracking-widest uppercase hover:text-orange-400 transition-colors group">
                        Explore {service.title} 
                        <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-orange-400 transition-colors">
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Link>
                    </div>
                  </div>

                  <div className={`absolute inset-0 items-center justify-center hidden md:flex transition-opacity duration-500 ${isActive ? 'opacity-0' : 'opacity-100'}`}>
                    <span className="text-white font-serif text-3xl -rotate-90 whitespace-nowrap opacity-50 tracking-wide">
                      {service.title}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* 3. Featured Destinations */}
        <section className="py-20 md:py-24 lg:py-28 bg-navy-900 relative">
          <div className="container mx-auto px-6 md:px-12 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div>
                <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
                  Trending <br /> <span className="text-white/40 italic">Destinations</span>
                </h2>
              </div>
              <div>
                <Link to="/destinations" className="flex items-center gap-4 text-white hover:text-orange-400 transition-colors group">
                  <span className="font-sans text-xs tracking-[0.2em] uppercase">View The Collection</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              <Link to="/destinations" className="block md:col-span-8">
                <div className="group relative rounded-3xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-[600px] cursor-pointer w-full">
                  <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2000&auto=format&fit=crop" alt="Dubai" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-80" />
                  
                  <div className="absolute bottom-0 left-0 p-10 md:p-16">
                    <div className="flex items-center gap-3 mb-4">
                      <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                      <span className="text-white font-bold tracking-widest">4.9</span>
                      <span className="text-white/60 text-xs uppercase tracking-widest ml-4 border-l border-white/20 pl-4">Luxury Tour</span>
                    </div>
                    <h3 className="text-5xl md:text-7xl font-serif text-white mb-6">Dubai, UAE</h3>
                    <div className="flex items-center gap-6">
                      <div>
                        <span className="text-white/50 text-[10px] uppercase tracking-widest block mb-1">Starting From</span>
                        <span className="text-2xl font-serif text-orange-400">$899</span>
                      </div>
                      <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:bg-orange-500 group-hover:border-orange-500 transition-all duration-300">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="md:col-span-4 flex flex-col gap-8 md:gap-12">
                <Link to="/umrah" className="block w-full">
                  <div className="group relative rounded-3xl overflow-hidden aspect-square cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1000&auto=format&fit=crop" alt="Mecca" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent opacity-80" />
                    <div className="absolute bottom-0 left-0 p-8">
                      <span className="text-gold-400 text-[10px] uppercase tracking-widest mb-2 block">Premium Umrah</span>
                      <h3 className="text-3xl font-serif text-white mb-2">Mecca, KSA</h3>
                      <span className="text-white/80 font-serif">$1299</span>
                    </div>
                  </div>
                </Link>

                <Link to="/destinations" className="block w-full">
                  <div className="group relative rounded-3xl overflow-hidden aspect-square cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1000&auto=format&fit=crop" alt="Istanbul" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent opacity-80" />
                    <div className="absolute bottom-0 left-0 p-8">
                      <span className="text-orange-400 text-[10px] uppercase tracking-widest mb-2 block">Historical Tour</span>
                      <h3 className="text-3xl font-serif text-white mb-2">Istanbul, TR</h3>
                      <span className="text-white/80 font-serif">$699</span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. The Al-Saqib Difference */}
        <section className="py-20 md:py-24 bg-navy-950 border-t border-white/5 relative">
          <div className="container mx-auto px-6 md:px-12 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-[1px] bg-orange-500" />
                  <span className="text-orange-400 font-sans tracking-[0.4em] text-[10px] md:text-xs uppercase font-bold">
                    The Al-Saqib Standard
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-8">
                  Excellence is not an act, <br /> <span className="text-white/40 italic">but a habit.</span>
                </h2>
                <p className="text-white/60 text-lg leading-relaxed mb-12">
                  With over a decade of serving discerning travelers, we have perfected the art of the seamless journey. Our relationships with global hospitality leaders ensure you receive preferential treatment wherever you go.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div>
                    <Globe2 className="w-8 h-8 text-orange-500 mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">Global Network</h4>
                    <p className="text-white/50 text-sm">Direct partnerships with world's finest airlines and hoteliers.</p>
                  </div>
                  <div>
                    <Shield className="w-8 h-8 text-orange-500 mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">Absolute Discretion</h4>
                    <p className="text-white/50 text-sm">Your privacy and security are our highest priority.</p>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto lg:mr-0">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent rounded-[2rem] blur-2xl" />
                <img 
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop" 
                  alt="Luxury Hotel" 
                  className="w-full h-full object-cover rounded-[2rem] relative z-10 border border-white/10"
                />
                <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl border border-white/20 z-20 backdrop-blur-xl">
                  <p className="text-4xl font-serif text-white mb-1">15+</p>
                  <p className="text-orange-400 text-xs uppercase tracking-widest font-bold">Years of Trust</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CTA Banner */}
        <section className="py-0 relative">
          <div className="h-[600px] w-full relative overflow-hidden flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2940&auto=format&fit=crop" 
              alt="Clouds" 
              className="absolute inset-0 w-full h-full object-cover filter brightness-50"
            />
            <div className="absolute inset-0 bg-navy-950/40 mix-blend-multiply" />
            
            <div className="relative z-10 text-center px-6">
              <h2 className="text-5xl md:text-7xl font-serif text-white mb-8">
                Your Next Chapter <br /> <span className="italic text-orange-400">Awaits</span>
              </h2>
              <Link to="/services" className="inline-block bg-white text-navy-950 hover:bg-orange-500 hover:text-white px-12 py-5 rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-2xl hover:scale-105">
                Contact Our Advisors
              </Link>
            </div>
          </div>
        </section>

      </div>
    );
  }

  // Dynamic Content Renderers
  return (
    <div className="w-full bg-navy-950 overflow-hidden" ref={containerRef}>
      {sections.filter(s => s.visible).map((sec, index) => {
        switch (sec.type) {
          case 'hero':
            return (
              <section key={sec.id} className="relative min-h-screen xl:h-screen w-full flex flex-col justify-between pt-24 pb-0 overflow-hidden">
                <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
                  <div className="absolute inset-0 bg-navy-950/40 z-10" />
                  <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-transparent to-navy-950 z-20" />
                  <img 
                    src={sec.content.bgImage} 
                    alt="Hero Background" 
                    className="w-full h-full object-cover filter contrast-125 saturate-110 animate-fade-in"
                  />
                </div>

                <div className="absolute inset-0 z-20 pointer-events-none hidden xl:block">
                  <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/10" />
                  <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/10" />
                  <div className="absolute bottom-32 left-0 right-0 h-[1px] bg-white/10" />
                </div>

                <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-30 w-full flex-1 flex flex-col justify-center py-12 xl:py-20">
                  <div className="flex flex-col items-start max-w-5xl">
                    <div className="flex items-center gap-4 mb-6 md:mb-8">
                      <div className="w-12 h-[1px] bg-orange-500" />
                      <span className="text-orange-400 font-sans tracking-[0.4em] text-[10px] md:text-xs uppercase font-bold">
                        {sec.content.subtitle}
                      </span>
                    </div>
                    
                    <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem] font-serif text-white leading-[0.95] tracking-tight mb-6 md:mb-8">
                      {sec.content.title} <br />
                      <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-gold-400">
                        {sec.content.tagline}
                      </span>
                    </h1>
                    
                    <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 items-start sm:items-center w-full justify-between">
                      <p className="text-white/60 text-base md:text-lg lg:text-xl font-light max-w-xl leading-relaxed">
                        {sec.content.desc}
                      </p>
                      
                      <Link to="/services" className="relative overflow-hidden group bg-transparent border border-white/20 hover:border-orange-500 text-white px-8 py-4 rounded-full font-sans text-xs tracking-widest uppercase transition-all duration-500 flex-shrink-0">
                        <span className="relative z-10 flex items-center gap-3">
                          {sec.content.buttonText} <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
                        </span>
                        <div className="absolute inset-0 h-full w-0 bg-orange-500 transition-all duration-500 ease-out group-hover:w-full z-0" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Bottom Search Bar */}
                <div className="w-full z-40 bg-navy-950/90 backdrop-blur-2xl border-t border-white/10 py-6 relative">
                  <div className="container mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex flex-wrap md:flex-nowrap w-full md:w-auto gap-6 md:gap-8">
                      <div className="flex-1 min-w-[120px] cursor-pointer group" onClick={() => window.location.href = '/services'}>
                        <span className="block text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1 group-hover:text-orange-400 transition-colors">Destination</span>
                        <span className="text-white font-medium text-sm md:text-base">Where are you going?</span>
                      </div>
                      <div className="w-[1px] h-10 bg-white/10 hidden md:block" />
                      <div className="flex-1 min-w-[120px] cursor-pointer group" onClick={() => window.location.href = '/services'}>
                        <span className="block text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1 group-hover:text-orange-400 transition-colors">Dates</span>
                        <span className="text-white font-medium text-sm md:text-base">Add dates</span>
                      </div>
                      <div className="w-[1px] h-10 bg-white/10 hidden md:block" />
                      <div className="flex-1 min-w-[120px] cursor-pointer group" onClick={() => window.location.href = '/services'}>
                        <span className="block text-[10px] text-white/40 tracking-[0.2em] uppercase mb-1 group-hover:text-orange-400 transition-colors">Guests</span>
                        <span className="text-white font-medium text-sm md:text-base">2 Guests</span>
                      </div>
                    </div>
                    
                    <Link to="/services" className="w-full md:w-auto bg-white text-navy-950 hover:bg-orange-500 hover:text-white px-10 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3">
                      <Search className="w-4 h-4" /> Discover
                    </Link>
                  </div>
                </div>
              </section>
            );

          case 'expertise':
            return (
              <section key={sec.id} className="py-20 md:py-24 bg-navy-950 relative border-t border-white/5 z-20">
                <div className="container mx-auto px-6 md:px-12 mb-16">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span className="text-white/60 font-sans tracking-[0.2em] text-xs uppercase">{sec.content.subtitle}</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-serif text-white">
                    {sec.content.title}
                  </h2>
                </div>

                <div className="w-full h-[800px] md:h-[600px] flex flex-col md:flex-row overflow-hidden">
                  {sec.content.items?.map((service: any, index: number) => {
                    const isActive = activeService === index;
                    return (
                      <div
                        key={service.id || index}
                        className={`relative h-full cursor-pointer transition-all duration-700 ease-[0.16,1,0.3,1] ${isActive ? 'md:flex-[3] flex-[2]' : 'md:flex-1 flex-1'}`}
                        onClick={() => setActiveService(index)}
                        onMouseEnter={() => setActiveService(index)}
                      >
                        <div className="absolute inset-0 overflow-hidden">
                          <img 
                            src={service.img} 
                            alt={service.title} 
                            className="w-full h-full object-cover filter grayscale-[20%]"
                          />
                          <div className={`absolute inset-0 transition-opacity duration-700 ${isActive ? 'bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent' : 'bg-navy-950/60'}`} />
                        </div>

                        <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end">
                          <div className="flex items-baseline gap-4 mb-4">
                            <span className="text-orange-500 font-serif text-xl md:text-3xl">{service.id || `0${index + 1}`}</span>
                            <h3 className="text-white font-serif text-2xl md:text-4xl">{service.title}</h3>
                          </div>
                          
                          <div className={`overflow-hidden transition-all duration-700 ease-[0.16,1,0.3,1] ${isActive ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
                            <span className="text-gold-400 font-sans tracking-widest text-[10px] uppercase block mb-4">
                              {service.subtitle}
                            </span>
                            <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-md mb-8">
                              {service.desc}
                            </p>
                            <Link to={service.title.includes('Umrah') ? '/umrah' : service.title.includes('Visa') ? '/visa' : '/services'} className="flex items-center gap-3 text-white font-sans text-xs tracking-widest uppercase hover:text-orange-400 transition-colors group">
                              Explore {service.title} 
                              <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-orange-400 transition-colors">
                                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                              </div>
                            </Link>
                          </div>
                        </div>

                        <div className={`absolute inset-0 items-center justify-center hidden md:flex transition-opacity duration-500 ${isActive ? 'opacity-0' : 'opacity-100'}`}>
                          <span className="text-white font-serif text-3xl -rotate-90 whitespace-nowrap opacity-50 tracking-wide">
                            {service.title}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            );

          case 'destinations':
            return (
              <section key={sec.id} className="py-20 md:py-24 bg-navy-900 relative">
                <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                  <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div>
                      <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
                        {sec.content.title}
                      </h2>
                    </div>
                    <div>
                      <Link to="/destinations" className="flex items-center gap-4 text-white hover:text-orange-400 transition-colors group">
                        <span className="font-sans text-xs tracking-[0.2em] uppercase">{sec.content.subtitle}</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                    {/* First large featured card */}
                    {sec.content.items && sec.content.items[0] && (
                      <Link to="/destinations" className="block md:col-span-8">
                        <div className="group relative rounded-3xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-[600px] cursor-pointer w-full">
                          <img src={sec.content.items[0].img} alt={sec.content.items[0].name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-80" />
                          
                          <div className="absolute bottom-0 left-0 p-10 md:p-16">
                            <div className="flex items-center gap-3 mb-4">
                              <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                              <span className="text-white font-bold tracking-widest">{sec.content.items[0].rating || '4.9'}</span>
                              <span className="text-white/60 text-xs uppercase tracking-widest ml-4 border-l border-white/20 pl-4">{sec.content.items[0].type || 'Premium Package'}</span>
                            </div>
                            <h3 className="text-4xl md:text-6xl font-serif text-white mb-6">{sec.content.items[0].name}</h3>
                            <div className="flex items-center gap-6">
                              <div>
                                <span className="text-white/50 text-[10px] uppercase tracking-widest block mb-1">Starting From</span>
                                <span className="text-2xl font-serif text-orange-400">{sec.content.items[0].price}</span>
                              </div>
                              <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:bg-orange-500 group-hover:border-orange-500 transition-all duration-300">
                                <ArrowRight className="w-5 h-5" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    )}

                    {/* Smaller side items */}
                    <div className="md:col-span-4 flex flex-col gap-8 md:gap-12">
                      {sec.content.items?.slice(1).map((dest: any, i: number) => (
                        <Link key={i} to="/destinations" className="block w-full">
                          <div className="group relative rounded-3xl overflow-hidden aspect-square cursor-pointer">
                            <img src={dest.img} alt={dest.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent opacity-80" />
                            <div className="absolute bottom-0 left-0 p-8">
                              <span className="text-gold-400 text-[10px] uppercase tracking-widest mb-2 block">{dest.type}</span>
                              <h3 className="text-2xl font-serif text-white mb-2">{dest.name}</h3>
                              <span className="text-white/80 font-serif">{dest.price}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );

          case 'difference':
            return (
              <section key={sec.id} className="py-20 md:py-24 bg-navy-950 border-t border-white/5 relative">
                <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                      <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-[1px] bg-orange-500" />
                        <span className="text-orange-400 font-sans tracking-[0.4em] text-[10px] md:text-xs uppercase font-bold">
                          {sec.content.subtitle}
                        </span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-8">
                        {sec.content.title}
                      </h2>
                      <p className="text-white/60 text-lg leading-relaxed mb-12">
                        {sec.content.desc}
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                        {sec.content.features?.map((feat: any, idx: number) => (
                          <div key={idx}>
                            <Globe2 className="w-8 h-8 text-orange-500 mb-4" />
                            <h4 className="text-xl font-bold text-white mb-2">{feat.title}</h4>
                            <p className="text-white/50 text-sm">{feat.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto lg:mr-0">
                      <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent rounded-[2rem] blur-2xl" />
                      <img 
                        src={sec.content.bgImage} 
                        alt="Luxury Hotel" 
                        className="w-full h-full object-cover rounded-[2rem] relative z-10 border border-white/10"
                      />
                      <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl border border-white/20 z-20 backdrop-blur-xl">
                        <p className="text-4xl font-serif text-white mb-1">{sec.content.yearsText}</p>
                        <p className="text-orange-400 text-xs uppercase tracking-widest font-bold">{sec.content.yearsLabel}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );

          case 'cta':
            return (
              <section key={sec.id} className="py-0 relative">
                <div className="h-[600px] w-full relative overflow-hidden flex items-center justify-center">
                  <img 
                    src={sec.content.bgImage} 
                    alt="Clouds" 
                    className="absolute inset-0 w-full h-full object-cover filter brightness-50"
                  />
                  <div className="absolute inset-0 bg-navy-950/40 mix-blend-multiply" />
                  
                  <div className="relative z-10 text-center px-6">
                    <h2 className="text-5xl md:text-7xl font-serif text-white mb-8">
                      {sec.content.title}
                    </h2>
                    <Link to="/services" className="inline-block bg-white text-navy-950 hover:bg-orange-500 hover:text-white px-12 py-5 rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-2xl hover:scale-105">
                      {sec.content.buttonText}
                    </Link>
                  </div>
                </div>
              </section>
            );

          case 'faq':
            return (
              <section key={sec.id} className="py-20 bg-navy-950 relative border-t border-white/5">
                <div className="container mx-auto px-6 md:px-12 max-w-4xl text-center">
                  <span className="text-orange-500 font-sans tracking-[0.2em] text-xs uppercase font-bold block mb-4">
                    {sec.content.subtitle}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-serif text-white mb-12">
                    {sec.content.title}
                  </h2>
                  <div className="space-y-4 text-left max-w-2xl mx-auto">
                    {sec.content.items?.map((item: any, i: number) => (
                      <div key={i} className="bg-navy-900 border border-white/10 rounded-2xl p-6 transition hover:border-orange-500/40">
                        <h4 className="font-serif text-lg text-white mb-2 flex items-center gap-3">
                          <HelpCircle className="w-5 h-5 text-orange-400 shrink-0" />
                          {item.question}
                        </h4>
                        <p className="text-white/60 text-sm leading-relaxed pl-8">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );

          case 'testimonials':
            return (
              <section key={sec.id} className="py-20 bg-navy-900 relative border-t border-white/5">
                <div className="container mx-auto px-6 md:px-12 max-w-6xl text-center">
                  <span className="text-orange-500 font-sans tracking-[0.2em] text-xs uppercase font-bold block mb-4">
                    {sec.content.subtitle}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-serif text-white mb-16">
                    {sec.content.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    {sec.content.items?.map((item: any, i: number) => (
                      <div key={i} className="bg-navy-950 p-8 rounded-3xl border border-white/10 flex flex-col justify-between">
                        <p className="text-white/80 text-base italic leading-relaxed mb-8">
                          "{item.quote}"
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                            {item.avatar}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white">{item.name}</h4>
                            <p className="text-xs text-white/40">{item.role}</p>
                          </div>
                          <div className="ml-auto flex items-center text-gold-400 gap-1">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="text-sm font-semibold">{item.rating}.0</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );

          case 'highlights':
            return (
              <section key={sec.id} className="py-20 bg-navy-950 relative border-t border-white/5 text-center">
                <div className="container mx-auto px-6 md:px-12 max-w-5xl">
                  <span className="text-orange-500 font-sans tracking-[0.2em] text-xs uppercase font-bold block mb-4">
                    {sec.content.subtitle}
                  </span>
                  <h2 className="text-4xl font-serif text-white mb-12">
                    {sec.content.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    {sec.content.items?.map((item: any, i: number) => (
                      <div key={i} className="bg-navy-900 p-8 rounded-2xl border border-white/10 hover:border-orange-500/30 transition">
                        <CheckCircle className="w-8 h-8 text-emerald-400 mb-4" />
                        <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                        <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
