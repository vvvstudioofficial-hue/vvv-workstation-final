
import React, { useState, useCallback } from 'react';
import { generateBrandingQuote } from './services/geminiService';
import { BrandingQuote, QuoteRequest, ClientType } from './types';
import QuoteForm from './components/QuoteForm';
import QuoteResult from './components/QuoteResult';
import Header, { LOGO_URL } from './components/Header';
import { Loader2, AlertCircle, Download, FileText, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [quote, setQuote] = useState<BrandingQuote | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (request: QuoteRequest) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateBrandingQuote(request);
      setQuote(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate quote. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-black selection:text-white">
      <Header />
      
      <main className="max-w-[1440px] mx-auto px-8 md:px-12 py-16 md:py-28 no-print">
        {/* Hero Section - Matching Screenshot with 3-line layout and tight leading */}
        <div className="max-w-5xl mb-32">
          <h2 className="text-[5.5rem] md:text-[8.5rem] font-semibold google-sans-medium tracking-tighter leading-[0.92] text-[#1A1A1A] mb-12">
            VVV Studio<br />Directing<br />Workstation
          </h2>
          <div className="flex flex-col md:flex-row md:items-end gap-12">
             <p className="text-gray-400 text-lg font-light max-w-lg leading-relaxed">
              브랜드 디렉터의 비즈니스 로직을 자동화합니다. VVV Studio만의 프리미엄 기준을 적용하여 VC 레벨의 전략 제안서를 즉시 구축하세요.
            </p>
            <button 
              onClick={() => document.getElementById('config-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 rounded-full border border-gray-100 text-[13px] font-bold tracking-tight hover:bg-gray-50 transition-all flex items-center justify-between min-w-[240px] group shadow-sm"
            >
              <span>Configure Now</span> 
              <ChevronRight size={18} className="text-gray-300 group-hover:text-black group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        <div id="config-section" className="grid grid-cols-1 lg:grid-cols-12 gap-20 border-t border-gray-50 pt-20">
          {/* Workstation Config Panel */}
          <div className="lg:col-span-4 space-y-16">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">Project Configuration</h3>
            </div>
            
            <QuoteForm onGenerate={handleGenerate} isLoading={loading} />
            
            {error && (
              <div className="mt-6 p-5 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600">
                <AlertCircle size={18} />
                <span className="text-[11px] font-medium tracking-tight">{error}</span>
              </div>
            )}
            
            <div className="pt-16 border-t border-gray-50">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300 mb-6">System Logic V2.5</h4>
              <p className="text-[11px] text-gray-300 leading-relaxed uppercase tracking-[0.15em] font-medium">
                VVV Strategic Engine Active.<br />
                Executive Level Directing.<br />
                Global Capital Market Optimized.
              </p>
            </div>
          </div>

          {/* Document Preview Section */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-12">
               <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400">Directing Draft</h3>
               {quote && (
                 <button 
                  onClick={handlePrint}
                  className="px-8 py-3 bg-black text-white rounded-full text-[11px] font-bold tracking-[0.15em] uppercase flex items-center gap-2 hover:bg-zinc-800 transition-all shadow-2xl shadow-black/20"
                 >
                   <Download size={14} />
                   Export Official PDF
                 </button>
               )}
            </div>

            {loading ? (
              <div className="h-full min-h-[850px] flex flex-col items-center justify-center space-y-8 bg-gray-50/50 rounded-[3rem] border border-gray-100/50">
                <Loader2 className="w-16 h-16 animate-spin text-gray-200" strokeWidth={1.5} />
                <div className="text-center space-y-2">
                  <p className="text-sm font-semibold tracking-tight">Synthesizing Proposal...</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-[0.4em] font-bold">AI Intelligence Applied</p>
                </div>
              </div>
            ) : quote ? (
              <div id="quote-container">
                <QuoteResult quote={quote} />
              </div>
            ) : (
              <div className="h-full min-h-[850px] flex flex-col items-center justify-center space-y-10 bg-gray-50/20 border border-dashed border-gray-200 rounded-[3rem] p-12 text-center">
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-50">
                  <FileText className="text-gray-200" size={36} strokeWidth={1.5} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-medium text-gray-300 google-sans-medium tracking-tight">Draft Placeholder</h3>
                  <p className="text-[11px] text-gray-400 max-w-xs mx-auto leading-relaxed uppercase tracking-[0.25em] font-bold">
                    Please configure the project requirements<br />to initialize the drafting engine.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <div className="hidden print:block print-only">
        {quote && <QuoteResult quote={quote} isPrintMode={true} />}
      </div>
      
      <footer className="max-w-[1440px] mx-auto px-12 py-20 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-10 no-print">
        <div className="flex items-center gap-5">
           <img src={LOGO_URL} alt="VVV Studio" className="w-8 h-8 object-contain opacity-20" />
           <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-300">VVV Studio Directing Interface</p>
        </div>
        <p className="text-[10px] text-gray-300 uppercase tracking-[0.25em] font-bold">
          Excellence in Strategic Design © 2024
        </p>
      </footer>
    </div>
  );
};

export default App;
