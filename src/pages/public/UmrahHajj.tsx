import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, CheckCircle2, Calendar, Users, Send, Check, MapPin, Clock, X } from 'lucide-react';
import { saveBooking, getPackages, PackageItem } from '../../lib/storage';

export default function UmrahHajj() {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const fetchPkgs = async () => {
      const allPkgs = await getPackages();
      const pkgs = allPkgs.filter(p => p.type === 'umrah' && p.status === 'Active');
      setPackages(pkgs);
    };
    fetchPkgs();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || !selectedPackage) return;
    
    setIsSubmitting(true);
    const formData = new FormData(formRef.current);

    await saveBooking({
      type: 'umrah',
      package: selectedPackage.name,
      customer: `${formData.get('firstName')} ${formData.get('lastName')}`,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      date: formData.get('month') as string,
    } as any);

    setIsSubmitting(false);
    setIsSuccess(true);
    if (formRef.current) formRef.current.reset();

    setTimeout(() => {
      setIsSuccess(false);
      setSelectedPackage(null);
    }, 4000);
  };

  return (
    <div className="w-full bg-navy-950 min-h-screen text-white pt-32 pb-24">
      {/* Header */}
      <div className="container mx-auto px-6 md:px-12 max-w-7xl mb-16">
        <div className="max-w-3xl">
          <span className="text-gold-400 font-sans tracking-[0.4em] text-xs uppercase font-bold block mb-4">
            Spiritual Excellence
          </span>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
            Umrah & <span className="italic text-white/50">Hajj.</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Embark on a flawless spiritual journey. We handle all logistics—from visas and flights to premium Haram-view accommodations—so your focus remains entirely on your devotion.
          </p>
        </div>
      </div>

      {/* Packages Grid */}
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-navy-900 border border-white/5 rounded-[2rem] overflow-hidden flex flex-col group hover:border-gold-500/50 transition-colors"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pkg.image || 'https://images.unsplash.com/photo-1565552643952-257a3e3199ce?auto=format&fit=crop&q=80&w=1200'} 
                  alt={pkg.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-3xl font-serif text-white">{pkg.name}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/10">
                  <div>
                    <span className="text-white/50 text-[10px] uppercase tracking-widest block mb-1">Starting From</span>
                    <span className="text-2xl font-bold text-gold-400">{pkg.price}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white/50 text-[10px] uppercase tracking-widest block mb-1">Duration</span>
                    <span className="text-lg font-bold text-white">{pkg.duration}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8 flex-1">
                  <div className="flex items-start gap-3 text-sm text-white/80">
                    <Star className="w-5 h-5 text-gold-400 shrink-0" />
                    <span><strong className="text-white">Hotels:</strong> {pkg.hotels}</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-white/80">
                    <MapPin className="w-5 h-5 text-gold-400 shrink-0" />
                    <span><strong className="text-white">Transport:</strong> {pkg.transport}</span>
                  </div>
                  <div className="pt-4 space-y-3">
                    {pkg.features?.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs text-white/60">
                        <CheckCircle2 className="w-4 h-4 text-white/40 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedPackage(pkg)}
                  className="w-full bg-white/5 hover:bg-gold-500 text-white py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all duration-300 border border-white/10 hover:border-gold-500"
                >
                  Request Package
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
              onClick={() => !isSubmitting && setSelectedPackage(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-navy-900 rounded-[2rem] border border-white/10 shadow-2xl p-8 max-h-[90vh] overflow-y-auto"
            >
              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-serif mb-4">Inquiry Received</h3>
                  <p className="text-white/60">A dedicated religious travel advisor will contact you shortly to finalize your {selectedPackage.name} arrangements.</p>
                </div>
              ) : (
                <>
                  <button 
                    onClick={() => setSelectedPackage(null)}
                    className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  
                  <div className="mb-8">
                    <span className="text-gold-400 text-[10px] uppercase tracking-widest font-bold mb-2 block">Instant Booking</span>
                    <h3 className="text-3xl font-serif">{selectedPackage.name}</h3>
                  </div>

                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">First Name</label>
                        <input required name="firstName" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Last Name</label>
                        <input required name="lastName" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors text-sm" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Email Address</label>
                      <input required name="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors text-sm" placeholder="you@example.com" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Phone Number</label>
                      <input required name="phone" type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors text-sm" placeholder="+1 234 567 8900" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Expected Month</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                          <select name="month" className="w-full bg-navy-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors text-sm appearance-none">
                            <option>Within 1 Month</option>
                            <option>Within 3 Months</option>
                            <option>Within 6 Months</option>
                            <option>Next Year</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Pilgrims</label>
                        <div className="relative">
                          <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                          <input required name="pilgrims" type="number" min="1" defaultValue="2" className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors text-sm" />
                        </div>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold tracking-widest uppercase text-sm py-4 rounded-xl flex items-center justify-center gap-3 transition-all mt-6 disabled:opacity-70"
                    >
                      {isSubmitting ? 'Processing...' : (
                        <>Submit Inquiry <Send className="w-4 h-4" /></>
                      )}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
