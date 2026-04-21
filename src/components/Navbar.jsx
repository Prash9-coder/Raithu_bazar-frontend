import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, Search, PlusCircle, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Browse Cows', path: '/catalog', icon: Search },
  ];

  if (user?.role === 'seller') {
    navLinks.push({ name: 'Sell Cow', path: '/seller/add', icon: PlusCircle });
    navLinks.push({ name: 'My Listings', path: '/seller/dashboard', icon: User });
  } else if (user?.role === 'buyer') {
    navLinks.push({ name: 'My Inquiries', path: '/buyer/inquiries', icon: User });
  }

  return (
    <nav className="sticky top-0 z-50 glass border-b border-primary-100 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
            <span className="text-white font-bold text-xl">R</span>
          </div>
          <span className="text-xl font-display font-bold text-primary-900 hidden sm:block">
            Rythu Bazaar
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="flex items-center space-x-1.5 text-neutral-600 hover:text-primary-600 font-medium transition-colors"
            >
              <link.icon size={18} />
              <span>{link.name}</span>
            </Link>
          ))}
          
          {user ? (
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-neutral-200">
              <span className="text-sm text-neutral-500">Hi, <span className="font-semibold text-neutral-800">{user.full_name.split(' ')[0]}</span></span>
              <button 
                onClick={logout}
                className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link to="/login" className="text-primary-700 hover:text-primary-800 font-semibold px-4 py-2">Login</Link>
              <Link to="/register" className="btn btn-primary !py-2 !px-5">Register</Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-neutral-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-neutral-100 shadow-xl p-4 flex flex-col space-y-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 text-neutral-700 font-medium p-2 hover:bg-primary-50 rounded-lg"
            >
              <link.icon size={20} />
              <span>{link.name}</span>
            </Link>
          ))}
          <hr />
          {user ? (
            <button onClick={() => { logout(); setIsOpen(false); }} className="flex items-center space-x-3 text-red-500 font-medium p-2">
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link to="/login" onClick={() => setIsOpen(false)} className="btn btn-outline !py-2">Login</Link>
              <Link to="/register" onClick={() => setIsOpen(false)} className="btn btn-primary !py-2">Register</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
