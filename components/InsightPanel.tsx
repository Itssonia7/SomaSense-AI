
import React, { useState, useEffect, useRef } from 'react';
import { BodyPartData, Toolkit } from '../types';
import { 
  Activity, Brain, Wind, Heart, ShieldCheck, Sparkles, Zap, Timer, Utensils, X, Info, ZapOff
} from 'lucide-react';

interface InsightPanelProps {
  data: BodyPartData | null;
  intensity: number;
  onClose?: () => void;
  isMobileDrawer?: boolean;
}

const InsightPanel: React.FC<InsightPanelProps> = ({ data, intensity, onClose, isMobileDrawer = false }) => {
  const [activeTab, setActiveTab] = useState<keyof Toolkit>('fix');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to top when a new result (data) is loaded
  useEffect(() => {
    if (data && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [data?.id, data?.type]);

  if (!data) {
    if (isMobileDrawer) return null;
    return (
      <div className="glass p-8 rounded-[3rem] flex flex-col items-center justify-center text-center h-full border border-white/5 min-h-[400px]">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 animate-pulse">
            <Activity className="text-slate-400 w-8 h-8" />
        </div>
        <h3 className="text-xl sm:text-2xl font-display font-medium text-slate-300 mb-2">Initialize Body Scan</h3>
        <p className="text-slate-500 text-xs sm:text-sm max-w-xs font-mono">Input sensation for somatic analysis...</p>
      </div>
    );
  }

  const isPositive = data.type === 'positive';
  const isArmor = data.type === 'armor';
  const isHard = intensity >= 5;
  
  const isPeace = isPositive && data.id === 'belly';

  const themeText = isPositive ? (isPeace ? 'text-green-400' : 'text-amber-400') : 'text-cyan-400';
  const themeBg = isPositive ? (isPeace ? 'bg-green-500/10' : 'bg-amber-500/10') : 'bg-cyan-500/10';
  const themeBorder = isPositive ? (isPeace ? 'border-green-500/20' : 'border-amber-500/20') : 'border-cyan-500/20';
  const themeGradient = isPositive 
    ? (isPeace ? 'from-green-500/20 to-transparent' : 'from-amber-500/20 to-transparent')
    : 'from-cyan-500/20 to-transparent';

  const tabs: { key: keyof Toolkit; label: string; icon: any; desc: string }[] = [
    { key: 'fix', label: isPositive ? 'EXPAND' : 'BALANCING', icon: Zap, desc: isHard ? 'Hard Expansion' : 'Soft Expansion' },
    { key: 'mind', label: 'MIND', icon: Brain, desc: isHard ? 'Explosive Mental Discharge' : 'Reflective Pause' },
    { key: 'sense', label: 'SENSE', icon: Wind, desc: isHard ? 'High-Intensity Sensory' : 'Gentle Somatic' },
    { key: 'habit', label: 'HABIT', icon: Timer, desc: isHard ? 'Action Integration' : 'Routine Anchor' },
    { key: 'fuel', label: 'FUEL', icon: Utensils, desc: isHard ? 'Mineral Load' : 'Systemic Support' },
  ];

  const currentProtocol = data.toolkit[activeTab][isHard ? 'hard' : 'soft'];

  const panelContent = (
    <div className={`flex flex-col h-full theme-transition ${isMobileDrawer ? 'max-h-[85vh]' : 'max-h-[90vh]'}`}>
      {/* Header - Sticky */}
      <div className={`shrink-0 p-6 border-b border-white/5 bg-gradient-to-r ${themeGradient} flex justify-between items-start transition-all duration-500`}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`px-2 py-0.5 ${themeBg} ${themeText} text-[10px] uppercase tracking-widest rounded font-bold border border-white/10 transition-all duration-500`}>
              {isPositive ? 'VITALITY ACTIVE' : isArmor ? 'ARMOR DETECTED' : 'TENSION CORE'}
            </span>
            <span className={`px-2 py-0.5 bg-white/5 text-[10px] font-mono tracking-tighter rounded transition-colors duration-500 ${isHard ? 'text-red-400' : 'text-green-400'}`}>
              INTENSITY: {intensity} ({isHard ? 'HARD' : 'SOFT'})
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-white tracking-tight">{data.name}</h2>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-white transition-colors bg-white/5 rounded-full">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Main Scrollable Body */}
      <div 
        ref={scrollContainerRef}
        className="p-6 space-y-8 flex-1 overflow-y-auto scroll-smooth custom-scrollbar"
      >
        {/* Root Emotion */}
        <section className="animate-in fade-in slide-in-from-left-4 duration-700">
          <div className={`flex items-center gap-2 ${themeText} mb-1 transition-colors duration-500`}>
            <Heart size={14} />
            <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-70">Somatic Root</h4>
          </div>
          <p className="text-lg sm:text-xl text-slate-100 font-medium italic border-l-2 border-white/10 pl-4 py-1">
            "{data.rootEmotion}"
          </p>
        </section>

        {/* Somatic Pattern Analysis */}
        <section className="bg-slate-900/40 backdrop-blur-md p-5 rounded-2xl border border-white/5 space-y-4 shadow-xl transition-all duration-500">
          <div>
            <div className={`flex items-center gap-2 ${themeText} mb-2 transition-colors duration-500`}>
              <ShieldCheck size={16} />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">Somatic Pattern Analysis</h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-mono opacity-80">{data.explanation}</p>
          </div>
          <div className="pt-4 border-t border-white/5">
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <Info size={14} />
              <h4 className="text-[10px] font-bold uppercase tracking-widest italic">Translation:</h4>
            </div>
            <p className={`text-sm sm:text-base ${isPositive ? (isPeace ? 'text-green-200/90' : 'text-amber-200/90') : 'text-cyan-200/90'} leading-relaxed font-medium italic transition-colors duration-500`}>
              {data.simpleTerms}
            </p>
          </div>
        </section>

        {/* Balance Practices Tabs (Evolution Protocol) */}
        <section className="space-y-4 pb-4">
          <div className={`flex items-center justify-between ${themeText} mb-2 transition-colors duration-500`}>
            <div className="flex items-center gap-2">
              <Sparkles size={16} />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">
                {isPositive ? 'Radiance Amplifiers' : 'Evolution Protocol'}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {isHard ? <Zap size={12} className="text-red-400" /> : <ZapOff size={12} className="text-green-400" />}
              <span className="text-[9px] font-mono uppercase font-bold">{isHard ? 'Explosive Release' : 'Regenerative'}</span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1 bg-black/30 backdrop-blur-lg p-1 rounded-xl border border-white/5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex flex-col items-center justify-center py-2 sm:py-3 rounded-lg transition-all duration-500 gap-1 ${
                    isActive 
                      ? `${isPositive ? (isPeace ? 'bg-green-500' : 'bg-amber-500') : 'bg-cyan-500'} text-slate-900 shadow-lg` 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-[8px] font-black uppercase hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className={`min-h-[180px] flex items-center justify-center text-center p-6 sm:p-10 ${themeBg} rounded-2xl border ${themeBorder} relative overflow-hidden group transition-all duration-700 shadow-inner`}>
             <div className="absolute top-0 right-0 p-4 opacity-5">
                 <Sparkles size={120} />
             </div>
            <div className="animate-in fade-in zoom-in-95 duration-700 z-10">
              <h5 className={`text-[10px] font-bold uppercase tracking-widest mb-3 opacity-60 ${themeText} transition-colors duration-500`}>
                {tabs.find(t => t.key === activeTab)?.desc}
              </h5>
              <p className="text-sm sm:text-lg text-slate-100 leading-relaxed font-medium max-w-sm mx-auto">
                {currentProtocol}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );

  if (isMobileDrawer) {
    return (
      <div className={`fixed inset-0 z-[100] transition-opacity duration-500 ${data ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
        <div className={`absolute bottom-0 left-0 right-0 glass rounded-t-[3rem] drawer-shadow transition-transform duration-700 ease-out transform ${data ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="w-12 h-1 bg-slate-700/50 rounded-full mx-auto my-3" />
          {panelContent}
        </div>
      </div>
    );
  }

  return (
    <div className={`glass rounded-[3rem] overflow-hidden shadow-2xl h-full flex flex-col`}>
      {panelContent}
    </div>
  );
};

export default InsightPanel;
