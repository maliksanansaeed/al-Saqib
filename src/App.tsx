import { useEffect, ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import Home from './pages/public/Home';
import Services from './pages/public/Services';
import Destinations from './pages/public/Destinations';
import UmrahHajj from './pages/public/UmrahHajj';
import Visa from './pages/public/Visa';
import AdminDashboard from './pages/admin/AdminDashboard';
import PackagesAdmin from './pages/admin/Packages';
import BookingsAdmin from './pages/admin/Bookings';
import CustomersAdmin from './pages/admin/Customers';
import SettingsAdmin from './pages/admin/Settings';
import DestinationsAdmin from './pages/admin/Destinations';
import ServicesAdmin from './pages/admin/Services';
import VisaAdmin from './pages/admin/Visa';
import HomepageBuilder from './pages/admin/HomepageBuilder';

// Reusable SEO component for dynamic metadata injection (Helmet-similar behavior)
interface SEOProps {
  title: string;
  description: string;
  children: ReactNode;
}

function SEO({ title, description, children }: SEOProps) {
  useEffect(() => {
    document.title = title;

    // Handle Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Handle OpenGraph Title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', title);

    // Handle OpenGraph Description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', description);
  }, [title, description]);

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route 
            index 
            element={
              <SEO 
                title="Al-Saqib Travels | Luxury Travel, Private Aviation & Umrah Journeys" 
                description="Elevate your travel with Al-Saqib Travels. Discover elite curated retreats, luxury world tours, first-class global aviation, and premium Umrah & Hajj spiritual experiences."
              >
                <Home />
              </SEO>
            } 
          />
          <Route 
            path="services" 
            element={
              <SEO 
                title="Our Premium Services | Al-Saqib Travels" 
                description="Explore our premium suite of travel services including VIP Umrah guidance, private aviation charters, custom luxury tours, and swift global visa concierge processing."
              >
                <Services />
              </SEO>
            } 
          />
          <Route 
            path="services/*" 
            element={
              <SEO 
                title="Our Premium Services | Al-Saqib Travels" 
                description="Explore our premium suite of travel services including VIP Umrah guidance, private aviation charters, custom luxury tours, and swift global visa concierge processing."
              >
                <Services />
              </SEO>
            } 
          />
          <Route 
            path="destinations" 
            element={
              <SEO 
                title="Curated Destinations | Al-Saqib Travels" 
                description="Browse Al-Saqib Travels' handpicked luxury destinations across Mecca, Dubai, Istanbul, and other breathtaking locales around the world."
              >
                <Destinations />
              </SEO>
            } 
          />
          <Route 
            path="umrah" 
            element={
              <SEO 
                title="Premium Umrah & Hajj Packages | Al-Saqib Travels" 
                description="Embark on a sacred, premium Umrah & Hajj journey with Haram-view 5-star hotels, luxury ground transfers, and highly experienced tour coordinators."
              >
                <UmrahHajj />
              </SEO>
            } 
          />
          <Route 
            path="visa" 
            element={
              <SEO 
                title="Global Visa Services & Concierge | Al-Saqib Travels" 
                description="Receive bespoke, high-touch visa concierge processing for Visit, Work, and Student visas, bypassing the stress of government bureaucracy."
              >
                <Visa />
              </SEO>
            } 
          />
          {/* Add more public routes here */}
          <Route 
            path="*" 
            element={
              <SEO 
                title="Page Not Found | Al-Saqib Travels" 
                description="The requested page could not be found. Return to Al-Saqib Travels to explore luxury trips, visa services, and elite Umrah packages."
              >
                <div className="min-h-screen flex items-center justify-center pt-20">
                  <h1 className="text-4xl font-bold">404 - Coming Soon</h1>
                </div>
              </SEO>
            } 
          />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="packages" element={<PackagesAdmin />} />
          <Route path="bookings" element={<BookingsAdmin />} />
          <Route path="customers" element={<CustomersAdmin />} />
          <Route path="settings" element={<SettingsAdmin />} />
          <Route path="destinations" element={<DestinationsAdmin />} />
          <Route path="services" element={<ServicesAdmin />} />
          <Route path="visa" element={<VisaAdmin />} />
          <Route path="homepage" element={<HomepageBuilder />} />
          {/* Add more admin routes here */}
          <Route path="*" element={<div className="flex items-center justify-center h-64"><h1 className="text-2xl font-bold text-slate-400">Section Under Development</h1></div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
