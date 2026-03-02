import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Flashlight, History, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function Scan() {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScan = async (file?: File) => {
    if (!navigator.onLine) {
      setError('No internet connection. Please connect to scan products.');
      return;
    }

    setIsScanning(true);
    setError('');

    try {
      // Simulate AI processing time or actually call Gemini if we have a file
      if (file) {
        const reader = new FileReader();
        reader.onloadend = async () => {
          // We could call Gemini here, but for the demo we'll navigate to results
          // passing the image
          setTimeout(() => {
            navigate('/scan-results', { state: { image: reader.result } });
          }, 2000);
        };
        reader.readAsDataURL(file);
      } else {
        // Simulated camera scan
        setTimeout(() => {
          navigate('/scan-results');
        }, 2000);
      }
    } catch (err) {
      setError('Failed to analyze image. Please try again.');
      setIsScanning(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleScan(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col relative overflow-hidden">
      {/* Camera Viewfinder Simulation */}
      <div className="absolute inset-0 bg-black/80 z-0">
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <img src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80" alt="Camera view" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-transparent to-background-dark"></div>
      </div>

      <header className="relative z-10 px-6 py-6 flex justify-between items-center">
        <div>
          <p className="text-primary text-xs font-bold tracking-widest uppercase">Pièces 9V</p>
          <h1 className="text-xl font-bold">Visual Search</h1>
        </div>
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
          <X size={20} />
        </button>
      </header>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-2">Point your camera at a product or part</h2>
          <p className="text-slate-400 text-sm">AI will identify and find matches instantly</p>
        </div>

        {error && (
          <div className="bg-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm border border-red-500/30 text-center">
            {error}
          </div>
        )}

        <div className="relative w-full max-w-[280px] aspect-square mb-12">
          {/* Viewfinder corners */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-2xl glow-primary"></div>
          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-2xl glow-primary"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-2xl glow-primary"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-2xl glow-primary"></div>
          
          {isScanning && (
            <motion.div 
              className="absolute left-0 right-0 h-1 bg-primary glow-primary"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>

        <div className="flex items-center justify-center gap-8 mb-12">
          <button className="flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
              <Flashlight size={20} />
            </div>
            <span className="text-[10px] font-bold tracking-widest uppercase">Flash</span>
          </button>

          <button 
            onClick={() => handleScan()}
            disabled={isScanning}
            className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center relative active:scale-95 transition-transform"
          >
            <div className="w-16 h-16 rounded-full bg-white"></div>
            {isScanning && (
              <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
            )}
          </button>

          <button className="flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
              <History size={20} />
            </div>
            <span className="text-[10px] font-bold tracking-widest uppercase">Recent</span>
          </button>
        </div>

        <input 
          type="file" 
          accept="image/*" 
          className="hidden" 
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-4 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center gap-3 font-semibold hover:bg-white/10 transition-colors"
        >
          <ImageIcon size={20} className="text-primary" />
          Upload from Gallery
        </button>
      </div>
    </div>
  );
}
