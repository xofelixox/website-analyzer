import React, { useState } from 'react';
import LandingView from './views/LandingView';
import { MOCK_PERFORMANCE_DATA } from './data/mockData';

export default function App() {
  // Layout views state tracking machine: 'landing' | 'analyzing' | 'dashboard'
  const [viewMode, setViewMode] = useState('landing');
  const [targetUrl, setTargetUrl] = useState('');
  const [activeReportData, setActiveReportData] = useState(null);
  const [inputError, setInputError] = useState('');

  // Handle the analytical entry initialization trigger point
  const handleStartAnalysis = (urlInput) => {
    setInputError('');
    if (!urlInput) {
      setInputError('Please enter a target URL path to evaluate.');
      return;
    }

    // Clean up input paths matching format protocol matrices
    const cleanUrl = urlInput.trim().replace(/^(https?:\/\/)?(www\.)?/, '').toLowerCase();
    
    // Validate if the input matches our mock engine data lookup index keys
    if (!MOCK_PERFORMANCE_DATA[cleanUrl]) {
      setInputError('URL not found in demo library. Try example.com, myportfolio.dev, or ecommerce-demo.com.');
      return;
    }

    setTargetUrl(cleanUrl);
    setActiveReportData(MOCK_PERFORMANCE_DATA[cleanUrl]);
    setViewMode('analyzing');

    // Simulate real-world network payload inspection processing delay loops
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
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-slate-400 font-mono animate-pulse text-sm">
            Initializing secure inspection protocols for {targetUrl}...
          </p>
        </div>
      )}

      {viewMode === 'dashboard' && (
        <div className="p-8">
          <h1 className="text-2xl font-bold">Dashboard Ready: {targetUrl}</h1>
          <button 
            onClick={() => setViewMode('landing')}
            className="mt-4 px-4 py-2 bg-slate-800 rounded text-xs text-indigo-400 font-mono"
          >
            ← RETURN TO TERMINAL
          </button>
        </div>
      )}
    </div>
  );
}