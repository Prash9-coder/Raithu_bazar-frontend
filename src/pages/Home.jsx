import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, PhoneCall, MapPin, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-20 pb-16 px-4 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary-100/50 rounded-full blur-3xl -mr-64 -mt-32"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-secondary-100/50 rounded-full blur-3xl -ml-32 -mb-32"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-primary-100 text-primary-700 text-sm font-bold tracking-wide uppercase mb-6">
              Empowering Telugu Farmers
            </span>
            <h1 className="text-5xl lg:text-7xl font-display font-black text-neutral-900 leading-[1.1] mb-6">
              Raithu Bharosa <br />
              <span className="text-primary-600 italic">Cattle Marketplace</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-10 max-w-lg leading-relaxed">
              The most trusted platform for farmers to buy and sell livestock. Connect directly with buyers and sellers across the state.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/catalog" className="btn btn-primary gap-2">
                Browse Cows <ArrowRight size={20} />
              </Link>
              <Link to="/seller/dashboard" className="btn btn-outline">
                Sell Your Cow
              </Link>
            </div>
            
            <div className="mt-12 flex items-center space-x-8">
              <div>
                <span className="block text-2xl font-bold text-neutral-900">10k+</span>
                <span className="text-sm text-neutral-500 uppercase tracking-wider font-semibold">Cattle Sold</span>
              </div>
              <div className="w-px h-10 bg-neutral-200"></div>
              <div>
                <span className="block text-2xl font-bold text-neutral-900">5k+</span>
                <span className="text-sm text-neutral-500 uppercase tracking-wider font-semibold">Farmers</span>
              </div>
              <div className="w-px h-10 bg-neutral-200"></div>
              <div>
                <span className="block text-2xl font-bold text-neutral-900">4.9/5</span>
                <span className="text-sm text-neutral-500 uppercase tracking-wider font-semibold">Trust Score</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary-900/10 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Farmer with Cow" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent"></div>
            </div>
            
            {/* Floating Info Cards */}
            <div className="absolute -bottom-6 -left-6 glass p-5 rounded-2xl shadow-xl border border-white/50 animate-bounce-slow">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 font-bold uppercase tracking-tighter">Verified</p>
                  <p className="text-sm font-bold text-neutral-800">Healthy Cattle</p>
                </div>
              </div>
            </div>
            
            <div className="absolute top-12 -right-8 glass p-4 rounded-xl shadow-xl border border-white/50 animate-float">
              <p className="text-xs font-bold text-primary-700">Recent Sale</p>
              <p className="text-lg font-black text-neutral-800">₹45,000</p>
              <p className="text-[10px] text-neutral-400">Ongole Breed • Ongole</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-black text-neutral-900 mb-6">Why Choose Rythu Bazaar?</h2>
            <p className="text-lg text-neutral-600">We bridge the gap between rural farmers and potential buyers, making livestock trade transparent and easy.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Users, 
                title: "Direct Connection", 
                desc: "No middlemen involved. Buyers talk directly to farmers for better pricing.",
                color: "bg-blue-50 text-blue-600"
              },
              { 
                icon: ShieldCheck, 
                title: "Verified Listings", 
                desc: "Quality checks and detailed history including vaccination and health status.",
                color: "bg-emerald-50 text-emerald-600"
              },
              { 
                icon: MapPin, 
                title: "Nearby Search", 
                desc: "Find cattle in your own village, district or state with advanced filters.",
                color: "bg-orange-50 text-orange-600"
              }
            ].map((f, i) => (
              <div key={i} className="group p-8 rounded-3xl border border-neutral-100 hover:border-primary-100 hover:bg-primary-50/30 transition-all duration-300">
                <div className={`w-14 h-14 ${f.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <f.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{f.title}</h3>
                <p className="text-neutral-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 px-4 bg-primary-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 border-4 border-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 border-8 border-white rounded-full"></div>
        </div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-display font-black mb-8">Helping Farmers Grow Together</h2>
          <p className="text-xl text-primary-100 mb-12 max-w-3xl mx-auto leading-relaxed opacity-90">
            Our mission is to provide a digital platform for the rural farming community where they can showcase their hard work and get the right value for their livestock. From Ongole bulls to Murrah buffaloes, we host all varieties.
          </p>
          <div className="flex flex-center justify-center space-x-6">
             <Link to="/register" className="btn btn-secondary !px-8">Get Started Now</Link>
             <button className="flex items-center space-x-2 text-white font-bold hover:underline">
               <PhoneCall size={20} />
               <span>Help Line: 1800-456-789</span>
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
