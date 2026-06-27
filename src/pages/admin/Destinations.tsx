import { useState, useEffect } from 'react';
import { PackageItem, getPackages, savePackage, updatePackage, deletePackage } from '../../lib/storage';
import { MapPin, Plus, Edit2, Trash2, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import ImageUpload from '../../components/ImageUpload';

export default function DestinationsAdmin() {
  const [destinations, setDestinations] = useState<PackageItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageValue, setImageValue] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    const fetchDestinations = async () => {
      const allPkgs = await getPackages();
      setDestinations(allPkgs.filter(p => p.type === 'destination'));
    };
    fetchDestinations();
  }, []);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const pkgData = {
      name: formData.get('name') as string,
      subtitle: formData.get('subtitle') as string,
      type: 'destination' as PackageItem['type'],
      price: formData.get('price') as string,
      duration: formData.get('duration') as string,
      description: formData.get('description') as string,
      image: formData.get('image') as string,
      status: formData.get('status') as PackageItem['status'],
      region: formData.get('region') as string,
      rating: formData.get('rating') as string,
      features: (formData.get('features') as string || '').split('\n').filter(Boolean),
    };

    if (editingId) {
      await updatePackage(editingId, pkgData);
    } else {
      await savePackage(pkgData);
    }
    
    const allPkgs = await getPackages();
    setDestinations(allPkgs.filter(p => p.type === 'destination'));
    setIsModalOpen(false);
    setEditingId(null);
  };

  const openEdit = (pkg: PackageItem) => {
    setEditingId(pkg.id);
    setImageValue(pkg.image || '');
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    await deletePackage(id);
    const allPkgs = await getPackages();
    setDestinations(allPkgs.filter(p => p.type === 'destination'));
  };

  const getEditingDestination = () => {
    return destinations.find(p => p.id === editingId);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-slate-800">Destinations</h1>
          <p className="text-slate-500 text-xs mt-0.5">Manage global destinations.</p>
        </div>
        <button 
          onClick={() => { setEditingId(null); setImageValue(''); setIsModalOpen(true); }}
          className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Destination
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Destination</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Region</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Rating</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Starting Price</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Status</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {destinations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-slate-400">
                    No destinations found.
                  </td>
                </tr>
              ) : (
                destinations.map((dest) => (
                  <tr key={dest.id} className="hover:bg-slate-50/30 transition">
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500 flex-shrink-0">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800">{dest.name}</div>
                          <div className="text-[10px] text-slate-500">{dest.subtitle}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-slate-600 font-medium">{dest.region}</td>
                    <td className="px-4 py-2 text-slate-600">{dest.rating}</td>
                    <td className="px-4 py-2 font-semibold text-slate-700">{dest.price}</td>
                    <td className="px-4 py-2">
                      <span className={cn(
                        "px-2 py-0.5 text-[10px] font-bold rounded-full border",
                        dest.status === 'Active' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        dest.status === 'Draft' ? "bg-slate-55 text-slate-700 border-slate-200" :
                        "bg-rose-50 text-rose-700 border-rose-200"
                      )}>
                        {dest.status}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex items-center justify-end gap-1">
                        {deleteConfirmId === dest.id ? (
                          <div className="inline-flex items-center gap-1 justify-end">
                            <button 
                              onClick={() => {
                                handleDelete(dest.id);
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
                          <>
                            <button 
                              onClick={() => openEdit(dest)}
                              className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition"
                              title="Edit"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => setDeleteConfirmId(dest.id)}
                              className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-navy-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-slate-800">
                {editingId ? 'Edit Destination' : 'Add New Destination'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Destination Name</label>
                <input 
                  required 
                  name="name" 
                  defaultValue={getEditingDestination()?.name}
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                  placeholder="e.g. Dubai, UAE" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Subtitle (Theme)</label>
                  <input 
                    name="subtitle" 
                    defaultValue={getEditingDestination()?.subtitle}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. Luxury" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Status</label>
                  <select 
                    required 
                    name="status" 
                    defaultValue={getEditingDestination()?.status || 'Active'}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors"
                  >
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <ImageUpload value={imageValue} onChange={setImageValue} />
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Starting Price</label>
                  <input 
                    name="price" 
                    defaultValue={getEditingDestination()?.price}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. From $899" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Region</label>
                  <input 
                    name="region" 
                    defaultValue={getEditingDestination()?.region}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. Middle East" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Rating</label>
                  <input 
                    name="rating" 
                    defaultValue={getEditingDestination()?.rating}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. 5.0" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Description</label>
                <textarea 
                  required 
                  name="description" 
                  defaultValue={getEditingDestination()?.description}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors h-24 resize-none" 
                  placeholder="Brief description..."
                ></textarea>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2.5 rounded-xl font-medium bg-orange-500 text-white hover:bg-orange-600 transition shadow-sm shadow-orange-500/20"
                >
                  {editingId ? 'Save Changes' : 'Create Destination'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
