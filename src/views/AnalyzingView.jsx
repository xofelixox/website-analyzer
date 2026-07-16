import React, { useState, useEffect } from 'react';
import { Cpu, Terminal, Shield, Activity, Search } from 'lucide-react';

const ANALYSIS_STAGES = [
  { percentage: 0, text: "CONNECTING: Requesting public node gateway headers...", icon: Shield, color: "text-indigo-400" },
  { percentage: 20, text: "DOM_PARSE: Reading structural layout depths via Google Lighthouse...", icon: Search, color: "text-amber-400" },
  { percentage: 45, text: "VITALS_EVAL: Measuring structural Largest Contentful Paint metrics...", icon: Activity, color: "text-emerald-400" },
  { percentage: 70, text: "SEO_AUDIT: Compiling metadata headers and meta tags parsing loops...", icon: Search, color: "text-purple-400" },
  { percentage: 90, text: "SYNCHRONIZING: Reshaping Google performance tracking payloads...", icon: Cpu, color: "text-indigo-400" }
];

export default function AnalyzingView({ targetUrl }) {
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(ANALYSIS_STAGES[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        // Natural asymptotic curve deceleration so the bar never halts abruptly
        let increment = 1.5;
        if (prevProgress > 50) increment = 0.8;
        if (prevProgress > 80) increment = 0.3;
        if (prevProgress > 94) increment = 0.02; // Crawl while waiting for the network line

        const nextProgress = Math.min(prevProgress + increment, 98);
        
        const matchingStage = [...ANALYSIS_STAGES]
          .reverse()
          .find(stage => nextProgress >= stage.percentage);
        
         if (matchingStage && matchingStage.percentage !== currentStage.percentage) {
          setCurrentStage(matchingStage);
         }

        return nextProgress;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [currentStage]);

  const StageIcon = currentStage.icon;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-slate-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-lg w-full space-y-6 bg-slate-900/40 border border-slate-900/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl">
        <div className="flex justify-center">
          <div className="relative h-16 w-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent animate-pulse" />
            <StageIcon className={`h-7 w-7 ${currentStage.color} animate-bounce`} />
          </div>
        </div>

        <div className="space-y-2 text-center">
          <div className="flex items-center justify-center gap-1.5 text-indigo-400 font-mono text-[10px] tracking-widest uppercase">
            <Terminal className="h-3 w-3" />
            Live Network Audit Running
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Auditing {targetUrl}
          </h2>
        </div>

        <div className="space-y-3">
          <div className="w-full bg-slate-950 h-2 rounded-full border border-slate-900 overflow-hidden p-[1px]">
            <div 
              style={{ width: `${progress}%` }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.4)] transition-all duration-300 ease-out"
            />
          </div>
          
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-slate-500 truncate max-w-[85%]">
              {currentStage.text}
            </span>
            <span className="text-indigo-400 font-bold ml-2">
              {Math.floor(progress)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}