
import React, { useState, useEffect } from 'react';
import { Search, Loader2, Menu, AlertTriangle, Sliders, XCircle } from 'lucide-react';
import AnatomicalMap from './components/AnatomicalMap';
import InsightPanel from './components/InsightPanel';
import ConsentModal from './components/ConsentModal';
import CrisisCard from './components/CrisisCard';
import { BodyPartId, SomaticType } from './types';
import { SOMATIC_STATES, EMOTION_MAP } from './constants';
import { mapSensationToState } from './services/geminiService';

const App: React.FC = () => {
  const [selectedStateId, setSelectedStateId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isScanningBody, setIsScanningBody] = useState(false);
  const [stressLevel, setStressLevel] = useState(5);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null);
  const [hasAgreed, setHasAgreed] = useState<boolean>(false);
  const [isCrisis, setIsCrisis] = useState<boolean>(false);

  useEffect(() => {
    const agreed = localStorage.getItem('somasense_consent');
    if (agreed === 'true') {
      setHasAgreed(true);
    }
  }, []);

  const handleAgree = () => {
    localStorage.setItem('somasense_consent', 'true');
    setHasAgreed(true);
  };

  const handleReset = () => {
    setSelectedStateId(null);
    setSearchQuery('');
    setSearchFeedback(null);
    setIsCrisis(false);
  };

  const detectCrisis = (query: string) => {
    const highRiskKeywords = ['suicide', 'kill', 'hurt myself', 'emergency', 'overdose', 'die', 'harm myself'];
    return highRiskKeywords.some(keyword => query.toLowerCase().includes(keyword));
  };

  const findStateLocally = (query: string): string | null => {
    const q = query.toLowerCase();
    
    // Explicit lists for strict sentiment tracking
    const negativeSentimentKeywords = [
      'misunderstood', 'ignored', 'silenced', 'insecure', 'fear', 
      'angry', 'heavy', 'cold', 'worthless', 'lonely', 'afraid', 
      'guilty', 'shame', 'powerless', 'overwhelmed', 'burdened', 'doubt'
    ];

    const positiveSentimentKeywords = [
      'understood', 'authentic', 'confident', 'brave', 'peace', 
      'happy', 'loved', 'joy', 'safe', 'clear', 'focus', 'strong', 'bold'
    ];

    // Priority Rule: Find the last mentioned emotion to determine forced mode
    let lastFoundMode: SomaticType | null = null;
    let lastIndex = -1;

    // Check negatives
    negativeSentimentKeywords.forEach(word => {
      const idx = q.lastIndexOf(word);
      if (idx > lastIndex) {
        lastIndex = idx;
        lastFoundMode = 'tension';
      }
    });

    // Check positives
    positiveSentimentKeywords.forEach(word => {
      // Special logic for "understood" vs "misunderstood"
      if (word === 'understood' && q.includes('misunderstood')) {
          const mIdx = q.lastIndexOf('misunderstood');
          const uIdx = q.lastIndexOf('understood');
          if (mIdx === uIdx - 3) return;
      }
      
      const idx = q.lastIndexOf(word);
      if (idx > lastIndex) {
        lastIndex = idx;
        lastFoundMode = 'positive';
      }
    });

    if (q.trim() === 'misunderstood') lastFoundMode = 'tension';

    for (const [keyword, partId] of Object.entries(EMOTION_MAP)) {
      const regex = new RegExp(`\\b${keyword}\\b`, 'i');
      if (regex.test(q)) {
        const possibleKeys = Object.keys(SOMATIC_STATES).filter(k => SOMATIC_STATES[k].id === partId);
        const radianceKey = possibleKeys.find(k => SOMATIC_STATES[k].type === 'positive');
        const tensionKey = possibleKeys.find(k => SOMATIC_STATES[k].type !== 'positive');

        if (lastFoundMode === 'positive' && radianceKey) return radianceKey;
        if (lastFoundMode === 'tension' && tensionKey) return tensionKey;
        
        return lastFoundMode === 'positive' ? (radianceKey || tensionKey) : (tensionKey || radianceKey);
      }
    }

    return null;
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    if (detectCrisis(searchQuery)) {
      setIsCrisis(true);
      setSelectedStateId(null);
      setSearchQuery('');
      return;
    }

    setIsSearching(true);
    setIsCrisis(false);
    setSearchFeedback(null);
    
    // Recalculate everything from scratch on every submit
    let stateId = findStateLocally(searchQuery);

    if (!stateId) {
      stateId = await mapSensationToState(searchQuery);
    }
    
    if (stateId && SOMATIC_STATES[stateId]) {
      setIsScanningBody(true);
      setSelectedStateId(stateId);
      setTimeout(() => setIsScanningBody(false), 2000);
    } else {
      setSearchFeedback("I can't feel where that lives yet. Can you describe the physical sensation in your body?");
    }
    
    setIsSearching(false);
    setSearchQuery('');
  };

  const selectedData = selectedStateId ? SOMATIC_STATES[selectedStateId] : null;
  const isPositiveMode = selectedData?.type === 'positive';

  return (
    <div className="h-screen w-full bg-[#0f172a] text-slate-100 flex flex-col lg:flex-row overflow-hidden font-sans theme-transition">
      
      {!hasAgreed && <ConsentModal onConfirm={handleAgree} />}

      {/* SIDEBAR */}
      <div className={`fixed inset-0 lg:relative lg:inset-auto z-50 lg:z-10 lg:w-1/4 xl:w-1/5 transition-transform duration-500 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setIsSidebarOpen(false)} />
        <div className="relative w-72 lg:w-full h-full p-6 flex flex-col bg-[#0f172a]/60 backdrop-blur-xl border-r border-white/5 gap-8">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all duration-500 ${isPositiveMode ? 'bg-amber-500 shadow-amber-500/30' : 'bg-cyan-500 shadow-cyan-500/30'}`}>
              <span className="text-slate-900 font-bold">S</span>
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight">SomaSense <span className={isPositiveMode ? 'text-amber-400' : 'text-cyan-400'}>AI</span></h1>
          </div>

          <div className="flex-1 space-y-8">
            <section className="glass p-5 rounded-2xl">
              <div className={`flex items-center gap-2 mb-4 transition-colors duration-500 ${isPositiveMode ? 'text-amber-400' : 'text-cyan-400'}`}>
                <Sliders size={18} />
                <h3 className="text-xs font-bold uppercase tracking-widest">Somatic Intensity</h3>
              </div>
              <input 
                type="range" min="1" max="10" step="1"
                value={stressLevel}
                onChange={(e) => setStressLevel(parseInt(e.target.value))}
                className={`w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-current transition-colors duration-500 ${isPositiveMode ? 'text-amber-400' : 'text-cyan-400'}`}
              />
              <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-500 font-mono">
                <span>RELAXED</span>
                <span className={`text-sm font-bold transition-colors duration-500 ${isPositiveMode ? 'text-amber-400' : 'text-cyan-400'}`}>{stressLevel >= 5 ? 'HARD MODE' : 'SOFT MODE'} ({stressLevel})</span>
                <span>CRITICAL</span>
              </div>
            </section>

            <div className={`glass p-5 rounded-2xl transition-all duration-500 ${isPositiveMode ? 'bg-amber-500/5' : 'bg-cyan-500/5'}`}>
              <h4 className={`text-[10px] font-bold uppercase mb-2 font-mono transition-colors duration-500 ${isPositiveMode ? 'text-amber-400' : 'text-cyan-400'}`}>System Protocol</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                {searchFeedback ? (
                  <span className="text-amber-400/80 italic animate-pulse">{searchFeedback}</span>
                ) : (
                  <>Mapping input to 7-Zone Framework. {selectedStateId ? 'Direct link identified.' : 'Standby for input.'}</>
                )}
              </p>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-white/5">
             <p className="text-[9px] uppercase tracking-widest text-slate-600 font-bold mb-2">Psychosomatic Engine</p>
             <button 
              onClick={handleReset}
              className="w-full py-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg text-[10px] uppercase tracking-widest font-bold transition-all border border-white/5"
             >
               Purge Active Session
             </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT Area */}
      <div className="flex-1 flex flex-col relative h-full overflow-hidden">
        
        <header className="shrink-0 z-40 p-4 lg:p-6 bg-transparent flex items-center gap-4 border-b border-white/5">
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 glass rounded-xl text-slate-400">
            <Menu size={20} />
          </button>
          
          <form onSubmit={handleSearch} className="flex-1 relative group max-w-2xl">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none transition-colors duration-500">
              {isSearching ? <Loader2 className={`animate-spin ${isPositiveMode ? 'text-amber-400' : 'text-cyan-400'}`} size={18} /> : <Search className={`text-slate-500 group-focus-within:${isPositiveMode ? 'text-amber-400' : 'text-cyan-400'}`} size={18} />}
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="E.g., 'I feel confident' or 'I feel misunderstood'..."
              className={`w-full bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl py-3 pl-12 pr-20 text-sm sm:text-base focus:outline-none focus:ring-1 transition-all duration-500 shadow-inner font-medium text-slate-200 ${isPositiveMode ? 'focus:border-amber-500/50 focus:ring-amber-500/20' : 'focus:border-cyan-500/50 focus:ring-cyan-500/20'}`}
            />
            {searchQuery && (
              <button 
                type="button" 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 inset-y-0 flex items-center text-slate-500 hover:text-white transition-colors"
              >
                <XCircle size={18} />
              </button>
            )}
          </form>
        </header>

        {/* Scrollable container for the main layout */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 lg:p-6">
            {isCrisis ? (
              <div className="col-span-full flex items-center justify-center min-h-[400px]">
                <CrisisCard onDismiss={() => setIsCrisis(false)} />
              </div>
            ) : (
              <>
                {/* Anatomical Map Section */}
                <div className="col-span-1 lg:col-span-8 flex flex-col glass rounded-[3rem] relative overflow-hidden h-[500px] lg:h-[calc(100vh-12rem)] min-h-[400px] shadow-2xl">
                  <div className="absolute top-8 left-8 z-10 hidden sm:block">
                      <h3 className={`text-xs font-bold uppercase tracking-[0.2em] mb-1 transition-colors duration-500 ${isPositiveMode ? 'text-amber-400' : 'text-cyan-400'}`}>
                        {isPositiveMode ? 'Vitality Core' : 'Tension Core'}
                      </h3>
                      <p className="text-slate-500 text-[10px] uppercase font-mono tracking-tighter">
                        {isScanningBody ? 'Re-analyzing Somatic Matrix...' : 'Somatic Pattern Analysis: 99.8%'}
                      </p>
                  </div>
                  
                  <AnatomicalMap 
                    selectedId={selectedData?.id || null} 
                    onSelect={(id) => {
                      const matches = Object.keys(SOMATIC_STATES).filter(k => SOMATIC_STATES[k].id === id);
                      const currentTension = matches.find(k => SOMATIC_STATES[k].type !== 'positive');
                      setSelectedStateId(currentTension || matches[0]);
                    }} 
                    isHeatmapMode={false}
                    heatmapData={{}}
                    somaticType={selectedData?.type}
                    stressLevel={stressLevel}
                    isScanning={isScanningBody}
                  />
                </div>

                {/* Insight Panel Section */}
                <div className="col-span-1 lg:col-span-4 lg:h-[calc(100vh-12rem)] lg:min-h-[500px]">
                  <InsightPanel data={selectedData} intensity={stressLevel} />
                </div>
              </>
            )}
          </div>

          {/* Legal Footer - Set to Relative at bottom of content */}
          <footer className="p-8 mt-4 bg-transparent border-t border-white/5 flex flex-col items-center justify-center gap-4 relative">
            <div className="flex items-start gap-3 text-slate-400 max-w-2xl text-center">
              <AlertTriangle size={16} className="shrink-0 mt-0.5 text-amber-500/50" />
              <p className="text-[11px] leading-relaxed uppercase tracking-widest font-medium opacity-60">
                DISCLAIMER: SomaSense AI is an educational prototype exploring psychosomatic theory. It is NOT a medical device and does not provide professional diagnosis or treatment. Always consult a physician for health concerns.
              </p>
            </div>
            <div className="flex items-center gap-6">
               <span className="text-[9px] text-slate-700 font-mono font-black tracking-tighter">RADIANCE_ENGINE_V6.6_STABLE</span>
               <span className="text-[9px] text-slate-700 font-mono font-black tracking-tighter">RESPONSIVE_GRID_PROTOCOL_ACTIVE</span>
            </div>
          </footer>
        </div>

        {/* Mobile Insight Drawer - Kept for mobile-specific toggle if needed, though grid handles it now */}
        <div className="lg:hidden">
          <InsightPanel 
            data={selectedData} 
            intensity={stressLevel}
            isMobileDrawer={true} 
            onClose={() => setSelectedStateId(null)} 
          />
        </div>
      </div>

      <div className={`fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000 ${selectedData ? 'opacity-100' : 'opacity-20'}`}>
        <div className={`absolute top-[-10%] right-[-10%] w-[60%] h-[60%] blur-[120px] rounded-full transition-all duration-1000 ${isPositiveMode ? 'bg-amber-500/20' : 'bg-cyan-500/10'}`} />
        <div className={`absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full transition-all duration-1000 ${isPositiveMode ? 'bg-green-500/20' : 'bg-blue-500/10'}`} />
      </div>
    </div>
  );
};

export default App;
