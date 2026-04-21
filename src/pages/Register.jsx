import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Phone, MapPin, Lock, ArrowRight, Loader, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState('seller'); // default to seller
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    full_name: '',
    mobile_number: '',
    village: '',
    district: '',
    state: 'Andhra Pradesh',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await register({ ...formData, role });
    setLoading(false);
    if (success) navigate('/login');
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen py-20 px-4 flex items-center justify-center relative overflow-hidden bg-white">
      <div className="absolute top-0 left-0 -z-10 w-[600px] h-[600px] bg-primary-50 rounded-full blur-3xl -ml-64 -mt-32"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl w-full grid md:grid-cols-5 bg-white rounded-[2.5rem] shadow-2xl shadow-primary-900/10 overflow-hidden border border-neutral-100"
      >
        <div className="md:col-span-2 bg-primary-600 p-10 text-white flex flex-col justify-between relative">
          <div className="relative z-10">
            <h2 className="text-4xl font-display font-black mb-6">Join Our Community</h2>
            <p className="text-primary-100 mb-10 text-lg leading-relaxed font-medium">Be part of the largest livestock network in Andhra & Telangana.</p>
            
            <ul className="space-y-6">
              <li className="flex items-center gap-3">
                <CheckCircle2 size={24} className="text-primary-200 shrink-0" />
                <span className="font-semibold">Direct Buyer Access</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 size={24} className="text-primary-200 shrink-0" />
                <span className="font-semibold">Zero Commission Fees</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 size={24} className="text-primary-200 shrink-0" />
                <span className="font-semibold">Rural Trust Network</span>
              </li>
            </ul>
          </div>
          
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mb-24 blur-2xl"></div>
          
          <div className="mt-20 pt-10 border-t border-primary-500/50">
             <Link to="/login" className="flex items-center gap-2 font-bold hover:translate-x-1 transition-transform">
               Already registered? Log In <ArrowRight size={18} />
             </Link>
          </div>
        </div>

        <div className="md:col-span-3 p-10">
          <div className="mb-10 p-1.5 bg-neutral-100 rounded-2xl flex">
            <button 
              onClick={() => setRole('seller')}
              className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${role === 'seller' ? 'bg-white shadow-md text-primary-600' : 'text-neutral-500'}`}
            >
              AS SELLER (FARMER)
            </button>
            <button 
              onClick={() => setRole('buyer')}
              className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${role === 'buyer' ? 'bg-white shadow-md text-primary-600' : 'text-neutral-500'}`}
            >
               AS BUYER
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input name="full_name" type="text" required className="input-field !pl-12" placeholder="Ex: Ramu Rao" onChange={handleInputChange} />
                </div>
              </div>
              <div>
                <label className="label">Username</label>
                <input name="username" type="text" required className="input-field" placeholder="Ex: ramu123" onChange={handleInputChange} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Mobile Number</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input name="mobile_number" type="text" required className="input-field !pl-12" placeholder="9876543210" onChange={handleInputChange} />
                </div>
              </div>
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input name="password" type="password" required className="input-field !pl-12" placeholder="••••••••" onChange={handleInputChange} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
               <div className="col-span-1">
                <label className="label">Village</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input name="village" type="text" required className="input-field !pl-12" placeholder="Village" onChange={handleInputChange} />
                </div>
              </div>
              <div>
                <label className="label">District</label>
                <input name="district" type="text" required className="input-field" placeholder="District" onChange={handleInputChange} />
              </div>
              <div>
                <label className="label">State</label>
                <select name="state" className="input-field" onChange={handleInputChange}>
                   <option value="Andhra Pradesh">Andhra Pradesh</option>
                   <option value="Telangana">Telangana</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn btn-primary w-full py-4 mt-6 gap-2 text-lg"
            >
              {loading ? <Loader className="animate-spin" size={24} /> : 'Create Account'}
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>
          
          <p className="mt-6 text-sm text-center text-neutral-400 font-medium">
            By registering, you agree to our Terms of Service & Privacy Policy specific to cattle trading.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
