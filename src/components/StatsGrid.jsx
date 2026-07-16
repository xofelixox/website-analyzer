import React from 'react';
import { ShieldCheck, Monitor, Clock, Wifi } from 'lucide-react';

export default function StatsGrid({ reportData }) {
  const stats = [
    { label: "Network Connectivity Status", value: reportData.status, icon: Wifi, color: "text-emerald-400", bg: "bg-emerald-500/5" },
    { label: "TLS/SSL Cryptography", value: reportData.ssl, icon: ShieldCheck, color: "text-indigo-400", bg: "bg-indigo-500/5" },
    { label: "Core Page Hydration Speed", value: reportData.loadTime, icon: Clock, color: "text-amber-400", bg: "bg-amber-500/5" },
    { label: "Viewport Mobile Friendly Flag", value: reportData.mobileFriendly, icon: Monitor, color: "text-purple-400", bg: "bg-purple-500/5" }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div key={idx} className="bg-slate-900/40 border border-slate-900 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 hover:border-slate-800/80 transition-all duration-200">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${stat.bg}`}>
              <Icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-mono tracking-wide uppercase text-slate-500 truncate">{stat.label}</p>
              <p className="text-sm font-semibold text-white tracking-tight mt-0.5">{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}