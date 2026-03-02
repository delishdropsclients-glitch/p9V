import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail, Phone, ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import Logo from '../components/Logo';

export default function Profile() {
  const navigate = useNavigate();
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [inputValue, setInputValue] = useState('');
  const [otp, setOtp] = useState('');

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue) return;
    setStep('otp');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) return;
    // Simulate login success
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col">
      <nav className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between border-b border-white/5">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 active:scale-95 transition-transform">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-sm font-bold uppercase tracking-widest text-white/90">Profil</h1>
        <div className="w-10"></div>
      </nav>

      <main className="flex-1 px-6 pt-12 pb-32 flex flex-col items-center">
        <Logo size={48} className="mb-12" />
        
        <div className="w-full max-w-sm bg-card-dark rounded-3xl p-6 border border-white/5 shadow-2xl">
          <h2 className="text-2xl font-bold mb-2 text-center">Connexion</h2>
          <p className="text-slate-400 text-sm text-center mb-8">
            {step === 'input' ? 'Accédez à votre espace personnel' : 'Entrez le code de vérification'}
          </p>

          {step === 'input' ? (
            <form onSubmit={handleSendCode} className="space-y-6 animate-in fade-in">
              <div className="flex p-1 bg-input-dark rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setAuthMethod('email')}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${authMethod === 'email' ? 'bg-card-dark text-white shadow-md' : 'text-slate-500'}`}
                >
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMethod('phone')}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${authMethod === 'phone' ? 'bg-card-dark text-white shadow-md' : 'text-slate-500'}`}
                >
                  Téléphone
                </button>
              </div>

              <div className="relative">
                {authMethod === 'email' ? (
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                ) : (
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                )}
                <input
                  type={authMethod === 'email' ? 'email' : 'tel'}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={authMethod === 'email' ? 'votre@email.com' : '+33 6 12 34 56 78'}
                  className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 pl-12 pr-4 outline-none transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-background-dark font-black py-4 rounded-xl flex items-center justify-center gap-2 glow-primary active:scale-95 transition-all uppercase tracking-widest"
              >
                Continuer
                <ArrowRight size={20} />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary glow-primary">
                  <ShieldCheck size={32} />
                </div>
              </div>
              
              <div className="text-center mb-6">
                <p className="text-sm text-slate-400">Code envoyé à</p>
                <p className="font-bold text-white">{inputValue}</p>
              </div>

              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="• • • • • •"
                className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 px-4 text-center text-2xl tracking-[1em] outline-none transition-all"
                maxLength={6}
                required
              />

              <button
                type="submit"
                className="w-full bg-primary text-background-dark font-black py-4 rounded-xl flex items-center justify-center gap-2 glow-primary active:scale-95 transition-all uppercase tracking-widest"
              >
                Vérifier
              </button>
              
              <button 
                type="button" 
                onClick={() => setStep('input')}
                className="w-full text-center text-sm text-slate-500 hover:text-white transition-colors"
              >
                Modifier les informations
              </button>
            </form>
          )}
        </div>

        <div className="mt-16 text-center">
          <button onClick={() => navigate('/admin')} className="text-xs text-slate-600 hover:text-primary transition-colors flex items-center justify-center gap-2 mx-auto">
            <Lock size={14} /> Espace Vendeur / Partenaire
          </button>
        </div>
      </main>
    </div>
  );
}
