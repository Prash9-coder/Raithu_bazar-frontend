import React, { useState, useEffect } from 'react';
import { listingAPI, inquiryAPI } from '../api/api';
import { Link } from 'react-router-dom';
import { 
  Plus, Edit2, Trash2, CheckCircle, 
  Eye, MessageSquare, IndianRupee, Tag,
  LayoutDashboard, List, PackageCheck
} from 'lucide-react';
import toast from 'react-hot-toast';

const SellerDashboard = () => {
  const [listings, setListings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('listings');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [listingsRes, inquiriesRes] = await Promise.all([
        listingAPI.getMyListings(),
        inquiryAPI.getList()
      ]);
      setListings(listingsRes.data);
      setInquiries(inquiriesRes.data);
    } catch (err) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await listingAPI.delete(id);
      setListings(listings.filter(l => l.id !== id));
      toast.success('Listing deleted');
    } catch (err) {
      toast.error('Failed to delete listing');
    }
  };

  const handleMarkSold = async (id) => {
    try {
      await listingAPI.markSold(id);
      setListings(listings.map(l => l.id === id ? { ...l, status: 'sold' } : l));
      toast.success('Marked as sold');
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  if (loading) return (
     <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center items-center">
       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
     </div>
  );

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-neutral-100 mb-8 pt-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10">
            <div>
              <h1 className="text-4xl font-display font-black text-neutral-900 mb-2">Seller Dashboard</h1>
              <p className="text-neutral-500 font-medium">Manage your cattle listings and check for interested buyers.</p>
            </div>
            <Link to="/seller/add" className="btn btn-primary gap-2 !py-4 shadow-xl">
              <Plus size={20} />
              Add New Cow
            </Link>
          </div>

          <div className="flex gap-8">
            <button 
              onClick={() => setActiveTab('listings')}
              className={`pb-4 px-2 font-black text-sm tracking-widest uppercase transition-all ${activeTab === 'listings' ? 'text-primary-600 border-b-4 border-primary-600' : 'text-neutral-400'}`}
            >
              MY LISTINGS ({listings.length})
            </button>
            <button 
              onClick={() => setActiveTab('inquiries')}
              className={`pb-4 px-2 font-black text-sm tracking-widest uppercase transition-all ${activeTab === 'inquiries' ? 'text-primary-600 border-b-4 border-primary-600' : 'text-neutral-400'}`}
            >
              BUYER INQUIRIES ({inquiries.length})
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        {activeTab === 'listings' ? (
          <div className="space-y-6">
            {listings.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {listings.map((cow) => (
                  <div key={cow.id} className="card group overflow-hidden border-2 border-transparent hover:border-primary-100 transition-all flex flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img src={cow.images?.[0]?.image || "https://placehold.co/600x400"} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-lg ${cow.status === 'available' ? 'bg-primary-500 text-white' : 'bg-red-500 text-white'}`}>
                        {cow.status}
                      </div>
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-neutral-900 uppercase">{cow.tag_name}</h3>
                          <p className="text-sm font-semibold text-primary-600">{cow.breed}</p>
                        </div>
                        <p className="text-lg font-black text-neutral-900">₹{parseFloat(cow.price).toLocaleString()}</p>
                      </div>
                      
                      <div className="mt-auto pt-6 border-t border-neutral-50 flex items-center justify-between gap-3">
                         <div className="flex gap-2">
                           <Link to={`/seller/edit/${cow.id}`} className="p-2.5 rounded-xl bg-neutral-100 text-neutral-600 hover:bg-primary-100 hover:text-primary-700 transition-colors" title="Edit">
                             <Edit2 size={18} />
                           </Link>
                           <button onClick={() => handleDelete(cow.id)} className="p-2.5 rounded-xl bg-neutral-100 text-neutral-600 hover:bg-red-100 hover:text-red-600 transition-colors" title="Delete">
                             <Trash2 size={18} />
                           </button>
                         </div>
                         <div className="flex gap-2">
                           {cow.status === 'available' && (
                             <button onClick={() => handleMarkSold(cow.id)} className="btn btn-outline !py-2 !px-4 !text-xs !bg-white">
                               Mark Sold
                             </button>
                           )}
                           <Link to={`/listings/${cow.id}`} className="p-2.5 rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200">
                             <Eye size={18} />
                           </Link>
                         </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card p-20 text-center bg-white border-dashed border-2 flex flex-col items-center">
                <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-300 mb-6">
                   <Tag size={40} />
                </div>
                <h3 className="text-2xl font-bold text-neutral-800">No Listings Yet</h3>
                <p className="text-neutral-500 mt-2 mb-8 max-w-sm mx-auto">Ready to sell your cow? Upload details and reach thousands of buyers instantly.</p>
                <Link to="/seller/add" className="btn btn-primary px-8">Add Your First Listing</Link>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.length > 0 ? (
              inquiries.map((inq) => (
                <div key={inq.id} className="card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:translate-x-1 transition-transform border-l-8 border-l-primary-600">
                  <div className="flex gap-6 items-center">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-neutral-100 shadow-inner group shrink-0">
                      <img src={inq.cow_details?.images?.[0]?.image || "https://placehold.co/100x100"} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-black text-primary-600 uppercase italic tracking-tighter">Inquiry for</span>
                        <h4 className="font-display font-black text-neutral-900 border-b-2 border-primary-200">{inq.cow_details?.tag_name}</h4>
                      </div>
                      <h3 className="text-xl font-bold text-neutral-800">{inq.name}</h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm font-medium text-neutral-500">
                        <span className="flex items-center gap-1.5"><MessageSquare size={14} className="text-neutral-300" /> {inq.message || 'No message provided'}</span>
                        <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-neutral-300" /> {new Date(inq.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => window.open(`tel:${inq.mobile_number}`)}
                      className="btn btn-primary gap-2 !py-3 !px-6"
                    >
                      <Plus size={18} />
                      Call {inq.mobile_number}
                    </button>
                    <button 
                      onClick={() => window.open(`https://wa.me/91${inq.mobile_number}?text=Hello ${inq.name}, I received your inquiry for my ${inq.cow_details?.breed} listed on Rythu Bazaar.`, '_blank')}
                      className="p-3 bg-[#25D366] text-white rounded-2xl hover:scale-105 transition-transform"
                    >
                      <MessageSquare size={24} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="card p-20 text-center bg-white border-dashed border-2 flex flex-col items-center">
                <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-300 mb-6">
                   <MessageSquare size={40} />
                </div>
                <h3 className="text-2xl font-bold text-neutral-800">No Inquiries Found</h3>
                <p className="text-neutral-500 mt-2">Buyers will contact you when they are interested in your cattle.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;
