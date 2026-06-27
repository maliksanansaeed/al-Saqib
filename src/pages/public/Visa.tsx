import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, CheckCircle2, Clock, FileText, Send, Check, Globe2 } from 'lucide-react';
import { saveBooking, getPackages, PackageItem } from '../../lib/storage';

export default function Visa() {
  const [visaTypes, setVisaTypes] = useState<PackageItem[]>([]);
  const [activeVisa, setActiveVisa] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const fetchPkgs = async () => {
      const allPkgs = await getPackages();
      const pkgs = allPkgs.filter(p => p.type === 'visa' && p.status === 'Active');
      setVisaTypes(pkgs);
      if (pkgs.length > 0) {
        setActiveVisa(pkgs[0].id);
      }
    };
    fetchPkgs();
  }, []);

  const activeData = visaTypes.find(v => v.id === activeVisa);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || !activeData) return;
    
    setIsSubmitting(true);
    const formData = new FormData(formRef.current);

    await saveBooking({
      type: 'visa',
      package: activeData.name + ' - ' + formData.get('country'),
      customer: formData.get('name') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      date: new Date().toISOString(), // Date not gathered, so use now
    } as any);

    setIsSubmitting(false);
    setIsSuccess(true);
    if (formRef.current) formRef.current.reset();

    setTimeout(() => setIsSuccess(false), 5000);
  };

  if (visaTypes.length === 0 || !activeData) return null;

  return (
    <div className="w-full bg-navy-950 min-h-screen text-white pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-orange-500 font-sans tracking-[0.4em] text-xs uppercase font-bold block mb-4">
              Global Access
            </span>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
              Visa <span className="italic text-white/50">Concierge.</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              Skip the bureaucratic maze. Our experts handle documentation, embassy appointments, and tracking, ensuring a seamless visa acquisition process.
            </p>
          </div>
          <div className="glass p-6 rounded-2xl border border-white/10 flex items-center gap-4 hidden lg:flex">
            <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">98%</p>
              <p className="text-xs text-white/60 uppercase tracking-wider">Approval Rate</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Info & Requirements */}
          <div className="lg:col-span-7 space-y-8">
            {/* Visa Selector */}
            <div className="flex gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none -mx-6 px-6 lg:mx-0 lg:px-0 lg:flex-wrap">
              {visaTypes.map(visa => (
                <button
                  key={visa.id}
                  onClick={() => setActiveVisa(visa.id)}
                  className={`flex-shrink-0 px-6 py-3.5 md:px-8 md:py-4 rounded-xl font-bold tracking-widest uppercase text-xs md:text-sm transition-all duration-300 ${
                    activeVisa === visa.id
                      ? 'bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.3)]'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {visa.name}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeVisa}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-navy-900 rounded-[2rem] border border-white/10 p-8 md:p-10"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/30">
                    <Clock className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Processing Time</p>
                    <p className="text-xl font-serif">{activeData.duration}</p>
                  </div>
                </div>

                <p className="text-white/70 text-lg leading-relaxed mb-10">
                  {activeData.description}
                </p>

                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <FileText className="w-5 h-5 text-orange-500" />
                  Standard Requirements
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeData.features?.map((req, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/5">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                      <span className="text-sm font-medium text-white/80">{req}</span>
                    </div>
                  ))}
                </div>
                
                <p className="text-white/40 text-xs mt-6 italic">
                  * Requirements may vary depending on the destination country and passport nationality.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Assessment Form */}
          <div className="lg:col-span-5">
            <div className="bg-navy-900 rounded-[2rem] border border-white/10 p-8 md:p-10 sticky top-32">
              <h3 className="text-3xl font-serif mb-2">Free Assessment</h3>
              <p className="text-white/50 text-sm mb-8">Submit your details for a quick visa eligibility check by our consultants.</p>
              
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Request Received</h4>
                  <p className="text-white/60 text-sm">A visa specialist will contact you shortly to guide you through the next steps.</p>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Destination Country</label>
                    <div className="relative">
                      <Globe2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                      <input required name="country" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm" placeholder="e.g. USA, UK, Schengen" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Name</label>
                      <input required name="name" type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Phone</label>
                      <input required name="phone" type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm" placeholder="+1..." />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Email Address</label>
                    <input required name="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors text-sm" placeholder="john@example.com" />
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-[10px] font-bold tracking-widest text-white/50 uppercase">Additional Context</label>
                    <textarea name="notes" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors h-24 resize-none text-sm" placeholder="Travel history, current profession..."></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-orange-500 hover:bg-orange-400 text-white font-bold tracking-widest uppercase text-sm py-4 rounded-xl flex items-center justify-center gap-3 transition-all mt-4 disabled:opacity-70"
                  >
                    {isSubmitting ? 'Processing...' : (
                      <>Start Assessment <Send className="w-4 h-4" /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
