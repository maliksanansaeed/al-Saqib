import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Star, ArrowRight, X, Calendar, Users, Send, Check, Compass } from 'lucide-react';
import { saveBooking, getPackages, PackageItem } from '../../lib/storage';

const regions = ['All', 'Middle East', 'Europe', 'Asia'];

export default function Destinations() {
  const [destinationsData, setDestinationsData] = useState<PackageItem[]>([]);
  const [activeRegion, setActiveRegion] = useState('All');
  const [selectedDest, setSelectedDest] = useState<PackageItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const fetchPkgs = async () => {
      const allPkgs = await getPackages();
      const pkgs = allPkgs.filter(p => p.type === 'destination' && p.status === 'Active');
      setDestinationsData(pkgs);
    };
    fetchPkgs();
  }, []);

  const filteredDestinations = activeRegion === 'All' 
    ? destinationsData 
    : destinationsData.filter(d => d.region === activeRegion);

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || !selectedDest) return;

    setIsSubmitting(true);
    const formData = new FormData(formRef.current);

    await saveBooking({
      type: 'destination',
      package: selectedDest.name,
      customer: formData.get('name') as string,
      email: formData.get('contact') as string, // map contact to email field for now
      date: formData.get('date') as string,
    } as any);

    setIsSubmitting(false);
    setIsSuccess(true);
    if (formRef.current) formRef.current.reset();

    setTimeout(() => {
      setIsSuccess(false);
      setSelectedDest(null);
    }, 3000);
  };

  return (
    <div className="w-full bg-navy-950 min-h-screen text-white pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-orange-500 font-sans tracking-[0.4em] text-xs uppercase font-bold block mb-4">
              The Collection
            </span>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
              Global <span className="italic text-white/50">Destinations.</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              Explore our curated portfolio of the world\'s most extraordinary locations. Select a destination to instantly begin planning your journey with our advisors.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                className={`px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
                  activeRegion === region
                    ? 'bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.3)]'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredDestinations.map((dest) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={dest.id}
                onClick={() => setSelectedDest(dest)}
                className="group relative rounded-3xl overflow-hidden aspect-[4/5] cursor-pointer bg-navy-900 border border-white/5"
              >
                <img 
                  src={dest.image || 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&q=80&w=2000'} 
                  alt={dest.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-75 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-80" />
                
                <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                  <span className="text-white text-[10px] font-bold tracking-widest uppercase">{dest.subtitle}</span>
                </div>

                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transform translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>

                <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
                    <span className="text-white font-bold">{dest.rating}</span>
                  </div>
                  <h3 className="text-3xl font-serif text-white mb-2">{dest.name}</h3>
                  <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                    <MapPin className="w-4 h-4" /> {dest.region}
                  </div>
                  <p className="text-white/70 text-sm line-clamp-2 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {dest.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-white/50 text-[10px] uppercase tracking-widest">Starting From</span>
                    <span className="text-xl font-serif text-orange-400">{dest.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Quick Inquiry Modal */}
        <AnimatePresence>
          {selectedDest && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
                onClick={() => setSelectedDest(null)}
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-4xl bg-navy-900 rounded-[2rem] border border-white/10 shadow-2xl overflow-y-auto md:overflow-hidden flex flex-col md:flex-row h-auto max-h-[90vh] md:h-[600px]"
              >
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedDest(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-navy-950/50 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Left: Image & Info */}
                <div className="w-full md:w-1/2 relative h-48 md:h-full">
                  <img src={selectedDest.image} alt={selectedDest.name} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent md:bg-gradient-to-r md:from-transparent md:to-navy-900" />
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-[10px] font-bold tracking-widest uppercase mb-3">
                      {selectedDest.subtitle}
                    </span>
                    <h2 className="text-4xl font-serif text-white mb-2">{selectedDest.name}</h2>
                    <p className="text-white/70 text-sm hidden md:block">{selectedDest.description}</p>
                  </div>
                </div>

                {/* Right: Instant Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
                  {isSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mx-auto mb-6">
                        <Check className="w-8 h-8" />
                      </div>
                      <h3 className="text-3xl font-serif mb-4">Request Sent</h3>
                      <p className="text-white/60">An advisor specializing in {selectedDest.name} will contact you shortly to curate your journey.</p>
                    </motion.div>
                  ) : (
                    <>
                      <div className="mb-8">
                        <h3 className="text-2xl font-serif mb-2">Instant Planning</h3>
                        <p className="text-white/50 text-sm">Submit your details and we will handle everything else.</p>
                      </div>

                      <form ref={formRef} onSubmit={handleInquiry} className="space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Name</label>
                            <input required name="name" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm" placeholder="John Doe" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Phone / Email</label>
                            <input required name="contact" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm" placeholder="Contact details" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Expected Date</label>
                            <div className="relative">
                              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                              <input required name="date" type="date" className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm [&::-webkit-calendar-picker-indicator]:filter-[invert(1)]" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Guests</label>
                            <div className="relative">
                              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                              <select name="guests" className="w-full bg-navy-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm appearance-none">
                                <option>1-2 Guests</option>
                                <option>3-5 Guests</option>
                                <option>Group (6+)</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <button 
                          type="submit" 
                          disabled={isSubmitting}
                          className="w-full bg-orange-500 hover:bg-orange-400 text-white font-bold tracking-widest uppercase text-sm py-4 rounded-xl flex items-center justify-center gap-3 transition-all mt-6 disabled:opacity-70"
                        >
                          {isSubmitting ? 'Sending...' : (
                            <>Connect With Advisor <Send className="w-4 h-4" /></>
                          )}
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
