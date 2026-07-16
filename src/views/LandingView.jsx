import React, { useState } from 'react';
import { Shield, Search, Cpu, Globe, Zap, CheckCircle2 } from 'lucide-react';

export default function LandingView({ onAnalyze, errorMsg, clearError }) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAnalyze(url);
  };

  const handleQuickSelect = (mockUrl) => {
    setUrl(mockUrl);
    clearError();
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      {/* Decorative Top Ambient Light Orbs */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Glass Header Nav System */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/60 border-b border-slate-900/80 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Cpu className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-white text-base">SitePulse</span>
              <span className="text-indigo-400 font-mono text-[10px] ml-1 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">PRO</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Engine Core: v4.2.0_Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Responsive Hero Content Engine */}
      <main className="flex-1 flex items-center justify-center px-4 py-16 max-w-4xl mx-auto w-full">
        <div className="w-full text-center space-y-8">
          
          {/* Main Hero Typography Stack */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300 backdrop-blur-sm">
              <Shield className="h-3.5 w-3.5 text-indigo-400" />
              Next-Gen Enterprise Web Vitals Auditing
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 leading-tight">
              Instant Website Core Performance Profiling
            </h1>
            <p className="text-slate-400 text-base max-w-xl mx-auto font-normal leading-relaxed">
              Analyze multi-layered web architecture metrics instantly. Identify optimization issues across performance layers, accessibility benchmarks, and core SEO matrices.
            </p>
          </div>

          {/* Core URL Entry Control Wrapper */}
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="relative flex items-center p-2 rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-md shadow-2xl focus-within:border-indigo-500/50 transition-all duration-300">
              <div className="flex items-center gap-2 pl-3 flex-1">
                <Globe className="h-5 w-5 text-slate-500" />
                <input 
                  type="text"
                  placeholder="Enter target address URL (e.g., myportfolio.dev)"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if(errorMsg) clearError();
                  }}
                  className="bg-transparent border-none text-white text-sm outline-none w-full placeholder:text-slate-600 font-mono"
                />
              </div>
              <button 
                type="submit"
                className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white rounded-xl text-xs font-semibold tracking-wide shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-98 transition-all duration-200 cursor-pointer"
              >
                <Search className="h-4 w-4" />
                ANALYZE INFRASTRUCTURE
              </button>
            </form>

            {/* Live Synchronous Validation Notification Layer */}
            {errorMsg && (
              <p className="text-rose-400 text-xs font-mono mt-3 text-left pl-3 bg-rose-500/5 border border-rose-500/10 p-2.5 rounded-lg animate-fadeIn">
                ⚠️ ERR_AUDIT_FAULT: {errorMsg}
              </p>
            )}

            {/* Quick Demo Engine Sample Link Selector Array */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs text-slate-500">
              <span className="font-mono text-[11px]">Select Target Demo Matrix:</span>
              {['example.com', 'myportfolio.dev', 'ecommerce-demo.com'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleQuickSelect(item)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] border transition-all duration-200 cursor-pointer ${
                    url === item 
                      ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300 shadow-inner' 
                      : 'bg-slate-900/40 border-slate-900 hover:bg-slate-900/90 hover:border-slate-800 text-slate-400'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Footer Branding Layer */}
      <footer className="w-full text-center py-6 border-t border-slate-900/60 text-xs font-mono text-slate-600">
        SitePulse Telemetry Systems © 2026 // All rights reserved.
      </footer>
    </div>
  );
}