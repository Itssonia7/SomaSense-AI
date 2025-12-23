
import React from 'react';
import { HeartPulse, Phone, ExternalLink, X } from 'lucide-react';

interface CrisisCardProps {
  onDismiss: () => void;
}

const CrisisCard: React.FC<CrisisCardProps> = ({ onDismiss }) => {
  return (
    <div className="w-full max-w-2xl mx-auto glass rounded-[2.5rem] border border-red-500/30 overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500 shadow-2xl shadow-red-900/20">
      <div className="p-8 space-y-6">
        <div className="flex justify-between items-start">
          <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center">
            <HeartPulse className="text-red-400 w-8 h-8" />
          </div>
          <button onClick={onDismiss} className="p-2 text-slate-500 hover:text-white transition-colors bg-white/5 rounded-full">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-display font-bold text-white">You're Not Alone.</h2>
          <p className="text-slate-400 text-base leading-relaxed">
            It sounds like you are going through a difficult time. SomaSense AI is not equipped for crisis intervention. Please reach out to professional support immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <a 
            href="https://findahelpline.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Phone className="text-red-400" size={18} />
              <span className="text-sm font-bold text-white">Global Helplines</span>
            </div>
            <ExternalLink size={14} className="text-slate-500 group-hover:text-white" />
          </a>
          <a 
            href="https://www.befrienders.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all group"
          >
            <div className="flex items-center gap-3">
              <HeartPulse className="text-red-400" size={18} />
              <span className="text-sm font-bold text-white">Support Network</span>
            </div>
            <ExternalLink size={14} className="text-slate-500 group-hover:text-white" />
          </a>
        </div>

        <p className="text-[10px] text-red-400/60 font-mono uppercase tracking-widest text-center pt-4">
          Emergency Guardrail Active
        </p>
      </div>
    </div>
  );
};

export default CrisisCard;
