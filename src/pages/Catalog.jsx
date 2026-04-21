import React, { useState, useEffect } from 'react';
import { listingAPI, favoriteAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, MapPin, Milk, Calendar, Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Catalog = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    breed: '',
    state: '',
    district: '',
    min_price: '',
    max_price: '',
    search: ''
  });

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    fetchListings();
    if (user) fetchFavorites();
  }, []);

  const fetchListings = async (appliedFilters = filters) => {
    setLoading(true);
    try {
      const params = {};
      Object.entries(appliedFilters).forEach(([key, val]) => {
        if (val) params[key] = val;
      });
      const { data } = await listingAPI.getList(params);
      setListings(data.results || data);
    } catch (err) {
      toast.error('Failed to load listings');
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const { data } = await favoriteAPI.getList();
      setFavorites(data.map(f => f.cow));
    } catch (err) {}
  };

  const toggleFavorite = async (e, cowId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return toast.error('Login to save favorites');
    try {
      await favoriteAPI.toggle(cowId);
      setFavorites(prev => prev.includes(cowId) ? prev.filter(id => id !== cowId) : [...prev, cowId]);
      toast.success(favorites.includes(cowId) ? 'Removed from favorites' : 'Added to favorites');
    } catch (err) {}
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    fetchListings(filters);
    setShowMobileFilters(false);
  };

  const resetFilters = () => {
    const defaultFilters = { breed: '', state: '', district: '', min_price: '', max_price: '', search: '' };
    setFilters(defaultFilters);
    fetchListings(defaultFilters);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-display font-black text-neutral-900 mb-2">Browse Cattle</h1>
          <p className="text-neutral-500 font-medium">Find the best livestock from trusted farmers.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-primary-600 transition-colors" size={20} />
            <input 
              type="text" 
              name="search"
              placeholder="Search breed, location..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-neutral-200 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all shadow-sm"
              value={filters.search}
              onChange={handleFilterChange}
              onKeyPress={(e) => e.key === 'Enter' && applyFilters()}
            />
          </div>
          <button 
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden btn btn-outline !p-3 rounded-2xl"
          >
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-8">
          <div className="card p-6 sticky top-28">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <button onClick={resetFilters} className="text-sm font-semibold text-primary-600 hover:text-primary-700">Reset</button>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="label">Breed</label>
                <select name="breed" className="input-field !py-2.5 text-sm" value={filters.breed} onChange={handleFilterChange}>
                  <option value="">All Breeds</option>
                  <option value="Ongole">Ongole</option>
                  <option value="Punganur">Punganur</option>
                  <option value="Giro">Giro</option>
                  <option value="Jersey">Jersey</option>
                  <option value="HF">Holstein Friesian</option>
                </select>
              </div>

              <div>
                <label className="label">State</label>
                <select name="state" className="input-field !py-2.5 text-sm" value={filters.state} onChange={handleFilterChange}>
                  <option value="">All States</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Telangana">Telangana</option>
                </select>
              </div>

              <div>
                <label className="label">Price Range</label>
                <div className="flex items-center gap-2">
                  <input type="number" name="min_price" placeholder="Min" className="input-field !py-2.5 !px-3 text-sm" value={filters.min_price} onChange={handleFilterChange} />
                  <span className="text-neutral-300">-</span>
                  <input type="number" name="max_price" placeholder="Max" className="input-field !py-2.5 !px-3 text-sm" value={filters.max_price} onChange={handleFilterChange} />
                </div>
              </div>

              <button onClick={applyFilters} className="btn btn-primary w-full !py-3">Apply Filters</button>
            </div>
          </div>
        </aside>

        {/* Listings Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="card h-96 animate-pulse bg-neutral-100"></div>
              ))}
            </div>
          ) : listings.length > 0 ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {listings.map((cow) => (
                <Link to={`/listings/${cow.id}`} key={cow.id} className="group card flex flex-col h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={cow.images?.[0]?.image || "https://placehold.co/600x400?text=No+Image"} 
                      alt={cow.tag_name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                       <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cow.status === 'available' ? 'bg-primary-500/90 text-white' : 'bg-red-500/90 text-white'}`}>
                        {cow.status}
                      </span>
                    </div>
                    <button 
                      onClick={(e) => toggleFavorite(e, cow.id)}
                      className={`absolute top-3 right-3 p-2 rounded-xl transition-all ${favorites.includes(cow.id) ? 'bg-red-500 text-white' : 'bg-white/80 text-neutral-600 hover:bg-white hover:text-red-500'}`}
                    >
                      <Heart size={18} fill={favorites.includes(cow.id) ? "currentColor" : "none"} />
                    </button>
                  </div>
                  
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-display font-bold text-xl text-neutral-900 group-hover:text-primary-600 transition-colors uppercase">{cow.tag_name}</h3>
                        <p className="text-sm font-semibold text-primary-600">{cow.breed}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-black text-neutral-900">₹{parseFloat(cow.price).toLocaleString()}</p>
                        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-tighter">Negotiable: {cow.negotiable ? 'Yes' : 'No'}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-auto pt-4 border-t border-neutral-50">
                      <div className="flex items-center gap-2 text-neutral-500">
                        <Calendar size={16} className="text-neutral-300" />
                        <span className="text-xs font-medium">{cow.age} Years</span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-500">
                        <Milk size={16} className="text-neutral-300" />
                        <span className="text-xs font-medium">{cow.milk_per_day} L/Day</span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-500 col-span-2">
                        <MapPin size={16} className="text-neutral-300 shrink-0" />
                        <span className="text-xs font-medium truncate">{cow.village}, {cow.district}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 card bg-neutral-50/50 border-dashed">
              <div className="w-16 h-16 bg-neutral-200 rounded-full flex items-center justify-center mb-4 text-neutral-400">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-800">No Cattle Found</h3>
              <p className="text-neutral-500 mt-1">Try adjusting your filters or search terms.</p>
              <button onClick={resetFilters} className="mt-6 text-primary-600 font-bold hover:underline">Clear all filters</button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-[60] bg-neutral-900/50 backdrop-blur-sm lg:hidden flex items-end">
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            className="bg-white w-full rounded-t-[2rem] p-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-display font-black">Filter Options</h3>
              <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-neutral-100 rounded-full text-neutral-500">
                <Search size={20} className="rotate-45" />
              </button>
            </div>
            
            <div className="space-y-6 mb-8">
              {/* Reuse filter fields from desktop sidebar */}
              <div>
                <label className="label">Breed</label>
                <select name="breed" className="input-field" value={filters.breed} onChange={handleFilterChange}>
                  <option value="">All Breeds</option>
                  <option value="Ongole">Ongole</option>
                  <option value="Punganur">Punganur</option>
                  <option value="Giro">Giro</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="label">Min Price</label>
                   <input type="number" name="min_price" className="input-field" value={filters.min_price} onChange={handleFilterChange} />
                 </div>
                 <div>
                   <label className="label">Max Price</label>
                   <input type="number" name="max_price" className="input-field" value={filters.max_price} onChange={handleFilterChange} />
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={resetFilters} className="btn btn-outline">Reset</button>
              <button onClick={applyFilters} className="btn btn-primary">Apply</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Catalog;
