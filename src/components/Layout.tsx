import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Search, ScanLine, ShoppingCart, Truck, User, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import Logo from './Logo';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { path: '/', icon: () => <Logo size={16} />, label: 'P9V' },
    { path: '/explore', icon: Search, label: 'Rechercher' },
    { path: '/scan', icon: ScanLine, label: 'Scan', activeColor: 'text-primary' },
    { path: '/cart', icon: ShoppingCart, label: 'Panier' },
    { path: '/orders', icon: Truck, label: 'Commandes' },
  ];

  // Hide nav on certain pages like checkout
  const hideNav = ['/checkout', '/scan-results', '/order-tracking'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-background-dark text-slate-100 font-sans flex flex-col">
      {/* Desktop/Web Header */}
      <header className="sticky top-0 z-50 bg-background-dark/90 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <button onClick={() => navigate('/')} className="flex items-center gap-2">
            <Logo size={24} />
            <span className="font-black tracking-widest text-lg">PIÈCES 9V</span>
          </button>
          
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => navigate('/')} className={`text-sm font-bold uppercase tracking-wider transition-colors ${location.pathname === '/' ? 'text-primary' : 'text-slate-400 hover:text-white'}`}>Accueil</button>
            <button onClick={() => navigate('/explore')} className={`text-sm font-bold uppercase tracking-wider transition-colors ${location.pathname === '/explore' ? 'text-primary' : 'text-slate-400 hover:text-white'}`}>Catalogue</button>
            <button onClick={() => navigate('/scan')} className={`text-sm font-bold uppercase tracking-wider transition-colors ${location.pathname === '/scan' ? 'text-primary' : 'text-slate-400 hover:text-white'}`}>Scan IA</button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="w-48 lg:w-64 bg-white/5 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-full py-2 pl-10 pr-4 outline-none transition-all text-sm"
            />
          </div>
          <button onClick={() => navigate('/cart')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center relative transition-colors hover:bg-white/10">
            <ShoppingCart size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
          </button>
          <button onClick={() => navigate('/orders')} className="hidden md:flex w-10 h-10 rounded-full bg-white/5 items-center justify-center transition-colors hover:bg-white/10">
            <Truck size={20} />
          </button>
          <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-colors hover:bg-white/10">
            <User size={20} />
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="flex-1 w-full max-w-7xl mx-auto"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      {/* Footer for Web */}
      <footer className="bg-card-dark border-t border-white/5 py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Logo size={32} className="mb-4" />
            <p className="text-slate-400 text-sm">La première plateforme de pièces détachées moto propulsée par l'IA.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={() => navigate('/')} className="hover:text-primary">Accueil</button></li>
              <li><button onClick={() => navigate('/explore')} className="hover:text-primary">Catalogue</button></li>
              <li><button onClick={() => navigate('/scan')} className="hover:text-primary">Scan IA</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Légal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button className="hover:text-primary">Conditions Générales</button></li>
              <li><button className="hover:text-primary">Politique de Confidentialité</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Partenaires</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={() => navigate('/admin')} className="hover:text-primary">Espace Vendeur</button></li>
              <li><button onClick={() => navigate('/admin')} className="hover:text-primary">Devenir Partenaire</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-sm text-slate-500">
          © 2026 PIÈCES 9V. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}
