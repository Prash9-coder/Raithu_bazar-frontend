import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ListingDetails from './pages/ListingDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import SellerDashboard from './pages/SellerDashboard';
import ManageListing from './pages/ManageListing';
import BuyerInquiries from './pages/BuyerInquiries';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  
  return children;
};

const Footer = () => (
  <footer className="bg-white border-t border-neutral-100 py-12 px-4">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
      <div className="md:col-span-2">
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">R</span>
          </div>
          <span className="text-xl font-display font-bold text-neutral-900">Rythu Bazaar</span>
        </div>
        <p className="text-neutral-500 max-w-sm leading-relaxed">
          The leading platform for cattle trading in rural India. Empowering farmers with technology and trust.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-neutral-900 mb-6">Quick Links</h4>
        <ul className="space-y-4 text-neutral-500 font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/catalog">Browse Cattle</Link></li>
          <li><Link to="/register">Register</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-neutral-900 mb-6">Contact Us</h4>
        <ul className="space-y-4 text-neutral-500 font-medium">
          <li>Support: 1800-456-789</li>
          <li>Email: help@rythubazaar.in</li>
          <li>Vijayawada, Andhra Pradesh</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-neutral-50 text-center text-sm text-neutral-400 font-medium">
      © {new Date().getFullYear()} Rythu Bazaar Cattle Marketplace. All rights reserved.
    </div>
  </footer>
);

// We need to import Link for Footer
import { Link } from 'react-router-dom';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen font-sans selection:bg-primary-100 selection:text-primary-900">
          <Toaster position="top-center" reverseOrder={false} />
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/listings/:id" element={<ListingDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Seller Routes */}
              <Route 
                path="/seller/dashboard" 
                element={
                  <ProtectedRoute role="seller">
                    <SellerDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/seller/add" 
                element={
                  <ProtectedRoute role="seller">
                    <ManageListing />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/seller/edit/:id" 
                element={
                  <ProtectedRoute role="seller">
                    <ManageListing />
                  </ProtectedRoute>
                } 
              />

              <Route 
                path="/buyer/inquiries" 
                element={
                  <ProtectedRoute role="buyer">
                    <BuyerInquiries />
                  </ProtectedRoute>
                } 
              />

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
