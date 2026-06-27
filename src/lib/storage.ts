import { supabase, isSupabaseConfigured } from './supabase';

export interface BookingRequest {
  id: string;
  type: string;
  package: string;
  customer: string;
  email?: string;
  phone?: string;
  date: string;
  amount: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface PackageItem {
  id: string;
  type: 'umrah' | 'tour' | 'visa' | 'service' | 'destination';
  name: string;
  subtitle?: string;
  price: string;
  duration: string;
  description: string;
  image: string;
  status: 'Active' | 'Draft' | 'Archived';
  createdAt: string;
  features?: string[];
  includes?: string[];
  requirements?: string[];
  hotels?: string;
  transport?: string;
  region?: string;
  rating?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  total_bookings: number;
  created_at: string;
}

// Local Storage Fallbacks
const getLocal = <T>(key: string): T[] => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

const setLocal = <T>(key: string, data: T[]) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const generateId = () => Math.random().toString(36).substring(2, 15);

// Bookings
export const getBookings = async (): Promise<BookingRequest[]> => {
  if (!isSupabaseConfigured) return getLocal('umrah_bookings');
  
  const { data, error } = await supabase.from('bookings').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching bookings:', error);
    return getLocal('umrah_bookings');
  }
  return data?.map(d => ({
    id: d.id,
    type: d.type,
    package: d.package,
    customer: d.customer,
    email: d.email,
    phone: d.phone,
    date: d.date,
    amount: 'TBD',
    status: d.status,
    createdAt: d.created_at
  })) || [];
};

export const saveBooking = async (booking: Omit<BookingRequest, 'id' | 'createdAt' | 'status' | 'amount'>): Promise<void> => {
  if (!isSupabaseConfigured) {
    const existing = getLocal<BookingRequest>('umrah_bookings');
    existing.unshift({
      ...booking,
      id: generateId(),
      status: 'Pending',
      amount: 'TBD',
      createdAt: new Date().toISOString()
    });
    setLocal('umrah_bookings', existing);
    return;
  }

  const { error } = await supabase.from('bookings').insert([{
    type: booking.type,
    package: booking.package,
    customer: booking.customer,
    email: booking.email || '',
    phone: booking.phone || '',
    date: booking.date,
    status: 'Pending'
  }]);
  if (error) {
    console.error('Error saving booking:', error);
    // Fallback
    const existing = getLocal<BookingRequest>('umrah_bookings');
    existing.unshift({
      ...booking,
      id: generateId(),
      status: 'Pending',
      amount: 'TBD',
      createdAt: new Date().toISOString()
    });
    setLocal('umrah_bookings', existing);
  }
};

export const updateBookingStatus = async (id: string, status: BookingRequest['status']): Promise<void> => {
  if (!isSupabaseConfigured) {
    const existing = getLocal<BookingRequest>('umrah_bookings');
    const idx = existing.findIndex(b => b.id === id);
    if (idx !== -1) {
      existing[idx].status = status;
      setLocal('umrah_bookings', existing);
    }
    return;
  }

  const { error } = await supabase.from('bookings').update({ status }).eq('id', id);
  if (error) {
    console.error('Error updating booking:', error);
  }
};

export const deleteBooking = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured) {
    const existing = getLocal<BookingRequest>('umrah_bookings');
    setLocal('umrah_bookings', existing.filter(b => b.id !== id));
    return;
  }

  const { error } = await supabase.from('bookings').delete().eq('id', id);
  if (error) {
    console.error('Error deleting booking:', error);
  }
};

// Packages
export const getPackages = async (): Promise<PackageItem[]> => {
  if (!isSupabaseConfigured) return getLocal('umrah_packages');

  const { data, error } = await supabase.from('packages').select('*').order('created_at', { ascending: false });
  if (error) {
    return getLocal('umrah_packages');
  }
  return data?.map(d => ({
    id: d.id,
    type: d.type,
    name: d.name,
    subtitle: d.subtitle,
    price: d.price,
    duration: d.duration,
    description: d.description,
    image: d.image,
    status: d.status,
    createdAt: d.created_at,
    features: d.features,
    includes: d.includes,
    requirements: d.requirements,
    hotels: d.hotels,
    transport: d.transport,
    region: d.region,
    rating: d.rating
  })) || [];
};

