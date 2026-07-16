import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronDown, ChevronUp, Zap } from 'lucide-react';

export default function AuditMatrix({ issues = [] }) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getPriorityStyles = (type) => {
    switch (type.toLowerCase()) {
      case 'critical':
        return { text: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20', badge: 'bg-rose-500/20 text-rose-300' };
      case 'warning':
        return { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', badge: 'bg-amber-500/20 text-amber-300' };
      default:
        return { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', badge: 'bg-emerald-500/20 text-emerald-300' };
    }
  };

  return (
    <div className="bg-slate-900/40 border border-slate-900 backdrop-blur-sm rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-900/60 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-purple-400 font-mono text-[10px] tracking-widest uppercase">
            <Zap className="h-3 w-3" />
            Diagnostic Resolution Core
          </div>
          <h3 className="text-base font-bold text-white tracking-tight">Opportunities & Audits Matrix</h3>
        </div>
        <span className="text-xs font-mono text-slate-500 bg-slate-950 border border-slate-900 px-2.5 py-1 rounded-lg">
          {issues.length} Items Flagged
        </span>
      </div>

      <div className="space-y-2.5">
        {issues.map((issue) => {
          const styles = getPriorityStyles(issue.type);
          const isExpanded = expandedId === issue.id;

          return (
            <div 
              key={issue.id} 
              className={`border rounded-xl transition-all duration-200 bg-slate-950/40 ${isExpanded ? 'border-slate-800 bg-slate-900/10' : 'border-slate-900 hover:border-slate-800'}`}
            >
              {/* Accordion Row Header */}
              <button
                onClick={() => toggleExpand(issue.id)}
                className="w-full flex items-center justify-between p-4 text-left cursor-pointer transition-colors duration-150"
              >
                <div className="flex items-start gap-3 min-w-0 pr-4">
                  {issue.type === 'critical' ? (
                    <AlertCircle className={`h-4.5 w-4.5 mt-0.5 shrink-0 ${styles.text}`} />
                  ) : (
                    <CheckCircle2 className={`h-4.5 w-4.5 mt-0.5 shrink-0 ${styles.text}`} />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-200 tracking-tight group-hover:text-white transition-colors">
                      {issue.title}
                    </p>
                    <p className="text-[11px] text-slate-500 font-sans truncate mt-0.5">
                      {issue.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-[9px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded ${styles.badge}`}>
                    {issue.type}
                  </span>
                  <span className="hidden sm:inline font-mono text-[10px] text-indigo-400 bg-indigo-500/5 border border-indigo-500/10 px-2 py-0.5 rounded">
                    {issue.impact}
                  </span>
                  {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-600" /> : <ChevronDown className="h-4 w-4 text-slate-600" />}
                </div>
              </button>

              {/* Collapsible Panel Body */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-900/60 text-xs text-slate-400 font-sans leading-relaxed animate-fadeIn space-y-3">
                  <p>{issue.longDesc || "No additional parameters generated for this diagnostic entry segment. Adjust server logging thresholds to capture deep stack traces."}</p>
                  <div className="bg-slate-950/80 border border-slate-900 p-3 rounded-lg font-mono text-[11px] text-slate-300 space-y-1">
                    <p className="text-indigo-400 font-bold uppercase tracking-wider text-[9px] mb-1">Recommended Execution:</p>
                    <p>{issue.remediation || "Locate assets in source workspace and execute recommended optimization pipelines."}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}