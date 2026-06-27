import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plane, Star, Compass, Shield, ArrowRight, CheckCircle2, Clock, MapPin, Users, Calendar, Check } from 'lucide-react';
import { saveBooking, getPackages, PackageItem } from '../../lib/storage';

const iconMap = [Star, Compass, Plane, Shield];

export default function Services() {
  const [servicesData, setServicesData] = useState<PackageItem[]>([]);
  const [activeTab, setActiveTab] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const fetchPkgs = async () => {
      const allPkgs = await getPackages();
      const pkgs = allPkgs.filter(p => p.type === 'service' && p.status === 'Active');
      setServicesData(pkgs);
      if (pkgs.length > 0) {
        setActiveTab(pkgs[0].id);
      }
    };
    fetchPkgs();
  }, []);

  const activeService = servicesData.find(s => s.id === activeTab);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || !activeService) return;
    
    setIsSubmitting(true);
    
    const formData = new FormData(formRef.current);
    
    await saveBooking({
      type: 'service',
      package: activeService.name,
      customer: `${formData.get('firstName')} ${formData.get('lastName')}`,
      email: formData.get('email') as string,
      date: formData.get('date') as string,
    } as any);

    setIsSubmitting(false);
    setIsSuccess(true);
    if (formRef.current) formRef.current.reset();
    
    setTimeout(() => setIsSuccess(false), 5000);
  };

  if (servicesData.length === 0) return null;

  return (
    <div className="w-full bg-navy-950 min-h-screen text-white pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Header */}
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <span className="text-orange-500 font-sans tracking-[0.4em] text-xs uppercase font-bold block mb-4">
            Complete Solutions
          </span>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
            Comprehensive <span className="italic text-white/50">Services.</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            A fully integrated travel system designed to handle every detail of your journey. Explore our specialized departments below and request your personalized itinerary.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-3 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 sticky top-24 lg:top-32 z-20 scrollbar-none -mx-6 px-6 lg:mx-0 lg:px-0">
            {servicesData.map((service, index) => {
              const Icon = iconMap[index % iconMap.length];
              return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`flex-shrink-0 lg:flex-shrink text-left px-6 py-4 lg:py-5 rounded-2xl flex items-center gap-4 transition-all duration-300 ${
                  activeTab === service.id 
                    ? 'bg-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.3)]' 
                    : 'bg-navy-900 border border-white/5 hover:bg-white/5 text-white/70 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${activeTab === service.id ? 'text-white' : 'text-orange-400'}`} />
                <span className="font-bold tracking-wide text-sm lg:text-base whitespace-nowrap">{service.name}</span>
              </button>
            )})}
          </div>

          {/* Dynamic Content Area */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-navy-900 rounded-[2rem] border border-white/10 overflow-hidden"
              >
                {/* Hero Image for Service */}
                <div className="relative h-72 md:h-96 w-full">
                  <img 
                    src={activeService.image || 'https://images.unsplash.com/photo-1542314831-c53cd6b7608b?auto=format&fit=crop&q=80&w=2000'} 
                    alt={activeService.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                    <span className="inline-block px-4 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 text-xs font-bold tracking-widest uppercase mb-4">
                      {activeService.subtitle}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif">{activeService.name}</h2>
                  </div>
                </div>

                <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
                  
                  {/* Left Column: Details */}
                  <div>
                    <p className="text-white/70 text-lg leading-relaxed mb-8">
                      {activeService.description}
                    </p>

                    <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                      <div className="w-8 h-[1px] bg-orange-500" />
                      Key Features
                    </h3>
                    <ul className="space-y-4 mb-10">
                      {activeService.features?.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-white/80">
                          <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                      <div className="w-8 h-[1px] bg-orange-500" />
                      What's Included
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {activeService.includes?.map((inc, idx) => (
                        <span key={idx} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/70">
                          {inc}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Functional Booking System */}
                  <div className="bg-navy-950 rounded-2xl p-8 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-gold-500" />
                    <h3 className="text-2xl font-serif mb-2">Request {activeService.name}</h3>
                    <p className="text-white/50 text-sm mb-8">Fill out the system form below and our advisors will construct your itinerary.</p>
                    
                    {isSuccess ? (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="h-full flex flex-col items-center justify-center text-center py-12"
                      >
                        <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-4">
                          <Check className="w-8 h-8" />
                        </div>
                        <h4 className="text-2xl font-bold mb-2">Request Received</h4>
                        <p className="text-white/60">Your dedicated concierge will contact you shortly to finalize details.</p>
                      </motion.div>
                    ) : (
                      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label className="text-xs font-bold tracking-widest text-white/50 uppercase">First Name</label>
                            <input required name="firstName" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="John" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold tracking-widest text-white/50 uppercase">Last Name</label>
                            <input required name="lastName" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="Doe" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-bold tracking-widest text-white/50 uppercase">Email Address</label>
                          <input required name="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" placeholder="john@example.com" />
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label className="text-xs font-bold tracking-widest text-white/50 uppercase">Travel Date</label>
                            <div className="relative">
                              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                              <input required name="date" type="date" className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors [&::-webkit-calendar-picker-indicator]:filter-[invert(1)]" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold tracking-widest text-white/50 uppercase">Guests</label>
                            <div className="relative">
                              <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                              <select required name="guests" className="w-full bg-navy-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors appearance-none">
                                <option>1 Guest</option>
                                <option>2 Guests</option>
                                <option>3-5 Guests</option>
                                <option>Group (6+)</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 pt-2">
                          <label className="text-xs font-bold tracking-widest text-white/50 uppercase">Additional Requirements</label>
                          <textarea name="notes" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors h-24 resize-none" placeholder="Special requests, flight class preference..."></textarea>
                        </div>

                        <button 
                          type="submit" 
                          disabled={isSubmitting}
                          className="w-full bg-orange-500 hover:bg-orange-400 text-white font-bold tracking-widest uppercase text-sm py-4 rounded-xl flex items-center justify-center gap-3 transition-all mt-4 disabled:opacity-70"
                        >
                          {isSubmitting ? (
                            <span className="animate-pulse">Processing...</span>
                          ) : (
                            <>Submit Request <ArrowRight className="w-4 h-4" /></>
                          )}
                        </button>
                      </form>
                    )}
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
