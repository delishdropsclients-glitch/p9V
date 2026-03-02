import React, { useState } from 'react';
import { Search, ShoppingBag, Plus, Heart, User, X } from 'lucide-react';
import { products } from '../data/products';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set());

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newLiked = new Set(likedProducts);
    if (newLiked.has(id)) newLiked.delete(id);
    else newLiked.add(id);
    setLikedProducts(newLiked);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="px-6 pt-12 pb-8">
      <header className="flex justify-between items-center mb-8">
        <Logo size={28} />
        <div className="flex gap-3">
          <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-colors hover:bg-white/10">
            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>
          <button onClick={() => navigate('/cart')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center relative transition-colors hover:bg-white/10">
            <ShoppingBag size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
          </button>
          <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-colors hover:bg-white/10">
            <User size={20} />
          </button>
        </div>
      </header>

      {isSearchOpen && (
        <div className="mb-6 animate-in fade-in slide-in-from-top-2">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un produit, une catégorie..." 
              className="w-full bg-white border border-gray-200 shadow-sm focus:border-primary/50 focus:ring-2 focus:ring-primary/20 text-gray-900 rounded-xl py-3 pl-11 pr-4 outline-none transition-all placeholder:text-gray-400"
            />
          </div>
        </div>
      )}

      <div className="flex gap-3 overflow-x-auto no-scrollbar mb-8">
        {['Tous', 'Consommable', 'Equipement'].map((cat, i) => (
          <button
            key={cat}
            onClick={() => setSearchQuery(cat === 'Tous' ? '' : cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              (searchQuery === cat || (cat === 'Tous' && searchQuery === '')) ? 'bg-primary text-background-dark' : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold">
          {searchQuery ? `Résultats pour "${searchQuery}"` : 'Featured Drops'}
        </h2>
        {!searchQuery && <button className="text-primary text-sm font-medium">See all</button>}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <Search size={48} className="mx-auto mb-4 opacity-20" />
          <p>Aucun produit trouvé pour "{searchQuery}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-card-dark rounded-2xl p-3 border border-white/5 cursor-pointer hover:border-white/10 transition-colors relative group"
            >
              <button 
                onClick={(e) => toggleLike(e, product.id)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center transition-colors"
              >
                <Heart 
                  size={16} 
                  className={likedProducts.has(product.id) ? 'fill-red-500 text-red-500' : 'text-white/70 hover:text-white'} 
                />
              </button>
              <div className="aspect-square rounded-xl bg-white/5 mb-4 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">{product.category}</p>
              <h3 className="font-semibold text-sm mb-2 line-clamp-1">{product.name}</h3>
              <div className="flex justify-between items-center">
                <span className="text-primary font-bold">${product.price.toFixed(2)}</span>
                <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-primary hover:bg-primary hover:text-background-dark transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
