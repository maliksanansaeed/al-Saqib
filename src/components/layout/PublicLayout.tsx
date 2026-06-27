import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Plane, User, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export function PublicLayout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Umrah/Hajj', path: '/umrah' },
    { name: 'Visa', path: '/visa' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-navy-950 text-slate-50 overflow-x-hidden">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-gold-500 text-white text-xs font-medium py-2 hidden md:block overflow-hidden relative">
        <motion.div 
          animate={{ x: ["100%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="whitespace-nowrap flex items-center gap-12"
        >
          <span>🔥 Special Offer: 20% Off on Dubai Luxury Packages valid till end of the month!</span>
          <span>✈️ Book your Umrah package now and get complimentary VIP airport transfers.</span>
          <span>🌍 Premium Worldwide Visas processed within 48 hours.</span>
        </motion.div>
      </div>

      <header
        className={cn(
          'fixed left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'top-0 bg-navy-950/80 backdrop-blur-xl py-4 shadow-[0_4px_30px_rgb(0,0,0,0.3)] border-b border-white/10'
            : 'top-0 md:top-8 bg-transparent py-6'
        )}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group relative z-50">
            <motion.div 
              whileHover={{ rotate: 45, scale: 1.1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30"
            >
              <Plane className="w-5 h-5 text-white -rotate-45" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-white leading-none tracking-wide">
                Al-Saqib
              </span>
              <span className="text-[10px] font-sans tracking-[0.3em] text-orange-400 uppercase mt-1 font-semibold">
                Travels
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8 glass px-5 xl:px-8 py-3 rounded-full relative z-50">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-xs xl:text-sm font-semibold transition-colors relative group tracking-wide whitespace-nowrap",
                  location.pathname === link.path ? "text-orange-400" : "text-white/80 hover:text-white"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-orange-500 transition-all duration-300",
                  location.pathname === link.path ? "opacity-100 scale-100" : "opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100"
                )} />
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2 xl:gap-4 relative z-50">
            <Link to="/admin" className="p-2 rounded-full hover:bg-white/10 text-white transition-colors" title="Admin ERP Panel">
              <User className="w-5 h-5" />
            </Link>
            <Link to="/services" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 xl:px-6 py-2.5 rounded-full text-xs xl:text-sm font-bold hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all flex items-center gap-2 group whitespace-nowrap">
              Book Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/10 relative z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at top right)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at top right)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at top right)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-navy-950/95 backdrop-blur-2xl pt-28 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      "text-3xl font-serif text-white/90 hover:text-orange-500 transition-colors block border-b border-white/5 pb-4",
                      location.pathname === link.path && "text-orange-500"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto pb-12 flex flex-col gap-4">
               <Link to="/services" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 rounded-xl text-center font-bold text-lg shadow-lg shadow-orange-500/20">
                Book a Trip
              </Link>
              <Link to="/admin" className="bg-white/5 text-white border border-white/10 px-6 py-4 rounded-xl text-center font-medium shadow-sm backdrop-blur-md">
                Admin Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col relative z-10 w-full">
        <Outlet />
      </main>

      <footer className="bg-navy-950 border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                  <Plane className="w-4 h-4 text-white -rotate-45" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-serif font-bold text-white leading-none">
                    Al-Saqib
                  </span>
                  <span className="text-[9px] font-sans tracking-[0.3em] text-orange-400 uppercase mt-1">
                    Travels
                  </span>
                </div>
              </Link>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                A premium travel agency ERP & booking platform delivering world-class experiences across the globe.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-orange-500 hover:text-white transition-all border border-white/10">
                  <Phone className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-orange-500 hover:text-white transition-all border border-white/10">
                  <Mail className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-orange-500 hover:text-white transition-all border border-white/10">
                  <MapPin className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider">Services</h3>
              <ul className="space-y-4 text-white/60 text-sm font-medium">
                <li><Link to="/services" className="hover:text-orange-400 transition-colors">Worldwide Flights</Link></li>
                <li><Link to="/umrah" className="hover:text-orange-400 transition-colors">Umrah & Hajj Packages</Link></li>
                <li><Link to="/visa" className="hover:text-orange-400 transition-colors">Visit & Work Visas</Link></li>
                <li><Link to="/services" className="hover:text-orange-400 transition-colors">Luxury Hotel Booking</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider">Company</h3>
              <ul className="space-y-4 text-white/60 text-sm font-medium">
                <li><Link to="/about" className="hover:text-orange-400 transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-orange-400 transition-colors">Contact Center</Link></li>
                <li><Link to="/faq" className="hover:text-orange-400 transition-colors">FAQ</Link></li>
                <li><Link to="/blog" className="hover:text-orange-400 transition-colors">Travel Blog</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider">Newsletter</h3>
              <p className="text-white/60 text-sm mb-4">
                Subscribe for exclusive live offers and premium travel tips.
              </p>
              <form className="relative flex items-center bg-white/5 rounded-xl p-1 border border-white/10" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-transparent px-4 py-3 text-sm focus:outline-none text-white placeholder-white/40"
                />
                <button type="submit" className="bg-orange-500 text-white rounded-lg p-3 hover:bg-orange-600 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-white/40 text-sm">
            <p>&copy; {new Date().getFullYear()} Al-Saqib Travels. All Rights Reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
