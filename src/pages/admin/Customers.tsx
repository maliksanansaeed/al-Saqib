import { useState, useEffect } from 'react';
import { Customer, getCustomers } from '../../lib/storage';
import { Search, Users, Mail, Phone, Calendar } from 'lucide-react';

export default function CustomersAdmin() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCustomers = async () => {
      setCustomers(await getCustomers());
    };
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-3 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 uppercase tracking-wider">
            <Users className="w-4 h-4 text-orange-500" />
            Customers Directory
          </h1>
          <p className="text-slate-500 text-[10px] mt-0.5 font-medium">Manage and audit your active customer accounts, registration records, and booking history.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-2 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name, email or phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1 bg-white border border-slate-200 rounded-lg text-[11px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-colors"
            />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase ml-auto">
            Total records: {filteredCustomers.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-3 py-2 font-bold text-slate-600 uppercase tracking-wider text-[9px] w-1/3">Customer Identity</th>
                <th className="px-3 py-2 font-bold text-slate-600 uppercase tracking-wider text-[9px] w-1/3">Contact Channels</th>
                <th className="px-3 py-2 font-bold text-slate-600 uppercase tracking-wider text-[9px] text-center">Activity Metric</th>
                <th className="px-3 py-2 font-bold text-slate-600 uppercase tracking-wider text-[9px] text-right">Join Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150">
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-orange-500/10 text-orange-600 border border-orange-500/15 flex items-center justify-center font-bold text-[10px] shrink-0">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 text-[11px] truncate leading-tight">{customer.name}</p>
                          <p className="text-[9px] text-slate-400 font-mono">UID: {customer.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <div className="space-y-0.5 text-slate-600">
                        <div className="flex items-center gap-1">
                          <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="text-[10px] font-mono leading-none truncate block max-w-[180px]">{customer.email}</span>
                        </div>
                        {customer.phone && (
                          <div className="flex items-center gap-1">
                            <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                            <span className="text-[10px] font-mono leading-none block">{customer.phone}</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-2 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[9px]">
                        {customer.total_bookings} Bookings
                      </span>
                    </td>
                    <td className="px-3 py-2 text-slate-500 text-right font-mono text-[10px]">
                      {new Date(customer.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-400 bg-slate-50/30">
                    <Users className="w-8 h-8 mx-auto text-slate-300 mb-1.5" />
                    <p className="text-[11px] font-bold text-slate-700">No customers found</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">Adjust your search term or parameters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
