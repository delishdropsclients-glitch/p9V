import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Heart, Share, ShoppingBag, ChevronDown, Download, Sparkles } from 'lucide-react';
import { products } from '../data/products';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id) || products[4]; // Default to headphones if not found

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl px-4 h-16 flex items-center justify-between border-b border-white/5">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-start">
          <ChevronLeft size={24} />
        </button>
        <span className="font-bold tracking-widest uppercase text-sm italic">PIÈCES 9V</span>
        <div className="flex gap-4">
          <button><Heart size={20} /></button>
          <button><Share size={20} /></button>
        </div>
      </header>

      <div className="aspect-square bg-white/5 flex items-center justify-center p-8 relative">
        <img src={product.image} alt={product.name} className="w-full h-full object-contain drop-shadow-2xl" />
      </div>

      <div className="px-6 py-8">
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-3xl font-extrabold tracking-tight">{product.name}</h1>
          <div className="bg-emerald/10 text-emerald text-xs font-bold px-2 py-1 rounded">
            IN STOCK
          </div>
        </div>
        <p className="text-slate-400 mb-6 leading-relaxed">{product.description}</p>

        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="text-sm text-slate-500 block mb-1">Prix</span>
            <span className="text-4xl font-black">{product.price.toFixed(2)} €</span>
            <span className="text-xs text-slate-400 block mt-1 font-medium">~ {new Intl.NumberFormat('fr-FR').format(product.price * 3000)} FC (Taux du jour)</span>
          </div>
          <button 
            onClick={() => navigate('/cart')}
            className="flex-1 bg-primary text-background-dark font-bold py-4 rounded-2xl glow-primary transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <ShoppingBag size={20} />
            Acheter
          </button>
        </div>
      </div>

      <div className="px-6 space-y-4">
        <div className="bg-card-dark rounded-2xl p-5 border border-white/5">
          <button className="w-full flex justify-between items-center">
            <span className="text-lg font-bold">Détails Techniques</span>
            <ChevronDown size={20} className="text-slate-400" />
          </button>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-white/5 rounded-xl">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wider font-bold">Priorité</span>
              <span className="font-medium text-primary">{product.priority}</span>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wider font-bold">Poids</span>
              <span className="font-medium">{product.weight} kg</span>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wider font-bold">Catégorie</span>
              <span className="font-medium">{product.category}</span>
            </div>
          </div>
        </div>

        {product.gallery && product.gallery.length > 0 && (
          <div className="bg-card-dark rounded-2xl p-5 border border-white/5">
            <h3 className="text-lg font-bold mb-4">Galerie Photos</h3>
            <div className="space-y-4">
              {product.gallery.map((img, index) => (
                <div key={index} className="rounded-xl overflow-hidden bg-white/5">
                  <img src={img} alt={`${product.name} - Vue ${index + 1}`} className="w-full h-auto object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-12 px-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={16} className="text-primary" />
          <h2 className="text-lg font-bold">Produits Recommandés</h2>
        </div>
        <div className="bg-primary/5 rounded-3xl p-4 border border-primary/20 glow-primary overflow-hidden">
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {products.slice(0, 3).map(p => (
              <div key={p.id} className="min-w-[140px] bg-card-dark rounded-2xl p-3 border border-white/5">
                <div className="aspect-square rounded-xl bg-white/5 mb-3 p-2 overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-xs font-bold line-clamp-1 mb-1">{p.name}</p>
                <p className="text-primary font-black text-sm">${p.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
