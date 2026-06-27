import { useState, useEffect } from 'react';
import { PackageItem, getPackages, savePackage, updatePackage, deletePackage } from '../../lib/storage';
import { Package, Plus, Edit2, Trash2, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import ImageUpload from '../../components/ImageUpload';

export default function PackagesAdmin() {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageValue, setImageValue] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    const fetchPackages = async () => {
      const allPkgs = await getPackages();
      setPackages(allPkgs.filter(p => p.type === 'umrah'));
    };
    fetchPackages();
  }, []);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const pkgData = {
      name: formData.get('name') as string,
      subtitle: formData.get('subtitle') as string,
      type: 'umrah' as PackageItem['type'],
      price: formData.get('price') as string,
      duration: formData.get('duration') as string,
      description: formData.get('description') as string,
      image: formData.get('image') as string,
      status: formData.get('status') as PackageItem['status'],
      region: formData.get('region') as string,
      rating: formData.get('rating') as string,
      hotels: formData.get('hotels') as string,
      transport: formData.get('transport') as string,
      features: (formData.get('features') as string).split('\n').filter(Boolean),
      includes: (formData.get('includes') as string).split('\n').filter(Boolean),
      requirements: (formData.get('requirements') as string).split('\n').filter(Boolean),
    };

    if (editingId) {
      await updatePackage(editingId, pkgData);
    } else {
      await savePackage(pkgData);
    }
    
    const allPkgs = await getPackages();
    setPackages(allPkgs.filter(p => p.type === 'umrah'));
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
    setPackages(allPkgs.filter(p => p.type === 'umrah'));
  };

  const getEditingPackage = () => {
    return packages.find(p => p.id === editingId);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-slate-800">Packages</h1>
          <p className="text-slate-500 text-xs mt-0.5">Manage tour and travel packages.</p>
        </div>
        <button 
          onClick={() => { setEditingId(null); setImageValue(''); setIsModalOpen(true); }}
          className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Package
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Package Name</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Type</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Duration</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Price</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs">Status</th>
                <th className="px-4 py-2.5 font-bold text-slate-700 text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {packages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-slate-400">
                    No packages found.
                  </td>
                </tr>
              ) : (
                packages.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-slate-50/30 transition">
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500 flex-shrink-0">
                          <Package className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800">{pkg.name}</div>
                          <div className="text-[10px] text-slate-500">{pkg.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-slate-600 capitalize font-medium">{pkg.type}</td>
                    <td className="px-4 py-2 text-slate-600">{pkg.duration}</td>
                    <td className="px-4 py-2 font-semibold text-slate-700">{pkg.price}</td>
                    <td className="px-4 py-2">
                      <span className={cn(
                        "px-2 py-0.5 text-[10px] font-bold rounded-full border",
                        pkg.status === 'Active' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        pkg.status === 'Draft' ? "bg-slate-50 text-slate-700 border-slate-200" :
                        "bg-rose-50 text-rose-700 border-rose-200"
                      )}>
                        {pkg.status}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex items-center justify-end gap-1">
                        {deleteConfirmId === pkg.id ? (
                          <div className="inline-flex items-center gap-1 justify-end">
                            <button 
                              onClick={() => {
                                handleDelete(pkg.id);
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
                              onClick={() => openEdit(pkg)}
                              className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition"
                              title="Edit"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => setDeleteConfirmId(pkg.id)}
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
                {editingId ? 'Edit Package' : 'Add New Package'}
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
                <label className="text-sm font-semibold text-slate-700">Package Name</label>
                <input 
                  required 
                  name="name" 
                  defaultValue={getEditingPackage()?.name}
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                  placeholder="e.g. Premium Umrah Package" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Subtitle</label>
                  <input 
                    name="subtitle" 
                    defaultValue={getEditingPackage()?.subtitle}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. Spiritual Journeys" 
                  />
                </div>
                <ImageUpload value={imageValue} onChange={setImageValue} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Status</label>
                  <select 
                    required 
                    name="status" 
                    defaultValue={getEditingPackage()?.status || 'Active'}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors"
                  >
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Duration</label>
                  <input 
                    name="duration" 
                    defaultValue={getEditingPackage()?.duration}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. 14 Days" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Price</label>
                  <input 
                    name="price" 
                    defaultValue={getEditingPackage()?.price}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. $1,850" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Region</label>
                  <input 
                    name="region" 
                    defaultValue={getEditingPackage()?.region}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. Middle East" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Rating</label>
                  <input 
                    name="rating" 
                    defaultValue={getEditingPackage()?.rating}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. 5.0" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Hotels</label>
                  <input 
                    name="hotels" 
                    defaultValue={getEditingPackage()?.hotels}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. 5-Star Haram View" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Transport</label>
                  <input 
                    name="transport" 
                    defaultValue={getEditingPackage()?.transport}
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors" 
                    placeholder="e.g. Private VIP SUV" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Description</label>
                <textarea 
                  required 
                  name="description" 
                  defaultValue={getEditingPackage()?.description}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors h-24 resize-none" 
                  placeholder="Brief description of the package..."
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Features (One per line)</label>
                <textarea 
                  name="features" 
                  defaultValue={getEditingPackage()?.features?.join('\n')}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors h-24 resize-none" 
                  placeholder="Feature 1&#10;Feature 2"
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Includes (One per line)</label>
                <textarea 
                  name="includes" 
                  defaultValue={getEditingPackage()?.includes?.join('\n')}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors h-24 resize-none" 
                  placeholder="Item 1&#10;Item 2"
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Requirements (One per line, Visa mainly)</label>
                <textarea 
                  name="requirements" 
                  defaultValue={getEditingPackage()?.requirements?.join('\n')}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:border-orange-500 transition-colors h-24 resize-none" 
                  placeholder="Requirement 1&#10;Requirement 2"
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
                  {editingId ? 'Save Changes' : 'Create Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
