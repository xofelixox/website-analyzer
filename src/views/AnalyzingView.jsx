import React, { useState, useEffect } from 'react';
import { Cpu, Terminal, Shield, Activity, Search } from 'lucide-react';

const ANALYSIS_STAGES = [
  { percentage: 0, text: "CONNECTING: Initializing secure handshake protocols...", icon: Shield, color: "text-indigo-400" },
  { percentage: 15, text: "SSL_CHECK: Inspecting certificate authority and encryption layers...", icon: Shield, color: "text-indigo-400" },
  { percentage: 35, text: "DOM_PARSE: Compiling structure element node depth matrices...", icon: Search, color: "text-amber-400" },
  { percentage: 55, text: "VITALS_EVAL: Measuring Largest Contentful Paint metrics...", icon: Activity, color: "text-emerald-400" },
  { percentage: 75, text: "SEO_AUDIT: Verifying canonical metadata and schema architecture...", icon: Search, color: "text-purple-400" },
  { percentage: 90, text: "LIGHTHOUSE_COMP: Finalizing score weight scoring matrices...", icon: Cpu, color: "text-indigo-400" },
  { percentage: 100, text: "SYNCHRONIZING: Pushing telemetry payload to dashboard view...", icon: Cpu, color: "text-indigo-400" }
];

export default function AnalyzingView({ targetUrl }) {
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(ANALYSIS_STAGES[0]);

  useEffect(() => {
    const totalDuration = 2800; // Matches our App.jsx state timeout perfectly
    const intervalTick = 30; 
    const stepIncrement = (100 / totalDuration) * intervalTick;

    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        const nextProgress = Math.min(prevProgress + stepIncrement, 100);
        
        // Find the most appropriate informational text stage based on current percentage progress
        const matchingStage = [...ANALYSIS_STAGES]
          .reverse()
          .find(stage => nextProgress >= stage.percentage);
        
        if (matchingStage && matchingStage.percentage !== currentStage.percentage) {
          setCurrentStage(matchingStage);
        }

        if (nextProgress >= 100) {
          clearInterval(timer);
        }
        return nextProgress;
      });
    }, intervalTick);

    return () => clearInterval(timer);
  }, [currentStage]);

  const StageIcon = currentStage.icon;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Dynamic Background Matrix Blur Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="max-w-lg w-full space-y-6 bg-slate-900/40 border border-slate-900 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl">
        
        {/* Core Animated System Radar Icon */}
        <div className="flex justify-center">
          <div className="relative h-16 w-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent animate-pulse" />
            <StageIcon className={`h-7 w-7 ${currentStage.color} animate-bounce`} />
            <div className="absolute inset-0 border border-indigo-500/20 rounded-2xl animate-ping scale-75 opacity-30" />
          </div>
        </div>

        {/* Text Metrics Readout */}
        <div className="space-y-2 text-center">
          <div className="flex items-center justify-center gap-1.5 text-indigo-400 font-mono text-[10px] tracking-widest uppercase">
            <Terminal className="h-3 w-3" />
            System Audit In Progress
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Analyzing {targetUrl}
          </h2>
        </div>

        {/* The Linear Progress Bar Track */}
        <div className="space-y-3">
          <div className="w-full bg-slate-950 h-2 rounded-full border border-slate-900/60 overflow-hidden relative p-[1px]">
            <div 
              style={{ width: `${progress}%` }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.4)] transition-all duration-75 ease-out"
            />
          </div>
          
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-slate-500 truncate max-w-[80%]">
              {currentStage.text}
            </span>
            <span className="text-indigo-400 font-bold ml-2 shrink-0">
              {Math.floor(progress)}%
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}