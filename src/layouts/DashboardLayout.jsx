import React from 'react';
import { LayoutDashboard, AlertTriangle, ShieldCheck, FileText, ArrowLeft, Cpu, HelpCircle } from 'lucide-react';

export default function DashboardLayout({ children, targetUrl, onBack }) {
  const sidebarItems = [
    { icon: LayoutDashboard, label: "Performance Overview", active: true },
    { icon: AlertTriangle, label: "Audit Issues Matrix", active: false },
    { icon: ShieldCheck, label: "Optimization Hub", active: false },
    { icon: FileText, label: "Exported Reports", active: false }
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col selection:bg-indigo-500/30">
      
      {/* Top Fixed Telemetry Navigation Header */}
      <header className="fixed top-0 z-40 w-full backdrop-blur-md bg-slate-950/70 border-b border-slate-900 px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/10">
            <Cpu className="h-4.5 w-4.5 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-tight text-white text-sm">SitePulse</span>
            <span className="text-[9px] font-mono tracking-wider text-slate-400 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded">
              CONSOLE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-slate-900/60 border border-slate-900 px-3 py-1.5 rounded-lg text-xs font-mono">
            <span className="text-slate-500">TARGET:</span>
            <span className="text-indigo-400 font-semibold">{targetUrl}</span>
          </div>
          <button 
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            DISCONNECT
          </button>
        </div>
      </header>

      {/* Main Structural Frame Splitter */}
      <div className="flex flex-1 pt-[61px]">
        
        {/* Left Fixed Structural Sidebar Layout */}
        <aside className="w-64 border-r border-slate-900/80 bg-slate-950/40 hidden md:flex flex-col justify-between p-4 fixed left-0 top-[61px] bottom-0 z-30">
          <div className="space-y-6">
            <div className="space-y-1">
              <p className="text-[10px] font-mono font-bold tracking-wider text-slate-600 uppercase px-3 mb-2">
                Analysis Modules
              </p>
              <nav className="space-y-1">
                {sidebarItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      disabled={!item.active}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium tracking-wide transition-all duration-150 text-left ${
                        item.active 
                          ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/10' 
                          : 'text-slate-500 hover:text-slate-300 cursor-not-allowed opacity-50'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Sidebar System Integrity Indicator Footer */}
          <div className="bg-slate-900/40 border border-slate-900/80 p-3 rounded-xl flex items-center gap-2 text-[11px] font-mono text-slate-500">
            <HelpCircle className="h-3.5 w-3.5 text-slate-600" />
            <span>Environment Secure</span>
          </div>
        </aside>

        {/* Right Fluid Scrollable Core Content Canvas */}
        <main className="flex-1 md:pl-64 min-h-screen bg-slate-950">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6 animate-fadeIn">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}