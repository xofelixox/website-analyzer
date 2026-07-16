import React from 'react';
import { TrendingUp, BarChart2 } from 'lucide-react';

export default function PerformanceChart({ chartData = [] }) {
  // Safe handling of fallback arrays
  const dataPoints = chartData.length > 0 ? chartData : [
    { label: 'Day 1', value: 70 },
    { label: 'Day 2', value: 72 },
    { label: 'Day 3', value: 75 },
    { label: 'Day 4', value: 80 },
    { label: 'Day 5', value: 85 },
    { label: 'Day 6', value: 88 },
    { label: 'Day 7', value: 92 },
  ];

  const highestValue = Math.max(...dataPoints.map(d => d.value), 100);

  return (
    <div className="bg-slate-900/40 border border-slate-900 backdrop-blur-sm rounded-2xl p-5 sm:p-6 space-y-6 shadow-xl">
      
      {/* Visual Header Block */}
      <div className="flex items-center justify-between border-b border-slate-900/60 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-[10px] tracking-widest uppercase">
            <TrendingUp className="h-3 w-3" />
            7-Day Historical Analytics
          </div>
          <h3 className="text-base font-bold text-white tracking-tight">Performance Stability Index</h3>
        </div>
        <div className="h-8 w-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center">
          <BarChart2 className="h-4 w-4 text-slate-400" />
        </div>
      </div>

      {/* Graphical Spark Canvas Area */}
      <div className="pt-4 pb-2">
        <div className="h-44 flex items-end justify-between gap-2.5 sm:gap-4 relative px-1">
          
          {/* Horizontal Grid Metric Help Lines */}
          <div className="absolute inset-x-0 top-0 border-t border-slate-900/50 pointer-events-none flex justify-between text-[9px] font-mono text-slate-600 pt-1">
            <span>MAX STABILITY TIER</span>
            <span>100%</span>
          </div>
          <div className="absolute inset-x-0 top-1/2 border-t border-slate-900/30 pointer-events-none flex justify-between text-[9px] font-mono text-slate-700 pt-1">
            <span>MEDIAN REGIME</span>
            <span>50%</span>
          </div>

          {/* Dynamic Map Loop over Timeline Metrics */}
          {dataPoints.map((point, index) => {
            const heightPercentage = (point.value / highestValue) * 100;
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-3 h-full justify-end group relative">
                
                {/* Floating Tooltip Hover Badge */}
                <div className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-950 border border-slate-800 text-indigo-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow-xl pointer-events-none z-10 whitespace-nowrap">
                  Index: {point.value}%
                </div>

                {/* Vertical Column Bar Fill Track */}
                <div className="w-full bg-slate-950/80 border border-slate-900/60 rounded-t-lg h-full flex items-end overflow-hidden p-[1px]">
                  <div 
                    style={{ height: `${heightPercentage}%` }}
                    className="w-full bg-gradient-to-t from-indigo-600 via-indigo-500 to-purple-500 rounded-t-md group-hover:from-indigo-500 group-hover:to-purple-400 transition-all duration-500 ease-out shadow-[0_0_15px_rgba(99,102,241,0.15)] relative"
                  >
                    <div className="absolute top-0 inset-x-0 h-0.5 bg-white/20" />
                  </div>
                </div>

                {/* Axis Labels */}
                <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-300 transition-colors duration-150 whitespace-nowrap">
                  {point.day || point.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}