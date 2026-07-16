import React, { useState } from 'react';
import LandingView from './views/LandingView';
import AnalyzingView from './views/AnalyzingView';
import DashboardView from './views/DashboardView'; // NEW IMPORT CONFIG
import { MOCK_PERFORMANCE_DATA } from './data/mockData';

export default function App() {
  const [viewMode, setViewMode] = useState('landing');
  const [targetUrl, setTargetUrl] = useState('');
  const [activeReportData, setActiveReportData] = useState(null);
  const [inputError, setInputError] = useState('');

  const handleStartAnalysis = (urlInput) => {
    setInputError('');
    if (!urlInput) {
      setInputError('Please enter a target URL path to evaluate.');
      return;
    }

  // Ensure parsing exactly matches your mockData keys
  const cleanUrl = urlInput.trim().replace(/^(https?:\/\/)?(www\.)?/, '').toLowerCase();
  
  if (!MOCK_PERFORMANCE_DATA[cleanUrl]) {
    setInputError('URL not found in demo library. Try example.com, myportfolio.dev, or ecommerce-demo.com.');
    return;
  }

  setTargetUrl(cleanUrl);
  setActiveReportData(MOCK_PERFORMANCE_DATA[cleanUrl]);
  setViewMode('analyzing');

  setTimeout(() => {
    setViewMode('dashboard');
  }, 2800);
};

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      {viewMode === 'landing' && (
        <LandingView 
          onAnalyze={handleStartAnalysis} 
          errorMsg={inputError}
          clearError={() => setInputError('')}
        />
      )}

      {viewMode === 'analyzing' && (
        <AnalyzingView targetUrl={targetUrl} />
      )}

      {/* FIXED: Dynamic dashboard infrastructure shell components wired up */}
      {viewMode === 'dashboard' && (
        <DashboardView 
          reportData={activeReportData} 
          onDisconnect={() => setViewMode('landing')} 
        />
      )}
    </div>
  );
}