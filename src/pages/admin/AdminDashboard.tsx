import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Package, TrendingUp, Calendar, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { cn } from '../../lib/utils';
import { getBookings, BookingRequest } from '../../lib/storage';

export default function AdminDashboard() {
  const [recentBookings, setRecentBookings] = useState<BookingRequest[]>([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const localBookings = await getBookings();
      setRecentBookings(localBookings);
    };
    fetchBookings();
  }, []);

  const stats = [
    { label: 'Total Revenue', value: 'TBD', change: '0%', isPositive: true, icon: TrendingUp },
    { label: 'Active Bookings', value: recentBookings.length.toString(), change: '0%', isPositive: true, icon: Calendar },
    { label: 'Total Customers', value: recentBookings.length.toString(), change: '0%', isPositive: true, icon: Users },
    { label: 'Pending Inquiries', value: recentBookings.filter(b => b.status === 'Pending').length.toString(), change: '0%', isPositive: true, icon: Clock },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800">Dashboard Overview</h1>
          <p className="text-slate-500 text-xs mt-0.5">Welcome back, here's what's happening today.</p>
        </div>
        <button className="bg-navy-900 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-navy-800 transition">
          Generate Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between"
          >
            <div className="flex justify-between items-center mb-2">
              <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-navy-900">
                <stat.icon className="w-4 h-4" />
              </div>
              <span className={cn(
                "flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full",
                stat.isPositive ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50"
              )}>
                {stat.isPositive ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                {stat.change}
              </span>
            </div>
            <div>
              <h3 className="text-slate-500 text-xs font-medium">{stat.label}</h3>
              <p className="text-lg font-bold text-slate-800 mt-0.5">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {/* Recent Bookings */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-bold text-slate-800 text-sm">Recent Bookings</h2>
            <button className="text-orange-500 text-xs font-semibold hover:text-orange-600 transition">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs border-b border-slate-100">
                  <th className="px-4 py-2.5 font-semibold">ID</th>
                  <th className="px-4 py-2.5 font-semibold">Customer</th>
                  <th className="px-4 py-2.5 font-semibold">Package</th>
                  <th className="px-4 py-2.5 font-semibold">Date</th>
                  <th className="px-4 py-2.5 font-semibold">Amount</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {recentBookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center text-slate-400">
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  recentBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-slate-50/30 transition">
                      <td className="px-4 py-2 font-semibold text-slate-700">{booking.id}</td>
                      <td className="px-4 py-2 text-slate-600">{booking.customer}</td>
                      <td className="px-4 py-2 text-slate-600">{booking.package}</td>
                      <td className="px-4 py-2 text-slate-500">{booking.date}</td>
                      <td className="px-4 py-2 font-semibold text-slate-700">{booking.amount}</td>
                      <td className="px-4 py-2">
                        <span className={cn(
                          "px-2 py-0.5 text-[10px] font-bold rounded-full",
                          booking.status === 'Confirmed' ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                          booking.status === 'Pending' ? "bg-amber-50 text-amber-700 border border-amber-200" :
                          "bg-rose-50 text-rose-700 border border-rose-200"
                        )}>
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
