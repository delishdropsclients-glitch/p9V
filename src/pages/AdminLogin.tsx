import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Upload, FileText, CheckCircle2, User, Phone } from 'lucide-react';
import Logo from '../components/Logo';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('admin@9v.com');
  const [password, setPassword] = useState('admin123');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate authentication
    navigate('/admin/dashboard');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending the vendor application
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col items-center justify-center px-6 py-12">
      <Logo size={48} className="mb-8" />
      
      <div className="w-full max-w-md bg-card-dark rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl">
        
        {!isSubmitted && (
          <div className="flex p-1 bg-input-dark rounded-xl mb-8">
            <button
              type="button"
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'login' ? 'bg-card-dark text-white shadow-md' : 'text-slate-500'}`}
            >
              Connexion
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'register' ? 'bg-card-dark text-white shadow-md' : 'text-slate-500'}`}
            >
              Devenir Vendeur
            </button>
          </div>
        )}

        {isSubmitted ? (
          <div className="text-center py-8 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-4">Demande Envoyée</h2>
            <p className="text-slate-400 text-sm mb-8">
              Vos documents ont été transmis avec succès. Notre équipe de conformité vérifiera votre identité et vos documents légaux sous 48h.
            </p>
            <button 
              onClick={() => navigate('/')}
              className="w-full bg-white/10 text-white font-bold py-4 rounded-xl hover:bg-white/20 transition-colors"
            >
              Retour à l'accueil
            </button>
          </div>
        ) : activeTab === 'login' ? (
          <div className="animate-in fade-in slide-in-from-left-4">
            <h2 className="text-2xl font-bold mb-2 text-center">Espace Partenaire</h2>
            <p className="text-slate-400 text-sm text-center mb-8">Administrateurs et Vendeurs vérifiés</p>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 pl-12 pr-4 outline-none transition-all" 
                  required 
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-4 pl-12 pr-4 outline-none transition-all" 
                  required 
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-primary text-background-dark font-black py-4 rounded-xl flex items-center justify-center gap-2 glow-primary active:scale-95 transition-all uppercase tracking-widest"
              >
                Se connecter <ArrowRight size={20} />
              </button>
            </form>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-4">
            <h2 className="text-2xl font-bold mb-2 text-center">Rejoindre P9V</h2>
            <p className="text-slate-400 text-sm text-center mb-8">Vendez vos produits sur notre plateforme</p>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input type="text" placeholder="Nom de l'entreprise ou Nom complet" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 pl-12 pr-4 outline-none transition-all" required />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input type="email" placeholder="Email professionnel" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 pl-12 pr-4 outline-none transition-all" required />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input type="tel" placeholder="Numéro de téléphone" className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 pl-12 pr-4 outline-none transition-all" required />
              </div>

              <div className="pt-4 pb-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Vérification d'identité (KYC)</p>
                
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-dashed border-white/20 cursor-pointer hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm">Pièce d'identité</p>
                      <p className="text-xs text-slate-400">Passeport ou CNI (Recto/Verso)</p>
                    </div>
                    <Upload size={20} className="text-slate-500" />
                    <input type="file" className="hidden" required />
                  </label>

                  <label className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-dashed border-white/20 cursor-pointer hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm">Document Légal</p>
                      <p className="text-xs text-slate-400">Kbis, Registre du commerce...</p>
                    </div>
                    <Upload size={20} className="text-slate-500" />
                    <input type="file" className="hidden" required />
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-primary text-background-dark font-black py-4 rounded-xl flex items-center justify-center gap-2 glow-primary active:scale-95 transition-all uppercase tracking-widest mt-4"
              >
                Soumettre le dossier
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
