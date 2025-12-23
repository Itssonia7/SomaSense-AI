
import React from 'react';
import { BodyPartId, SomaticType } from '../types';

interface AnatomicalMapProps {
  selectedId: BodyPartId | null;
  onSelect: (id: BodyPartId) => void;
  isHeatmapMode: boolean;
  heatmapData: Record<BodyPartId, number>;
  somaticType?: SomaticType;
  stressLevel: number;
  isScanning?: boolean;
}

const AnatomicalMap: React.FC<AnatomicalMapProps> = ({ 
  selectedId, 
  onSelect, 
  isHeatmapMode,
  heatmapData,
  somaticType = 'tension',
  stressLevel,
  isScanning = false
}) => {
  const isPositive = somaticType === 'positive';
  const isArmor = somaticType === 'armor';
  
  // Dynamic glow and pulse based on intensity
  const glowIntensity = stressLevel / 10;
  const pulseDuration = `${5 - (stressLevel * 0.4)}s`;

  const getFillColor = (id: BodyPartId) => {
    if (isHeatmapMode) {
      const val = heatmapData[id] || 0;
      return `rgba(34, 211, 238, ${val / 100})`;
    }
    
    if (!selectedId) return 'rgba(30, 41, 59, 0.05)';

    if (isPositive && stressLevel === 10) {
       return id === 'belly' ? 'rgba(80, 200, 120, 0.5)' : 'rgba(255, 215, 0, 0.4)';
    }

    if (selectedId === id) {
      if (isPositive) {
        if (id === 'belly') return `rgba(80, 200, 120, ${0.2 + glowIntensity * 0.3})`;
        return `rgba(255, 215, 0, ${0.2 + glowIntensity * 0.3})`;
      }
      if (isArmor) return `rgba(6, 182, 212, ${0.1 + glowIntensity * 0.4})`;
      return `rgba(34, 211, 238, ${0.1 + glowIntensity * 0.3})`;
    }
    return 'rgba(30, 41, 59, 0.02)';
  };

  const getStrokeColor = (id: BodyPartId) => {
    if (selectedId === id) {
      if (isPositive) {
        if (id === 'belly') return '#50C878';
        return '#FFD700';
      }
      if (isArmor) return '#0891b2';
      return '#22d3ee';
    }
    return '#1e293b';
  };

  const getPathStyle = (id: BodyPartId) => {
    if (selectedId !== id) return { transition: 'all 0.8s ease-in-out' };
    let color = '34, 211, 238';
    if (isPositive) {
      color = id === 'belly' ? '80, 200, 120' : '255, 215, 0';
    } else if (isArmor) {
      color = '6, 182, 212';
    }
    
    const blur = 20 + stressLevel * 6;
    return {
      filter: `drop-shadow(0 0 ${blur}px rgba(${color}, ${0.4 + glowIntensity * 0.5}))`,
      strokeWidth: 2.5 + (stressLevel / 3.5),
      animationDuration: pulseDuration,
      transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
    };
  };

  const getPathClass = (id: BodyPartId) => {
    const base = "transition-all duration-1000 cursor-pointer ";
    if (selectedId === id) {
      return base + "animate-pulse-radiance";
    }
    return base;
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-6 lg:p-10">
      {/* Scan Line Overlay */}
      {isScanning && (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-20">
          <div className={`absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_25px_rgba(34,211,238,1)] animate-scan transition-all duration-1000 ${isPositive ? 'via-amber-400 shadow-[0_0_25px_rgba(250,204,21,1)]' : ''}`} />
        </div>
      )}

      {/* Metabolic Flush Overlay for Level 10 Joy */}
      {isPositive && stressLevel === 10 && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
          <div className="w-full h-full opacity-15 bg-gradient-to-b from-amber-500 via-transparent to-emerald-500 blur-[180px] animate-pulse-radiance" />
        </div>
      )}

      <svg 
        viewBox="0 0 400 800" 
        className={`w-full h-full max-h-[75vh] lg:max-h-full z-10 transition-all duration-1000 ${isScanning ? 'opacity-70 scale-[1.01]' : 'opacity-100 scale-100'}`}
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="400" height="800" fill="url(#grid)" opacity="0.05" />

        <path 
          d="M200 40 L230 40 C260 40, 280 60, 280 100 L280 120 L340 160 L320 280 L280 260 L280 400 L320 600 L300 750 L260 750 L240 600 L200 550 L160 600 L140 750 L100 750 L80 600 L120 400 L120 260 L80 280 L60 160 L120 120 L120 100 C120 60, 140 40, 170 40 L200 40" 
          stroke={selectedId ? (isPositive && stressLevel === 10 ? '#FFD700' : isPositive ? '#facc15' : '#22d3ee') : '#1e293b'}
          strokeWidth={selectedId ? 1.5 : 1}
          opacity={selectedId ? 0.4 : 0.1}
          className="transition-all duration-1000"
        />

        {/* Path elements with explicit ID matching for smooth breathing transitions */}
        {['head', 'shoulders', 'throat', 'heart', 'arms', 'solar_plexus', 'belly', 'hands', 'thumb_nail', 'upper_thighs', 'feet'].map((id) => (
          <g key={id} onClick={() => onSelect(id as BodyPartId)} className="group">
            {/* Logic for specific path data goes here, reused from the SVG content above but with specific attributes */}
            {id === 'head' && <path d="M200 40 C235 40, 260 70, 260 110 C260 145, 235 170, 200 170 C165 170, 140 145, 140 110 C140 70, 165 40, 200 40" fill={getFillColor('head')} stroke={getStrokeColor('head')} style={getPathStyle('head')} className={getPathClass('head')} />}
            {id === 'shoulders' && (
              <>
                <path d="M140 170 L120 185 L100 210 L140 210 Z" fill={getFillColor('shoulders')} stroke={getStrokeColor('shoulders')} style={getPathStyle('shoulders')} className={getPathClass('shoulders')} />
                <path d="M260 170 L280 185 L300 210 L260 210 Z" fill={getFillColor('shoulders')} stroke={getStrokeColor('shoulders')} style={getPathStyle('shoulders')} className={getPathClass('shoulders')} />
              </>
            )}
            {id === 'throat' && <path d="M185 170 Q200 195 215 170 L210 205 Q200 215 190 205 Z" fill={getFillColor('throat')} stroke={getStrokeColor('throat')} style={getPathStyle('throat')} className={getPathClass('throat')} />}
            {id === 'heart' && <path d="M140 210 L260 210 Q270 240 265 270 L135 270 Q130 240 140 210 Z" fill={getFillColor('heart')} stroke={getStrokeColor('heart')} style={getPathStyle('heart')} className={getPathClass('heart')} />}
            {id === 'arms' && (
              <>
                <path d="M120 210 L100 210 L80 320 L120 320 Z" fill={getFillColor('arms')} stroke={getStrokeColor('arms')} style={getPathStyle('arms')} className={getPathClass('arms')} />
                <path d="M280 210 L300 210 L320 320 L280 320 Z" fill={getFillColor('arms')} stroke={getStrokeColor('arms')} style={getPathStyle('arms')} className={getPathClass('arms')} />
              </>
            )}
            {id === 'solar_plexus' && <path d="M165 315 L235 315 L230 360 L170 360 Z" fill={getFillColor('solar_plexus')} stroke={getStrokeColor('solar_plexus')} style={getPathStyle('solar_plexus')} className={getPathClass('solar_plexus')} />}
            {id === 'belly' && <path d="M135 275 L265 275 Q280 340 260 410 L140 410 Q120 340 135 275 Z" fill={getFillColor('belly')} stroke={getStrokeColor('belly')} style={getPathStyle('belly')} className={getPathClass('belly')} />}
            {id === 'hands' && (
              <>
                <circle cx="50" cy="380" r="18" fill={getFillColor('hands')} stroke={getStrokeColor('hands')} style={getPathStyle('hands')} className={getPathClass('hands')} />
                <circle cx="350" cy="380" r="18" fill={getFillColor('hands')} stroke={getStrokeColor('hands')} style={getPathStyle('hands')} className={getPathClass('hands')} />
              </>
            )}
            {id === 'thumb_nail' && (
              <>
                <circle cx="35" cy="375" r="5" fill={getFillColor('thumb_nail')} stroke={getStrokeColor('thumb_nail')} style={getPathStyle('thumb_nail')} className={getPathClass('thumb_nail')} />
                <circle cx="365" cy="375" r="5" fill={getFillColor('thumb_nail')} stroke={getStrokeColor('thumb_nail')} style={getPathStyle('thumb_nail')} className={getPathClass('thumb_nail')} />
              </>
            )}
            {id === 'upper_thighs' && (
              <>
                <path d="M140 415 L195 415 L195 560 L115 560 Z" fill={getFillColor('upper_thighs')} stroke={getStrokeColor('upper_thighs')} style={getPathStyle('upper_thighs')} className={getPathClass('upper_thighs')} />
                <path d="M205 415 L260 415 L285 560 L205 560 Z" fill={getFillColor('upper_thighs')} stroke={getStrokeColor('upper_thighs')} style={getPathStyle('upper_thighs')} className={getPathClass('upper_thighs')} />
              </>
            )}
            {id === 'feet' && (
              <>
                <path d="M85 745 L145 745 Q155 770 145 780 L85 780 Q75 770 85 745 Z" fill={getFillColor('feet')} stroke={getStrokeColor('feet')} style={getPathStyle('feet')} className={getPathClass('feet')} />
                <path d="M255 745 L315 745 Q325 770 315 780 L255 780 Q245 770 255 745 Z" fill={getFillColor('feet')} stroke={getStrokeColor('feet')} style={getPathStyle('feet')} className={getPathClass('feet')} />
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};

export default AnatomicalMap;
