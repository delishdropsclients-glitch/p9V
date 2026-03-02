import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ArrowRight, Zap } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate('/order-tracking', { state: { success: true } });
    }
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col">
      <nav className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between border-b border-white/5">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 active:scale-95 transition-transform">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-sm font-bold uppercase tracking-widest text-white/90">Checkout</h1>
        <div className="w-10"></div>
      </nav>

      <main className="flex-1 px-6 pt-6 pb-32">
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-10 px-2 relative">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2 relative z-10 bg-background-dark px-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${step >= s ? 'bg-primary text-background-dark glow-primary' : 'bg-white/10 text-white/50'}`}>
                {s}
              </div>
              <span className={`text-[10px] uppercase tracking-tighter ${step >= s ? 'text-primary font-semibold' : 'text-slate-500'}`}>
                {s === 1 ? 'Shipping' : s === 2 ? 'Payment' : 'Review'}
              </span>
            </div>
          ))}
          <div className="absolute left-10 right-10 top-4 h-[1px] bg-white/10 -z-0"></div>
          <div className="absolute left-10 right-10 top-4 h-[1px] bg-primary transition-all duration-300 -z-0" style={{ width: `${(step - 1) * 50}%` }}></div>
        </div>

        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-4">
            <header className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Shipping Address</h2>
              <p className="text-slate-400 text-sm">Where should we send your Pièces 9V order?</p>
            </header>
            <div className="bg-card-dark rounded-3xl p-6 border border-white/5 space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 ml-1">Full Name</label>
                <input type="text" placeholder="Alex Rivers" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 px-5 transition-all outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 ml-1">Street Address</label>
                <input type="text" placeholder="882 Tech Plaza, Suite 402" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 px-5 transition-all outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 ml-1">City</label>
                  <input type="text" placeholder="San Francisco" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 px-5 transition-all outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500 ml-1">Zip Code</label>
                  <input type="text" placeholder="94103" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 px-5 transition-all outline-none" />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 ml-1">Shipping Method</h3>
              <div className="bg-card-dark rounded-2xl border border-primary/30 p-4 flex items-center justify-between glow-primary/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Priority Express</p>
                    <p className="text-xs text-slate-400">Delivered by tomorrow</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-primary">Free</span>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-4">
            <header className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Payment Method</h2>
              <p className="text-slate-400 text-sm">Secure and encrypted transactions.</p>
            </header>
            <div className="space-y-4">
              <div className="bg-card-dark rounded-3xl p-6 border border-primary glow-primary/10 relative overflow-hidden">
                <div className="absolute top-4 right-4 w-4 h-4 rounded-full border-4 border-primary bg-background-dark"></div>
                <h3 className="font-bold mb-4">Credit Card</h3>
                <div className="space-y-4">
                  <input type="text" placeholder="Card Number" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 px-5 outline-none" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 px-5 outline-none" />
                    <input type="text" placeholder="CVC" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 px-5 outline-none" />
                  </div>
                </div>
              </div>
              <div className="bg-card-dark rounded-3xl p-6 border border-white/5 opacity-50 flex items-center justify-between">
                <h3 className="font-bold">Apple Pay</h3>
                <div className="w-4 h-4 rounded-full border border-white/30"></div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-4">
             <header className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Review Order</h2>
              <p className="text-slate-400 text-sm">Please check your details before confirming.</p>
            </header>
            <div className="bg-card-dark rounded-3xl p-6 border border-white/5 space-y-6">
              <div>
                <h3 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2">Shipping To</h3>
                <p className="font-medium">Alex Rivers</p>
                <p className="text-sm text-slate-400">882 Tech Plaza, Suite 402<br/>San Francisco, CA 94103</p>
              </div>
              <div className="h-[1px] bg-white/5"></div>
              <div>
                <h3 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2">Payment</h3>
                <p className="font-medium">Credit Card ending in 4492</p>
              </div>
              <div className="h-[1px] bg-white/5"></div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Subtotal</span>
                  <span>$344.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Shipping</span>
                  <span className="text-primary">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Tax</span>
                  <span>$28.38</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-4">
                  <span className="font-bold">Total</span>
                  <span className="text-2xl font-black text-primary">$372.38</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-dark via-background-dark to-transparent">
        <button 
          onClick={handleNext}
          className="w-full bg-primary text-background-dark font-black py-5 rounded-2xl text-base flex items-center justify-center gap-2 glow-primary active:scale-95 transition-all uppercase tracking-widest"
        >
          {step === 1 ? 'Continue to Payment' : step === 2 ? 'Review Order' : 'Complete Purchase'}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
