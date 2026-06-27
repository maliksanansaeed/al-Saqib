-- Supabase SQL Schema for Umrah & Travel App

-- Drop existing tables if they exist
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS packages;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS settings;

-- Packages Table
CREATE TABLE packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('umrah', 'tour', 'visa', 'service', 'destination')),
  name TEXT NOT NULL,
  subtitle TEXT,
  price TEXT,
  duration TEXT,
  description TEXT,
  image TEXT,
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Draft', 'Archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  features TEXT[] DEFAULT '{}',
  includes TEXT[] DEFAULT '{}',
  requirements TEXT[] DEFAULT '{}',
  hotels TEXT,
  transport TEXT,
  region TEXT,
  rating TEXT
);

-- Bookings Table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL,
  package TEXT NOT NULL,
  customer TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  date TEXT,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Customers Table
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  total_bookings INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Settings Table
CREATE TABLE settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Insert Default Settings
INSERT INTO settings (key, value) VALUES 
('site_config', '{"siteName": "Umrah & Hajj Luxury", "contactEmail": "admin@example.com", "contactPhone": "+1234567890"}');

-- Set up Row Level Security (RLS)
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Create Policies (Allow public read for packages, allow all for now since no auth is implemented yet)
CREATE POLICY "Public profiles are viewable by everyone." ON packages FOR SELECT USING (true);
CREATE POLICY "Allow all actions on packages" ON packages FOR ALL USING (true);

CREATE POLICY "Allow all actions on bookings" ON bookings FOR ALL USING (true);
CREATE POLICY "Allow all actions on customers" ON customers FOR ALL USING (true);
CREATE POLICY "Allow all actions on settings" ON settings FOR ALL USING (true);
