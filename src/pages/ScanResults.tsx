import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, MoreHorizontal, Bell, Sparkles } from 'lucide-react';
import { products } from '../data/products';

export default function ScanResults() {
  const navigate = useNavigate();
  const location = useLocation();
  const scannedImage = location.state?.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80';

  return (
    <div className="min-h-screen bg-background-dark pb-24">
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl px-4 h-16 flex items-center justify-between border-b border-white/5">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-start">
          <ChevronLeft size={24} />
        </button>
        <span className="font-bold tracking-widest uppercase text-sm italic">PIÈCES 9V</span>
        <button className="w-10 h-10 flex items-center justify-end">
          <MoreHorizontal size={24} />
        </button>
      </header>

      <div className="px-6 pt-6">
        <div className="flex items-center gap-2 text-primary mb-4">
          <Sparkles size={16} />
          <span className="text-xs font-bold tracking-widest uppercase">AI Analysis Complete</span>
        </div>
        <h1 className="text-3xl font-bold mb-6">Scan Results</h1>

        <div className="bg-card-dark rounded-3xl border border-white/5 overflow-hidden mb-8 relative">
          <div className="absolute top-4 left-4 bg-red-500/20 text-red-500 text-xs font-bold px-3 py-1 rounded-full border border-red-500/30 z-10 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            OUT OF STOCK
          </div>
          
          <div className="aspect-[4/3] bg-white/5 relative">
            <img src={scannedImage} alt="Scanned product" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-card-dark to-transparent"></div>
            
            <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex justify-between items-end">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-300 font-bold mb-1">Product Detected</p>
                <p className="text-lg font-bold">9V Velocity Pro</p>
              </div>
              <p className="text-xl font-black">$189.00</p>
            </div>
          </div>

          <div className="p-5">
            <div className="flex gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 flex-shrink-0">
                <span className="font-bold">i</span>
              </div>
              <div>
                <h3 className="font-bold text-sm mb-1">Product currently unavailable</h3>
                <p className="text-xs text-slate-400 leading-relaxed">This model is in high demand and will be back in stock shortly.</p>
              </div>
            </div>
            <button className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center justify-center gap-2 transition-colors">
              <Bell size={18} />
              Notify me when available
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Similar Suggestions</h2>
          <button className="text-primary text-xs font-bold">See all &gt;</button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {products.slice(1, 5).map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-card-dark rounded-2xl p-3 border border-white/5 cursor-pointer"
            >
              <div className="aspect-square rounded-xl bg-white/5 mb-3 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">{product.category}</p>
              <h3 className="font-semibold text-sm mb-1 line-clamp-1">{product.name}</h3>
              <span className="text-indigo-400 font-bold">${product.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
