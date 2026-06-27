import { useState, useEffect } from 'react';
import { getSettings, updateSetting } from '../../lib/storage';
import { Save, Globe, Mail, Phone, Lock } from 'lucide-react';

export default function SettingsAdmin() {
  const [settings, setSettings] = useState<any>({
    siteConfig: { siteName: '', contactEmail: '', contactPhone: '' }
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      const dbSettings = await getSettings();
      if (dbSettings['site_config']) {
        setSettings({ siteConfig: dbSettings['site_config'] });
      }
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    
    const formData = new FormData(e.currentTarget);
    const newConfig = {
      siteName: formData.get('siteName'),
      contactEmail: formData.get('contactEmail'),
      contactPhone: formData.get('contactPhone'),
    };

    await updateSetting('site_config', newConfig);
    setSettings({ siteConfig: newConfig });
    
    setIsSaving(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 uppercase tracking-wider">
            <Globe className="w-4 h-4 text-orange-500" />
            System Settings
          </h1>
          <p className="text-slate-500 text-[10px] mt-0.5 font-medium">Configure global ERP system information, agency details, and security parameters.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-3 py-2.5 border-b border-slate-150 bg-slate-50/50 flex items-center justify-between">
          <div>
            <h2 className="text-[10px] font-bold text-slate-700 uppercase tracking-widest flex items-center gap-1.5">
              General Agency Credentials
            </h2>
            <p className="text-[9px] text-slate-400 font-medium">Basic identity parameters used across the public website pages.</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-3 space-y-3 text-[11px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] uppercase font-bold text-slate-500">Site Display Name</label>
              <input 
                name="siteName"
                defaultValue={settings.siteConfig?.siteName}
                type="text" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-[11px] text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-colors font-medium" 
                placeholder="e.g. Al-Saqib Travels" 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] uppercase font-bold text-slate-500 flex items-center gap-1">
                <Mail className="w-3 h-3 text-slate-450" />
                Contact Email
              </label>
              <input 
                name="contactEmail"
                defaultValue={settings.siteConfig?.contactEmail}
                type="email" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-[11px] text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-colors font-mono" 
                placeholder="info@example.com" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] uppercase font-bold text-slate-500 flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-450" />
                Contact Phone Number
              </label>
              <input 
                name="contactPhone"
                defaultValue={settings.siteConfig?.contactPhone}
                type="text" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-[11px] text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-colors font-mono" 
                placeholder="+1 234 567 890" 
              />
            </div>
          </div>

          <div className="pt-2.5 flex items-center gap-3 border-t border-slate-100">
            <button 
              type="submit" 
              disabled={isSaving}
              className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              {isSaving ? 'Saving...' : 'Save Settings'}
            </button>
            {isSuccess && (
              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Configuration updated successfully!</span>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-3 py-2 border-b border-slate-150 bg-slate-50/50 flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-slate-400" />
          <h2 className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">
            Security & Cryptography
          </h2>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-slate-500 font-medium mb-2.5">Administrative passwords, session tokens, and security credentials are stored inside secure encrypted database fields.</p>
          <button className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg font-bold text-[10px] uppercase tracking-wider transition-colors">
            Change Admin Password
          </button>
        </div>
      </div>
    </div>
  );
}
