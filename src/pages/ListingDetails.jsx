import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { listingAPI, inquiryAPI, favoriteAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { 
  MapPin, Milk, Calendar, ShieldCheck, 
  PhoneCall, Heart, MessageSquare, ChevronLeft,
  ChevronRight, ArrowLeft, Stethoscope, Baby, User
} from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const ListingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [cow, setCow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [inquiryData, setInquiryData] = useState({ name: '', mobile_number: '', message: '' });

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const fetchDetail = async () => {
    try {
      const { data } = await listingAPI.getDetail(id);
      setCow(data);
      // Check if favorited (this is simplified, ideally compare IDs)
      if (user) {
        const { data: favs } = await favoriteAPI.getList();
        setIsFavorite(favs.some(f => f.cow === data.id));
      }
    } catch (err) {
      toast.error('Listing not found');
      navigate('/catalog');
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    if (!user) return toast.error('Login to save favorites');
    try {
      await favoriteAPI.toggle(cow.id);
      setIsFavorite(!isFavorite);
      toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
    } catch (err) {}
  };

  const handleInquiryChange = (e) => {
    setInquiryData({ ...inquiryData, [e.target.name]: e.target.value });
  };

  const submitInquiry = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please login to contact seller');
    try {
      await inquiryAPI.send({
        cow: cow.id,
        name: inquiryData.name || user.full_name,
        mobile_number: inquiryData.mobile_number || user.mobile_number,
        message: inquiryData.message
      });
      toast.success('Inquiry sent successfully!');
      setShowInquiryModal(false);
    } catch (err) {
      toast.error('Failed to send inquiry');
    }
  };

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center">
      <div className="w-16 h-16 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin mb-4"></div>
      <p className="text-neutral-500 font-medium">Loading cattle details...</p>
    </div>
  );

  if (!cow) return null;

  return (
    <div className="bg-neutral-50 min-h-screen pb-20">
      {/* Top Nav */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-neutral-600 hover:text-primary-600 font-semibold transition-colors">
          <ArrowLeft size={20} />
          <span>Back to Catalog</span>
        </button>
        <div className="flex gap-2">
           <button 
            onClick={toggleFavorite}
            className={`p-2.5 rounded-2xl border transition-all ${isFavorite ? 'bg-red-500 border-red-500 text-white shadow-lg shadow-red-200' : 'bg-white border-neutral-200 text-neutral-400 hover:text-red-500'}`}
           >
            <Heart size={22} fill={isFavorite ? 'currentColor' : 'none'} />
           </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
        {/* Left: Images */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl bg-white border-4 border-white">
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeImg}
                src={cow.images?.[activeImg]?.image || "https://placehold.co/800x600?text=No+Image"} 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {cow.images?.length > 1 && (
              <>
                <button 
                  onClick={() => setActiveImg(prev => (prev > 0 ? prev - 1 : cow.images.length - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full glass hover:bg-white text-neutral-800 transition-all shadow-lg"
                >
                  <ChevronLeft size={24} />
                </button>
                <button 
                  onClick={() => setActiveImg(prev => (prev < cow.images.length - 1 ? prev + 1 : 0))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full glass hover:bg-white text-neutral-800 transition-all shadow-lg"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {cow.images?.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImg(i)}
                className={`shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-primary-600 scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img.image} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="space-y-8">
          <div className="card p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="inline-block py-1 px-3 rounded-lg bg-primary-100 text-primary-700 text-xs font-black uppercase tracking-widest mb-2 italic">
                  {cow.breed}
                </span>
                <h1 className="text-4xl font-display font-black text-neutral-900 uppercase tracking-tight">{cow.tag_name}</h1>
                <div className="flex items-center gap-2 mt-2 text-neutral-500 font-medium">
                  <MapPin size={16} />
                  <span>{cow.village}, {cow.district}, {cow.state}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-primary-600">₹{parseFloat(cow.price).toLocaleString()}</p>
                <p className="text-sm font-bold text-neutral-400 mt-1 uppercase tracking-tighter">
                  {cow.negotiable ? 'Negotiable' : 'Fixed Price'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="bg-neutral-50 p-4 rounded-2xl flex flex-col items-center text-center">
                <Calendar className="text-primary-600 mb-2" size={20} />
                <span className="text-[10px] uppercase font-bold text-neutral-400">Age</span>
                <span className="font-bold text-neutral-800">{cow.age} Yrs</span>
              </div>
              <div className="bg-neutral-50 p-4 rounded-2xl flex flex-col items-center text-center">
                <Milk className="text-primary-600 mb-2" size={20} />
                <span className="text-[10px] uppercase font-bold text-neutral-400">Milk/Day</span>
                <span className="font-bold text-neutral-800">{cow.milk_per_day} L</span>
              </div>
              <div className="bg-neutral-50 p-4 rounded-2xl flex flex-col items-center text-center">
                <Stethoscope className="text-primary-600 mb-2" size={20} />
                <span className="text-[10px] uppercase font-bold text-neutral-400">Health</span>
                <span className="font-bold text-neutral-800 capitalize">{cow.health_condition}</span>
              </div>
              <div className="bg-neutral-50 p-4 rounded-2xl flex flex-col items-center text-center">
                <Baby className="text-primary-600 mb-2" size={20} />
                <span className="text-[10px] uppercase font-bold text-neutral-400">Pregnant</span>
                <span className="font-bold text-neutral-800">{cow.pregnant_status ? 'Yes' : 'No'}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-2">Description</h3>
                <p className="text-neutral-700 leading-relaxed font-medium">{cow.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 pt-6 border-t border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-neutral-400">Vaccination</h4>
                    <p className="text-sm font-bold text-neutral-800">{cow.vaccination_details || 'Up to date'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center text-secondary-600">
                    <PhoneCall size={20} />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-neutral-400">Seller Phone</h4>
                    <p className="text-sm font-bold text-neutral-800">+91 {cow.seller_details?.mobile_number}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              <button 
                onClick={() => setShowInquiryModal(true)}
                className="btn btn-primary gap-2 !py-4"
              >
                <MessageSquare size={20} />
                Interested
              </button>
              <button 
                onClick={() => window.open(`https://wa.me/91${cow.seller_details?.mobile_number}?text=I'm interested in your ${cow.breed} cow (${cow.tag_name}) listed on Rythu Bazaar`, '_blank')}
                className="btn border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366]/5 gap-2 !py-4"
              >
                WhatsApp
              </button>
            </div>
          </div>
          
          {/* Seller Card */}
          <div className="card p-6 flex items-center gap-4 bg-gradient-to-r from-primary-50 to-transparent border-primary-100/30">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary-600 shadow-sm border border-primary-50">
              <User size={32} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-primary-600 tracking-widest">Farmer</p>
              <h4 className="text-xl font-bold text-neutral-900">{cow.seller_details?.full_name}</h4>
              <p className="text-sm text-neutral-500 font-medium">Registered since Oct 2023 • {cow.village}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-neutral-900/60 backdrop-blur-md">
          <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="bg-white rounded-[2.5rem] w-full max-w-lg p-10 overflow-hidden relative shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-full -mr-16 -mt-16 -z-10 opacity-50"></div>
            
            <h3 className="text-3xl font-display font-black text-neutral-900 mb-2">Send Interest</h3>
            <p className="text-neutral-500 mb-8 font-medium">The seller will contact you shortly about <span className="text-primary-600 font-bold">{cow.tag_name}</span>.</p>
            
            <form onSubmit={submitInquiry} className="space-y-5">
              <div>
                <label className="label">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  className="input-field" 
                  placeholder={user?.full_name || "Your Name"}
                  value={inquiryData.name} 
                  onChange={handleInquiryChange}
                />
              </div>
              <div>
                <label className="label">Mobile Number</label>
                <input 
                  type="text" 
                  name="mobile_number" 
                  className="input-field" 
                  placeholder={user?.mobile_number || "9876543210"}
                  value={inquiryData.mobile_number} 
                  onChange={handleInquiryChange}
                />
              </div>
              <div>
                <label className="label">Message (Optional)</label>
                <textarea 
                  name="message" 
                  rows="3" 
                  className="input-field resize-none" 
                  placeholder="Ask about health, age, or best price..."
                  value={inquiryData.message} 
                  onChange={handleInquiryChange}
                ></textarea>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <button type="button" onClick={() => setShowInquiryModal(false)} className="btn btn-outline">Cancel</button>
                <button type="submit" className="btn btn-primary">Send Now</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ListingDetails;
