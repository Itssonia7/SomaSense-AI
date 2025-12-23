
import React from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

interface ConsentModalProps {
  onConfirm: () => void;
}

const ConsentModal: React.FC<ConsentModalProps> = ({ onConfirm }) => {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" />
      <div className="relative glass max-w-lg w-full rounded-[2.5rem] p-8 border border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center mb-2">
            <ShieldAlert className="text-cyan-400 w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-display font-bold text-white">Legal & Safety Protocol</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              SomaSense AI is an <span className="text-cyan-400 font-bold">educational prototype</span> exploring psychosomatic theory. It utilizes AI to map emotions to physiological sensations for self-awareness purposes.
            </p>
          </div>

          <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5 text-left space-y-3">
            <div className="flex gap-3">
              <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300">Not a medical device or a substitute for professional diagnosis.</p>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300">Does not provide medical treatment or health interventions.</p>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300">Always consult a qualified physician for health concerns.</p>
            </div>
          </div>

          <button
            onClick={onConfirm}
            className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-2xl shadow-lg shadow-cyan-500/20 transition-all transform active:scale-95 flex items-center justify-center gap-2"
          >
            I Understand & Agree
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsentModal;
