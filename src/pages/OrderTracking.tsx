import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronLeft, Map, Package, Truck, Warehouse } from 'lucide-react';
import { motion } from 'motion/react';

export default function OrderTracking() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(location.state?.success || false);

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background-dark flex flex-col items-center justify-center px-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 rounded-full bg-emerald/10 flex items-center justify-center border border-emerald/20 glow-emerald mb-8"
        >
          <CheckCircle2 size={48} className="text-emerald" />
        </motion.div>
        <h1 className="text-3xl font-bold tracking-tight mb-2 text-center">Order Confirmed!</h1>
        <p className="text-slate-400 text-center mb-8">Thank you for choosing Pièces 9V. Your tech is on its way.</p>
        <div className="w-full max-w-sm bg-card-dark border border-white/5 rounded-3xl p-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Receipt Number</p>
          <p className="text-lg font-mono font-semibold mb-6">#9V-2023-48291</p>
          <div className="h-[1px] bg-white/5 mb-6"></div>
          <p className="text-sm text-slate-400 text-center">Redirecting to tracking...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-dark pb-24">
      <nav className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between border-b border-white/5">
        <button onClick={() => navigate('/')} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-sm font-semibold tracking-tight">Order #9V-48291</h1>
        <div className="w-10"></div>
      </nav>

      <main className="px-6 pt-8">
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center bg-emerald/10 text-emerald px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-emerald/20">
            In Transit
          </div>
          <h2 className="text-3xl font-bold mb-2">Pièces 9V Hub</h2>
          <p className="text-slate-400">Estimated delivery: <span className="text-white font-medium">Tomorrow, 14:00 - 18:00</span></p>
        </header>

        <div className="space-y-8 relative mb-12 pl-4">
          {/* Timeline line */}
          <div className="absolute left-9 top-10 bottom-10 w-0.5 bg-white/10"></div>
          <div className="absolute left-9 top-10 h-1/2 w-0.5 bg-emerald glow-emerald"></div>

          <div className="relative flex gap-6">
            <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-emerald flex items-center justify-center text-background-dark glow-emerald">
              <Package size={20} />
            </div>
            <div className="pt-1">
              <h3 className="text-base font-semibold text-white">Supplier Confirmed</h3>
              <p className="text-sm text-slate-400">Item processed and packed at origin hub.</p>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald mt-1 block">Oct 24, 09:12 AM</span>
            </div>
          </div>

          <div className="relative flex gap-6">
            <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-emerald flex items-center justify-center text-background-dark glow-emerald">
              <Truck size={20} />
            </div>
            <div className="pt-1">
              <h3 className="text-base font-semibold text-white">In Transit</h3>
              <p className="text-sm text-slate-400">En route to regional distribution center.</p>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald mt-1 block">On its way</span>
              
              <div className="mt-4 flex gap-3 overflow-x-auto no-scrollbar pb-2">
                <div className="flex-shrink-0 w-32 aspect-square bg-card-dark rounded-xl overflow-hidden border border-white/5">
                  <img src="https://images.unsplash.com/photo-1586528116311-ad8ed7c50a63?w=500&q=80" alt="Warehouse" className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="flex-shrink-0 w-32 aspect-square bg-card-dark rounded-xl overflow-hidden border border-white/5">
                  <img src="https://images.unsplash.com/photo-1620455800201-7f00aeef12ed?w=500&q=80" alt="Package" className="w-full h-full object-cover opacity-80" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex gap-6 opacity-50">
            <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-slate-400">
              <Warehouse size={20} />
            </div>
            <div className="pt-1">
              <h3 className="text-base font-semibold text-slate-400">Warehouse Ready</h3>
              <p className="text-sm text-slate-500 italic">Package waiting for final mile courier.</p>
            </div>
          </div>
        </div>

        <button className="w-full bg-emerald hover:bg-emerald-600 transition-colors text-background-dark font-bold py-4 rounded-2xl flex items-center justify-center gap-2 glow-emerald">
          <Map size={20} />
          Live Tracking Map
        </button>
      </main>
    </div>
  );
}
