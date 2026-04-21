import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { listingAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, Upload, X, Camera, IndianRupee, 
  MapPin, Milk, Stethoscope, Baby, Calendar, 
  Trash2, ArrowLeft, Loader
} from 'lucide-react';
import toast from 'react-hot-toast';

const ManageListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  
  const [formData, setFormData] = useState({
    tag_name: '',
    breed: 'Ongole',
    age: '',
    gender: 'Female',
    milk_per_day: '',
    health_condition: 'Excellent',
    vaccination_details: '',
    pregnant_status: false,
    price: '',
    negotiable: true,
    village: '',
    district: '',
    state: 'Andhra Pradesh',
    description: '',
  });

  useEffect(() => {
    if (id) {
      fetchListing();
    } else if (user) {
      // Auto-fill location from profile
      setFormData(prev => ({
        ...prev,
        village: user.village || '',
        district: user.district || '',
        state: user.state || 'Andhra Pradesh'
      }));
    }
  }, [id, user]);

  const fetchListing = async () => {
    setFetching(true);
    try {
      const { data } = await listingAPI.getDetail(id);
      if (data.seller !== user?.id) {
        toast.error('Unauthorized');
        return navigate('/seller/dashboard');
      }
      setFormData({
        ...data,
        price: Math.floor(data.price), // remove decimals for UI
        milk_per_day: Math.floor(data.milk_per_day)
      });
      setPreviews(data.images?.map(img => img.image) || []);
    } catch (err) {
      toast.error('Failed to load listing');
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages([...images, ...files]);
    
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews(prev => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setPreviews(previews.filter((_, i) => i !== index));
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });
    
    images.forEach(image => {
      data.append('images', image);
    });

    try {
      if (id) {
        await listingAPI.update(id, data);
        toast.success('Listing updated successfully!');
      } else {
        await listingAPI.create(data);
        toast.success('Cow listed for sale!');
      }
      navigate('/seller/dashboard');
    } catch (err) {
      const errors = err.response?.data;
      if (errors) {
        Object.values(errors).forEach(e => toast.error(Array.isArray(e) ? e[0] : e));
      } else {
        toast.error('Failed to save listing');
      }
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  return (
    <div className="bg-neutral-50 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-neutral-500 hover:text-primary-600 font-bold mb-8 transition-colors">
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="card p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100/30 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none"></div>
          
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-4xl font-display font-black text-neutral-900 mb-2">
              {id ? 'Edit Your Listing' : 'Sell Your Cow'}
            </h1>
            <p className="text-neutral-500 font-medium">Provide accurate details for faster sales and better trust.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Image Upload Section */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                 <Camera size={16} /> Image Gallery (Max 4)
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {previews.map((preview, index) => (
                  <div key={index} className="relative aspect-square rounded-2xl overflow-hidden group border-2 border-neutral-100">
                    <img src={preview} className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                {previews.length < 4 && (
                  <label className="aspect-square rounded-2xl border-2 border-dashed border-neutral-200 flex flex-col items-center justify-center text-neutral-400 hover:border-primary-400 hover:bg-primary-50 hover:text-primary-600 cursor-pointer transition-all">
                    <Upload size={32} className="mb-2" />
                    <span className="text-xs font-bold uppercase">Upload</span>
                    <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageChange} />
                  </label>
                )}
              </div>
              <p className="text-[10px] text-neutral-400 font-bold uppercase">* Tip: Clear images of face, side view, and udders help buyers decide faster.</p>
            </section>

            {/* Basic Info */}
            <section className="space-y-6">
              <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-100 pb-2">Basic Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Cow Name / Tag ID</label>
                  <input name="tag_name" type="text" required className="input-field" placeholder="Ex: Lakshmi" value={formData.tag_name} onChange={handleInputChange} />
                </div>
                <div>
                  <label className="label">Breed</label>
                  <select name="breed" className="input-field" value={formData.breed} onChange={handleInputChange}>
                    <option value="Ongole">Ongole</option>
                    <option value="Punganur">Punganur</option>
                    <option value="Giro">Giro</option>
                    <option value="Jersey">Jersey</option>
                    <option value="HF">Holstein Friesian</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div>
                  <label className="label">Age (Years)</label>
                  <div className="relative">
                    <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input name="age" type="number" required className="input-field !pl-12" value={formData.age} onChange={handleInputChange} />
                  </div>
                </div>
                <div>
                  <label className="label">Milk Capacity (L/Day)</label>
                  <div className="relative">
                    <Milk size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input name="milk_per_day" type="number" step="0.5" required className="input-field !pl-12" value={formData.milk_per_day} onChange={handleInputChange} />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                   <label className="label">Gender</label>
                   <div className="flex bg-neutral-100 p-1.5 rounded-xl">
                      <button type="button" onClick={() => setFormData({...formData, gender: 'Female'})} className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all ${formData.gender === 'Female' ? 'bg-white shadow text-primary-600' : 'text-neutral-500'}`}>FEMALE</button>
                      <button type="button" onClick={() => setFormData({...formData, gender: 'Male'})} className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all ${formData.gender === 'Male' ? 'bg-white shadow text-primary-600' : 'text-neutral-500'}`}>MALE</button>
                   </div>
                </div>
              </div>
            </section>

            {/* Health & Status */}
            <section className="space-y-6">
              <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-100 pb-2">Health & Condition</h3>
              <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <label className="label">Health Condition</label>
                    <select name="health_condition" className="input-field" value={formData.health_condition} onChange={handleInputChange}>
                       <option value="Excellent">Excellent</option>
                       <option value="Good">Good</option>
                       <option value="Average">Average</option>
                    </select>
                 </div>
                 <div className="flex flex-col justify-end pb-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                       <div className={`w-12 h-6 rounded-full transition-colors relative ${formData.pregnant_status ? 'bg-primary-600' : 'bg-neutral-200'}`}>
                          <input type="checkbox" name="pregnant_status" className="hidden" checked={formData.pregnant_status} onChange={handleInputChange} />
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.pregnant_status ? 'left-7' : 'left-1'}`}></div>
                       </div>
                       <span className="font-bold text-neutral-700">Currently Pregnant?</span>
                    </label>
                 </div>
              </div>
              <div>
                <label className="label">Vaccination & Medical Details</label>
                <textarea name="vaccination_details" className="input-field resize-none" rows="2" placeholder="Ex: FMD Vaccination done on Jan 2024" value={formData.vaccination_details} onChange={handleInputChange}></textarea>
              </div>
            </section>

            {/* Price & Location */}
            <section className="space-y-6">
              <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-100 pb-2">Pricing & Location</h3>
              <div className="grid md:grid-cols-2 gap-6 items-end">
                <div>
                  <label className="label">Price (in ₹)</label>
                  <div className="relative">
                    <IndianRupee size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input name="price" type="number" required className="input-field !pl-12 !text-xl !font-black !text-primary-600" placeholder="0" value={formData.price} onChange={handleInputChange} />
                  </div>
                </div>
                <div className="pb-3">
                   <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" name="negotiable" className="w-5 h-5 accent-primary-600 rounded" checked={formData.negotiable} onChange={handleInputChange} />
                      <span className="font-bold text-neutral-700">Price is Negotiable</span>
                   </label>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="label">Village</label>
                  <input name="village" type="text" required className="input-field" value={formData.village} onChange={handleInputChange} />
                </div>
                <div>
                  <label className="label">District</label>
                  <input name="district" type="text" required className="input-field" value={formData.district} onChange={handleInputChange} />
                </div>
                <div>
                  <label className="label">State</label>
                  <select name="state" className="input-field" value={formData.state} onChange={handleInputChange}>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Telangana">Telangana</option>
                  </select>
                </div>
              </div>
            </section>

            <div>
              <label className="label">Description (Optional)</label>
              <textarea name="description" className="input-field" rows="4" placeholder="Tell more about the cow, its temperament, parent history, etc." value={formData.description} onChange={handleInputChange}></textarea>
            </div>

            <div className="pt-10 border-t border-neutral-100">
               <button 
                type="submit" 
                disabled={loading}
                className="btn btn-primary w-full py-5 text-xl gap-2 shadow-2xl shadow-primary-200"
               >
                 {loading ? <Loader className="animate-spin" /> : <Plus size={24} />}
                 {id ? 'Update Listing' : 'Post Listing Now'}
               </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ManageListing;
