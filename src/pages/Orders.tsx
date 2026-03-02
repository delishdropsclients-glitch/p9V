import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Plus, Truck as TruckIcon, Search, Box } from 'lucide-react';

export default function Orders() {
  const navigate = useNavigate();
  const [trackingCode, setTrackingCode] = useState('');
  const [packages, setPackages] = useState([
    { id: '9V-48291', status: 'In Transit', date: 'Oct 24, 2023', item: 'Studio 9V Headphones' },
    { id: '9V-11024', status: 'Delivered', date: 'Oct 12, 2023', item: 'Alpha-X Tech Jacket' }
  ]);

  const handleAddPackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim()) return;
    
    const newPkg = {
      id: trackingCode.toUpperCase(),
      status: 'Processing',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      item: 'Unknown Item'
    };
    
    setPackages([newPkg, ...packages]);
    setTrackingCode('');
  };

  return (
    <div className="min-h-screen bg-background-dark pb-24">
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between border-b border-white/5">
        <h1 className="text-xl font-bold tracking-tight">Your Orders</h1>
      </header>

      <div className="px-6 pt-6">
        <div className="bg-card-dark rounded-3xl p-6 border border-white/5 mb-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Track New Package</h2>
          <p className="text-xs text-slate-500 mb-4">Which package do you have? Enter your code below.</p>
          <form onSubmit={handleAddPackage} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Enter tracking code..." 
                className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 pl-11 pr-4 outline-none transition-all"
              />
            </div>
            <button 
              type="submit"
              className="bg-primary text-background-dark px-4 rounded-xl font-bold flex items-center justify-center hover:bg-primary-hover transition-colors glow-primary active:scale-95"
            >
              <Plus size={20} />
            </button>
          </form>
        </div>

        <h2 className="text-lg font-bold mb-4">Active Packages</h2>
        
        <div className="space-y-4">
          {packages.map((pkg) => (
            <div 
              key={pkg.id} 
              onClick={() => navigate('/order-tracking')}
              className="bg-card-dark rounded-2xl p-5 border border-white/5 flex items-center gap-4 cursor-pointer hover:border-white/10 transition-colors"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                pkg.status === 'In Transit' ? 'bg-emerald/10 text-emerald glow-emerald' : 
                pkg.status === 'Delivered' ? 'bg-white/10 text-white' : 'bg-primary/10 text-primary glow-primary'
              }`}>
                {pkg.status === 'In Transit' ? <TruckIcon size={20} /> : 
                 pkg.status === 'Delivered' ? <Box size={20} /> : <Package size={20} />}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-white mb-1">{pkg.id}</h3>
                <p className="text-xs text-slate-400 line-clamp-1">{pkg.item}</p>
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${
                  pkg.status === 'In Transit' ? 'text-emerald' : 
                  pkg.status === 'Delivered' ? 'text-slate-400' : 'text-primary'
                }`}>
                  {pkg.status}
                </span>
                <span className="text-xs text-slate-500">{pkg.date}</span>
              </div>
            </div>
          ))}
          
          {packages.length === 0 && (
            <div className="text-center py-12 text-slate-500">
              <Package size={48} className="mx-auto mb-4 opacity-20" />
              <p>No active packages found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
