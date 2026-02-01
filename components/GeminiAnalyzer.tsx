
import React, { useState } from 'react';
import { analyzeDesign } from '../services/geminiService';
import { DesignAnalysis } from '../types';

const GeminiAnalyzer: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DesignAnalysis | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    const analysis = await analyzeDesign("Analyze this web design focusing on Accessibility, UX Score (0-100), and specific improvements for a modern developer-focused landing page.");
    setResult(analysis);
    setLoading(false);
  };

  return (
    <section id="ai" className="bg-slate-900 py-24 text-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-6">AI-Powered Insights</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Using Gemini 3 Pro, we analyze your Stitch designs in real-time to provide 
              comprehensive feedback on accessibility, user experience, and visual balance.
            </p>
            <button 
              onClick={handleAnalyze}
              disabled={loading}
              className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-3 ${
                loading ? 'bg-slate-700 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : 'Analyze My Design'}
            </button>
          </div>

          <div className="flex-1 w-full">
            {result ? (
              <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 animate-in slide-in-from-right duration-500">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-sm font-bold uppercase tracking-widest text-indigo-400">Design Report</span>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold">{result.uxScore}</span>
                    <span className="text-slate-500 font-medium">/100</span>
                  </div>
                </div>
                
                <div className="mb-8">
                  <h4 className="font-bold text-slate-200 mb-2">Accessibility</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{result.accessibility}</p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-200 mb-3">Key Improvements</h4>
                  <ul className="space-y-3">
                    {result.suggestions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-400">
                        <span className="w-5 h-5 bg-indigo-500/20 text-indigo-400 rounded flex items-center justify-center shrink-0 mt-0.5">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="h-64 border-2 border-dashed border-slate-700 rounded-3xl flex items-center justify-center text-slate-600 italic">
                Awaiting analysis trigger...
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GeminiAnalyzer;