export const savePackage = async (pkg: Omit<PackageItem, 'id' | 'createdAt'>): Promise<void> => {
  if (!isSupabaseConfigured) {
    const existing = getLocal<PackageItem>('umrah_packages');
    existing.unshift({
      ...pkg,
      id: generateId(),
      createdAt: new Date().toISOString()
    });
    setLocal('umrah_packages', existing);
    return;
  }

  const { error } = await supabase.from('packages').insert([{
    type: pkg.type,
    name: pkg.name,
    subtitle: pkg.subtitle,
    price: pkg.price,
    duration: pkg.duration,
    description: pkg.description,
    image: pkg.image,
    status: pkg.status,
    features: pkg.features || [],
    includes: pkg.includes || [],
    requirements: pkg.requirements || [],
    hotels: pkg.hotels,
    transport: pkg.transport,
    region: pkg.region,
    rating: pkg.rating
  }]);
  if (error) {
    console.error('Error saving package:', error);
  }
};

export const updatePackage = async (id: string, pkg: Partial<PackageItem>): Promise<void> => {
  if (!isSupabaseConfigured) {
    const existing = getLocal<PackageItem>('umrah_packages');
    const idx = existing.findIndex(p => p.id === id);
    if (idx !== -1) {
      existing[idx] = { ...existing[idx], ...pkg };
      setLocal('umrah_packages', existing);
    }
    return;
  }

  const { error } = await supabase.from('packages').update({
    type: pkg.type,
    name: pkg.name,
    subtitle: pkg.subtitle,
    price: pkg.price,
    duration: pkg.duration,
    description: pkg.description,
    image: pkg.image,
    status: pkg.status,
    features: pkg.features,
    includes: pkg.includes,
    requirements: pkg.requirements,
    hotels: pkg.hotels,
    transport: pkg.transport,
    region: pkg.region,
    rating: pkg.rating
  }).eq('id', id);
  if (error) {
    console.error('Error updating package:', error);
  }
};

export const deletePackage = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured) {
    const existing = getLocal<PackageItem>('umrah_packages');
    setLocal('umrah_packages', existing.filter(p => p.id !== id));
    return;
  }

  const { error } = await supabase.from('packages').delete().eq('id', id);
  if (error) {
    console.error('Error deleting package:', error);
  }
};

// Customers
export const getCustomers = async (): Promise<Customer[]> => {
  const bookings = await getBookings();
  const customerMap = new Map<string, Customer>();

  bookings.forEach(b => {
    const email = b.email || '';
    const key = email || b.customer;
    if (!customerMap.has(key)) {
      customerMap.set(key, {
        id: b.id,
        name: b.customer,
        email: email,
        phone: b.phone || '',
        total_bookings: 1,
        created_at: b.createdAt || new Date().toISOString()
      });
    } else {
      const existing = customerMap.get(key)!;
      existing.total_bookings += 1;
    }
  });

  return Array.from(customerMap.values());
};

// Settings
export const getSettings = async (): Promise<any> => {
  if (!isSupabaseConfigured) {
    return getLocal<any>('umrah_settings').reduce((acc, curr) => ({...acc, [curr.key]: curr.value}), {});
  }

  const { data, error } = await supabase.from('settings').select('*');
  if (error) {
    console.error('Error fetching settings:', error);
    return getLocal<any>('umrah_settings').reduce((acc, curr) => ({...acc, [curr.key]: curr.value}), {});
  }
  const settingsObj: any = {};
  data?.forEach(row => {
    settingsObj[row.key] = row.value;
  });
  return settingsObj;
};

export const updateSetting = async (key: string, value: any): Promise<void> => {
  if (!isSupabaseConfigured) {
    const existing = getLocal<any>('umrah_settings');
    const idx = existing.findIndex(s => s.key === key);
    if (idx !== -1) {
      existing[idx].value = value;
    } else {
      existing.push({ key, value });
    }
    setLocal('umrah_settings', existing);
    return;
  }

  const { error } = await supabase
    .from('settings')
    .upsert({ key, value }, { onConflict: 'key' });
  if (error) {
    console.error('Error updating setting:', error);
  }
};
