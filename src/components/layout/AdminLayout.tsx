import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  MapPin, 
  Users, 
  FileText, 
  Settings, 
  LogOut,
  Plane,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Set initial sidebar state based on screen size
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    
    // Call once on mount
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Package, label: 'Packages', path: '/admin/packages' },
    { icon: MapPin, label: 'Destinations', path: '/admin/destinations' },
    { icon: Package, label: 'Services', path: '/admin/services' },
    { icon: FileText, label: 'Visa', path: '/admin/visa' },
    { icon: FileText, label: 'Bookings', path: '/admin/bookings' },
    { icon: Users, label: 'Customers', path: '/admin/customers' },
    { icon: Sparkles, label: 'Homepage Builder', path: '/admin/homepage' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans relative">
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-navy-900 text-white transition-all duration-300 flex flex-col fixed inset-y-0 left-0 z-40 shadow-2xl lg:shadow-none",
          sidebarOpen ? "w-64 translate-x-0" : "w-64 lg:w-20 -translate-x-full lg:translate-x-0",
          "lg:relative lg:flex"
        )}
      >
        <div className="p-4 flex items-center justify-between border-b border-white/10 h-14">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-1.5 rounded-lg text-white flex-shrink-0">
              <Plane className="w-4 h-4" />
            </div>
            <span className={cn("font-bold text-sm whitespace-nowrap transition-all", sidebarOpen ? "block" : "block lg:hidden")}>
              Al-Saqib Travels ERP
            </span>
          </div>
          {/* Close button inside sidebar on mobile */}
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-lg hover:bg-white/10 text-white/80 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2 flex flex-col gap-0.5">
          {menuItems.map((item) => {
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleLinkClick}
                className={cn(
                  "flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors group text-xs",
                  location.pathname === item.path 
                    ? "bg-orange-500 text-white font-semibold" 
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                )}
                title={item.label}
              >
                <item.icon className={cn("w-3.5 h-3.5 flex-shrink-0", location.pathname === item.path ? "text-white" : "text-white/60 group-hover:text-white")} />
                <span className={cn("transition-all text-[11px]", sidebarOpen ? "block" : "block lg:hidden")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <Link to="/" className="flex items-center gap-2.5 px-3 py-2 rounded-md text-white/60 hover:bg-white/5 hover:text-white transition-colors w-full text-sm">
            <LogOut className="w-4 h-4 flex-shrink-0" />
            <span className={cn("font-medium transition-all text-xs", sidebarOpen ? "block" : "block lg:hidden")}>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 p-1.5 rounded-lg transition"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h2 className="font-semibold text-xs text-slate-800 uppercase tracking-wider">
              Al-Saqib Travels ERP
            </h2>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-3 md:p-4 bg-slate-50">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
