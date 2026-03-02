import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Search, ScanLine, ShoppingCart, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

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
    <div className="min-h-screen bg-background-dark text-slate-100 font-sans pb-20">
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      {!hideNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-background-dark/90 backdrop-blur-xl border-t border-white/5 px-6 py-4 flex justify-between items-center z-50">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-1 transition-colors ${
                  isActive ? item.activeColor || 'text-white' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <Icon size={24} className={isActive && item.activeColor ? 'drop-shadow-[0_0_8px_rgba(0,210,255,0.5)]' : ''} />
                <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
