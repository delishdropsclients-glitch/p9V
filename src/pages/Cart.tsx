import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { products } from '../data/products';

export default function Cart() {
  const navigate = useNavigate();
  const cartItems = [
    { ...products[4], quantity: 1 },
    { ...products[5], quantity: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-32 text-gray-900">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl px-4 h-16 flex items-center justify-between border-b border-gray-200">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-start text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <span className="font-bold tracking-widest uppercase text-sm text-gray-900">Mon Panier</span>
        <div className="w-10"></div>
      </header>

      <div className="px-6 pt-6">
        <div className="space-y-4 mb-8">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex gap-4">
              <div className="w-24 h-24 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-sm line-clamp-1 text-gray-900">{item.name}</h3>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">{item.category}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-primary">{item.price.toFixed(2)} €</span>
                  <div className="flex items-center gap-3 bg-gray-100 rounded-full px-2 py-1">
                    <button className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-gray-900">
                      <Minus size={14} />
                    </button>
                    <span className="text-xs font-bold w-4 text-center text-gray-900">{item.quantity}</span>
                    <button className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-gray-900">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Sous-total</span>
            <span className="font-medium text-gray-900">{subtotal.toFixed(2)} €</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Livraison</span>
            <span className="text-primary font-medium">Calculée à l'étape suivante</span>
          </div>
          <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
            <span className="font-bold text-gray-900">Total Estimé</span>
            <span className="text-xl font-black text-gray-900">{subtotal.toFixed(2)} €</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-20 left-0 right-0 p-6 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent z-40">
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full bg-primary text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/30 active:scale-95 transition-transform uppercase tracking-widest"
        >
          Passer à la caisse
        </button>
      </div>
    </div>
  );
}
