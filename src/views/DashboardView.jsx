import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import ScoreCircle from '../components/ScoreCircle';
import StatsGrid from '../components/StatsGrid';
import PerformanceChart from '../components/PerformanceChart';
import AuditMatrix from '../components/AuditMatrix';

export default function DashboardView({ reportData, onDisconnect }) {
  // CRITICAL SAFETY SHIELD: Detect if context dataset failed to transition
  if (!reportData || !reportData.scores) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl max-w-md space-y-4">
          <p className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider">Telemetry Routing Fault</p>
          <h3 className="text-white font-bold text-base">Dashboard Data Stream Uninitialized</h3>
          <p className="text-xs text-slate-400 leading-relaxed">The application switched view states, but data injection was interrupted or undefined.</p>
          <button 
            onClick={onDisconnect}
            className="w-full mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-medium transition-colors"
          >
            Return to Master Console
          </button>
        </div>
      </div>
    );
  }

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
            System Score: {reportData.scores.overallHealth}%
          </span>
        </div>
      </div>

      {/* Main Four-Point Gauge Cluster Layout Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ScoreCircle score={reportData.scores.performance} label="Performance" />
        <ScoreCircle score={reportData.scores.accessibility} label="Accessibility" />
        <ScoreCircle score={reportData.scores.bestPractices} label="Best Practices" />
        <ScoreCircle score={reportData.scores.seo} label="SEO Framework" />
      </div>

      {/* Historical Time-Series Core Analytics Trend Rendering Array */}
      <PerformanceChart chartData={reportData.history} />

      {/* Actionable Diagnostics Opportunities Matrix Accordion Array */}
      <AuditMatrix issues={reportData.issues} />

      {/* Infrastructure Diagnostic Vitals Row Block */}
      <StatsGrid reportData={reportData} />

    </DashboardLayout>
  );
}