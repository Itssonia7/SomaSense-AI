
import React from 'react';
import { LayoutDashboard, History, Users, Settings, LogOut, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface SidebarProps {
  isHeatmapMode: boolean;
  onHeatmapToggle: () => void;
}

const mockChartData = [
  { day: 'Mon', stress: 65 },
  { day: 'Tue', stress: 40 },
  { day: 'Wed', stress: 85 },
  { day: 'Thu', stress: 30 },
  { day: 'Fri', stress: 55 },
  { day: 'Sat', stress: 20 },
  { day: 'Sun', stress: 45 },
];

const Sidebar: React.FC<SidebarProps> = ({ isHeatmapMode, onHeatmapToggle }) => {
  return (
    <div className="w-full lg:w-80 h-full flex flex-col gap-6">
      {/* Navigation */}
      <div className="glass rounded-3xl p-6 border border-white/10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <LayoutDashboard className="text-slate-900" size={20} />
          </div>
          <h1 className="text-xl font-display font-bold tracking-tight">SomaSense <span className="text-cyan-400">AI</span></h1>
        </div>

        <nav className="space-y-2">
          {[
            { icon: LayoutDashboard, label: 'Dashboard', active: true },
            { icon: History, label: 'Mood History', active: false },
            { icon: Users, label: 'Community', active: false },
            { icon: Settings, label: 'Configuration', active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                item.active 
                  ? 'bg-cyan-500/10 text-cyan-400' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Mood History Chart */}
      <div className="glass rounded-3xl p-6 border border-white/10 flex-1">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Stress Metric</h3>
          <TrendingUp className="text-cyan-400" size={16} />
        </div>
        
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 10}}
              />
              <Tooltip 
                contentStyle={{backgroundColor: '#0f172a', borderColor: '#22d3ee', borderRadius: '12px'}}
                itemStyle={{color: '#22d3ee'}}
              />
              <Line 
                type="monotone" 
                dataKey="stress" 
                stroke="#22d3ee" 
                strokeWidth={3} 
                dot={{fill: '#22d3ee', r: 4}} 
                activeDot={{r: 6, stroke: '#fff', strokeWidth: 2}}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <p className="mt-4 text-[11px] text-slate-500 leading-tight">
          System indicates a <span className="text-cyan-400 font-bold">12% decrease</span> in overall cortisol levels compared to last week.
        </p>
      </div>

      {/* Global Heatmap Toggle */}
      <div className="glass rounded-3xl p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200">Global Heatmap</h3>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Live Community Stats</p>
          </div>
          <button 
            onClick={onHeatmapToggle}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${isHeatmapMode ? 'bg-cyan-500' : 'bg-slate-700'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${isHeatmapMode ? 'left-7' : 'left-1'}`} />
          </button>
        </div>
      </div>

      {/* Logout */}
      <button className="flex items-center gap-3 px-6 py-4 text-slate-500 hover:text-red-400 transition-colors mt-auto">
        <LogOut size={18} />
        <span className="text-sm font-bold uppercase tracking-widest">Terminate Session</span>
      </button>
    </div>
  );
};

export default Sidebar;
