import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';

export default function DashboardView({ reportData, onDisconnect }) {
  return (
    <DashboardLayout targetUrl={reportData.url} onBack={onDisconnect}>
      
      {/* Top Banner Contextual Summary Indicator */}
      <div className="bg-slate-900/30 border border-slate-900 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 backdrop-blur-sm">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Performance Summary Report</h2>
          <p className="text-xs text-slate-400 font-sans">Comprehensive diagnostic analysis values for architectural telemetry processing arrays.</p>
        </div>
        <div className="flex gap-2 font-mono text-[11px]">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">
            SSL: {reportData.ssl}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/10">
            Load Time: {reportData.loadTime}
          </span>
        </div>
      </div>

      {/* Temporary Placeholder Grid Slot (We will replace this next) */}
      <div className="p-8 border border-dashed border-slate-800 rounded-2xl text-center text-xs text-slate-500 font-mono">
        Telemetry Metric Components Component Slots Initialized. Ready for Core Gauge integration loops.
      </div>

    </DashboardLayout>
  );
}