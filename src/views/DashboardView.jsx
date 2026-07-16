import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import ScoreCircle from '../components/ScoreCircle';
import StatsGrid from '../components/StatsGrid';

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

      {/* Infrastructure Diagnostic Vitals Row Block */}
      <StatsGrid reportData={reportData} />

    </DashboardLayout>
  );
}