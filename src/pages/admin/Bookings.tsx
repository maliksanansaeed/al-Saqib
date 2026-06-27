import { useState, useEffect } from 'react';
import { BookingRequest, getBookings, updateBookingStatus, deleteBooking } from '../../lib/storage';
import { cn } from '../../lib/utils';
import { FileText, Search, Trash2, X } from 'lucide-react';

export default function BookingsAdmin() {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      setBookings(await getBookings());
    };
    fetchBookings();
  }, []);

  const handleStatusChange = async (id: string, newStatus: BookingRequest['status']) => {
    await updateBookingStatus(id, newStatus);
    setBookings(await getBookings()); // refresh
  };

  const handleDelete = async (id: string) => {
    await deleteBooking(id);
    setBookings(await getBookings());
  };

  const filteredBookings = bookings.filter(b => 
    b.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.package.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-slate-800">Bookings & Inquiries</h1>
          <p className="text-slate-500 text-xs mt-0.5">Manage customer requests and bookings.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-3 border-b border-slate-100 flex gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search bookings..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Booking ID</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Customer</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Package/Service</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Type</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Status</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Date</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-slate-400">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50/30 transition">
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-50 rounded flex items-center justify-center text-blue-500 flex-shrink-0">
                          <FileText className="w-3.5 h-3.5" />
                        </div>
                        <span className="font-semibold text-slate-700">{booking.id}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2">
                      <div className="text-slate-800 font-semibold">{booking.customer}</div>
                      <div className="text-[10px] text-slate-500">{booking.email || booking.phone || 'No contact info'}</div>
                    </td>
                    <td className="px-4 py-2 text-slate-600 font-medium">{booking.package}</td>
                    <td className="px-4 py-2 text-slate-600 capitalize">{booking.type}</td>
                    <td className="px-4 py-2">
                      <select 
                        value={booking.status}
                        onChange={(e) => handleStatusChange(booking.id, e.target.value as any)}
                        className={cn(
                          "px-2 py-0.5 text-[10px] font-bold rounded-full border border-slate-200 focus:ring-1 focus:ring-orange-500 cursor-pointer outline-none appearance-none",
                          booking.status === 'Confirmed' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                          booking.status === 'Pending' ? "bg-amber-50 text-amber-700 border-amber-200" :
                          "bg-rose-50 text-rose-700 border-rose-200"
                        )}
                      >
                        <option value="Pending" className="text-slate-800 bg-white">Pending</option>
                        <option value="Confirmed" className="text-slate-800 bg-white">Confirmed</option>
                        <option value="Cancelled" className="text-slate-800 bg-white">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-4 py-2">
                      <div className="text-slate-700 font-medium">{booking.createdAt}</div>
                      <div className="text-[10px] text-slate-500">Req Date: {booking.date || 'N/A'}</div>
                    </td>
                    <td className="px-4 py-2 text-right">
                      {deleteConfirmId === booking.id ? (
                        <div className="inline-flex items-center gap-1 justify-end">
                          <button 
                            onClick={() => {
                              handleDelete(booking.id);
                              setDeleteConfirmId(null);
                            }}
                            className="px-2 py-0.5 text-[10px] font-bold text-white bg-rose-600 hover:bg-rose-700 rounded transition"
                          >
                            Confirm
                          </button>
                          <button 
                            onClick={() => setDeleteConfirmId(null)}
                            className="p-0.5 text-slate-400 hover:text-slate-600 rounded transition"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setDeleteConfirmId(booking.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition inline-flex items-center"
                          title="Delete Booking"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
