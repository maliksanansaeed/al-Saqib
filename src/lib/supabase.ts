import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

const envUrl = import.meta.env.VITE_SUPABASE_URL;
export const isSupabaseConfigured = Boolean(envUrl && envUrl !== 'YOUR_SUPABASE_URL' && envUrl !== 'https://placeholder-project.supabase.co');

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
