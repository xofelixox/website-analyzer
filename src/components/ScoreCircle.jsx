import React from 'react';

export default function ScoreCircle({ score, label }) {
  // Determine corporate status boundaries and dynamic color hex values
  const getColorClasses = (val) => {
    if (val >= 90) return { stroke: 'stroke-emerald-500', text: 'text-emerald-400', bg: 'bg-emerald-500/5', shadow: 'shadow-emerald-500/10' };
    if (val >= 50) return { stroke: 'stroke-amber-500', text: 'text-amber-400', bg: 'bg-amber-500/5', shadow: 'shadow-amber-500/10' };
    return { stroke: 'stroke-rose-500', text: 'text-rose-400', bg: 'bg-rose-500/5', shadow: 'shadow-rose-500/10' };
  };

  const theme = getColorClasses(score);
  
  // Math for rendering SVG circular stroke rings cleanly
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`bg-slate-900/40 border border-slate-900 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center justify-center text-center group hover:border-slate-800 transition-all duration-300 shadow-xl ${theme.shadow}`}>
      <div className="relative w-24 h-24 flex items-center justify-center">
        
        {/* SVG Circle Canvas Matrix */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          {/* Base Background Track Ring */}
          <circle
            cx="40"
            cy="40"
            r={radius}
            className="stroke-slate-800"
            strokeWidth="5"
            fill="transparent"
          />
          {/* Animated Accent Foreground Metrics Ring */}
          <circle
            cx="40"
            cy="40"
            r={radius}
            className={`transition-all duration-1000 ease-out fill-transparent ${theme.stroke}`}
            strokeWidth="5.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        
        {/* Digital Value Centered Text Badge */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-xl font-mono font-extrabold tracking-tight ${theme.text}`}>
            {score}
          </span>
        </div>
      </div>
      
      <span className="text-xs font-medium tracking-wide text-slate-300 mt-3 group-hover:text-white transition-colors duration-200">
        {label}
      </span>
    </div>
  );
}