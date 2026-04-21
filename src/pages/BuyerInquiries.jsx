import React, { useState, useEffect } from 'react';
import { inquiryAPI } from '../api/api';
import { MessageSquare, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const BuyerInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      const { data } = await inquiryAPI.getList();
      setInquiries(data);
    } catch (err) {
      toast.error('Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
     <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center items-center">
       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
     </div>
  );

  return (
    <div className="bg-neutral-50 min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-display font-black text-neutral-900 mb-2">My Inquiries</h1>
        <p className="text-neutral-500 font-medium mb-10">Track the cattle you are interested in and contact sellers.</p>

        {inquiries.length > 0 ? (
          <div className="space-y-6">
            {inquiries.map((inq) => (
              <div key={inq.id} className="card p-6 flex flex-col md:flex-row gap-6 relative group overflow-hidden">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-neutral-100 shrink-0">
                  <img src={inq.cow_details?.images?.[0]?.image || "https://placehold.co/100x100"} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-neutral-900">Inquiry for {inq.cow_details?.tag_name}</h3>
                    <span className="text-sm font-bold text-primary-600 italic">₹{parseFloat(inq.cow_details?.price).toLocaleString()}</span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm font-medium text-neutral-500 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      Sent on {new Date(inq.created_at).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      {inq.cow_details?.village}, {inq.cow_details?.district}
                    </div>
                  </div>

                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100 italic text-neutral-600 mb-6">
                    "{inq.message || 'No specific message sent'}"
                  </div>
                  
                  <div className="flex gap-4">
                    <Link to={`/listings/${inq.cow_details?.id}`} className="btn btn-outline gap-2 !py-2 !px-4 !text-xs">
                      View Cow Details <ExternalLink size={14} />
                    </Link>
                    <button 
                      onClick={() => window.open(`tel:${inq.cow_details?.seller_details?.mobile_number}`)}
                      className="btn btn-primary gap-2 !py-2 !px-4 !text-xs"
                    >
                      Call Seller
                    </button>
                  </div>
                </div>
                
                {inq.cow_details?.status === 'sold' && (
                  <div className="absolute top-0 right-0 bg-red-500 text-white px-6 py-1 rotate-45 translate-x-4 translate-y-2 text-[10px] font-black uppercase">
                    SOLD
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="card p-20 text-center flex flex-col items-center">
             <MessageSquare size={48} className="text-neutral-200 mb-4" />
             <h3 className="text-xl font-bold text-neutral-800">No Inquiries Yet</h3>
             <p className="text-neutral-500 mt-2 mb-8">Start browsing and contact sellers if you're interested in buying.</p>
             <Link to="/catalog" className="btn btn-primary px-8">Browse Now</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyerInquiries;
