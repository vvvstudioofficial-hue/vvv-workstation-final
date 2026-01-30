import React from 'react';
import { BrandingQuote } from '../types';

interface Props {
  quote: BrandingQuote;
  isPrintMode?: boolean;
}

const QuoteResult: React.FC<Props> = ({ quote, isPrintMode = false }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount);
  };

  // 요청하신 로고 이미지 경로 (picture/2)
  const LOGO_URL = "https://lh3.googleusercontent.com/pw/AP1GczOEeLayklF0w0U1O2wy1VlXaVbcKoO-ct85nMJkBLyaW-ATKt9afv41rPhafwN6Icy-cB3StKnQKtVAZvme9-KXuTSiJG2WGKuv_ZyPRN6blq7wThllY4H9wCQWBgGBCzPWkVZ_zhFHjljWZkxJ_N9E=w1688-h1688-s-no-gm?authuser=0";

  return (
    <div className={`bg-[#050505] text-white p-8 md:p-16 font-sans border border-zinc-900 ${isPrintMode ? '' : 'rounded-[2rem] shadow-2xl'} animate-in fade-in zoom-in-95 duration-500`}>
      {/* Top Header */}
      <div className="flex justify-between items-start mb-16">
        <div className="space-y-1">
          <div className="flex items-center gap-4 mb-3">
             {/* 스크린샷의 Workstation 감도를 반영한 메인 로고 교체 */}
             <img 
               src={LOGO_URL} 
               alt="VVV Studio Logo" 
               className="w-12 h-12 object-contain" 
             />
             <h2 className="text-3xl google-sans-medium uppercase tracking-tight">VVV Studio</h2>
          </div>
          <p className="text-lg font-bold tracking-tighter uppercase text-zinc-500 italic">Creative Excellence</p>
        </div>
        <div className="text-[11px] font-black tracking-[0.5em] text-zinc-600 uppercase border-b border-zinc-800 pb-1">
          OFFICIAL QUOTATION
        </div>
      </div>

      <div className="w-full h-[1px] bg-white opacity-20 mb-12"></div>

      {/* Project Summary */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        <div className="md:col-span-8 space-y-0 text-[11px]">
          <div className="grid grid-cols-4 py-4 border-y border-zinc-900 items-center">
            <div className="text-zinc-600 font-black uppercase tracking-widest">Project Name</div>
            <div className="col-span-3 font-semibold text-sm tracking-tight">{quote.project_name}</div>
          </div>
          <div className="grid grid-cols-4 py-4 border-b border-zinc-900 items-center">
            <div className="text-zinc-600 font-black uppercase tracking-widest">Duration</div>
            <div className="col-span-3 font-semibold text-zinc-300">{quote.duration}</div>
          </div>
          <div className="grid grid-cols-4 py-6 border-b border-zinc-900 items-center bg-zinc-900/40">
            <div className="text-zinc-500 font-black uppercase tracking-widest pl-4">Total Amount</div>
            <div className="col-span-3 font-black text-2xl tracking-tighter pr-4 flex justify-between items-baseline">
              <span>₩ {formatCurrency(quote.total_amount)}</span>
              <span className="text-[9px] text-zinc-600 font-black uppercase">(VAT 별도)</span>
            </div>
          </div>
          <div className="grid grid-cols-4 py-4 border-b border-zinc-900 items-center">
            <div className="text-zinc-600 font-black uppercase tracking-widest">Date</div>
            <div className="col-span-3 font-semibold text-zinc-500">{quote.created_at}</div>
          </div>
        </div>

        <div className="md:col-span-4 text-[10px] text-zinc-500 space-y-2 font-medium border-l border-zinc-900 pl-8">
          <p className="text-zinc-200 font-black mb-3 uppercase tracking-wider">Control Hub</p>
          <p className="google-sans-medium text-white text-xs mb-2">VVV Studio Global</p>
          <p>Strategic Design & Brand Directing</p>
          <p>Business ID: 124-81-00000</p>
          <p>Seongsu-dong, Seongdong-gu, Seoul</p>
          <p>T. +82 02. 000. 0000</p>
          <p className="text-zinc-300 font-bold mt-2">direct@vvv-studio.com</p>
        </div>
      </div>

      {/* Itemized Table */}
      <div className="overflow-x-auto mb-20">
        <table className="w-full text-left text-[11px] border-collapse">
          <thead>
            <tr className="border-y-2 border-white/20 uppercase tracking-widest text-zinc-500 font-black">
              <th className="py-5 px-3 w-1/4">서비스 항목 (Item)</th>
              <th className="py-5 px-3 w-2/4">상세 범위 (Scope)</th>
              <th className="py-5 px-3 w-1/4 text-right">금액 (Price)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-900">
            {quote.items.map((item, idx) => (
              <tr key={idx} className="group hover:bg-zinc-900/30 transition-colors">
                <td className="py-8 px-3 align-top">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-zinc-800 rounded-full group-hover:bg-zinc-400 transition-colors"></div>
                    <span className="font-black uppercase tracking-tighter text-zinc-100">{item.name}</span>
                  </div>
                </td>
                <td className="py-8 px-3 align-top">
                  <p className="text-zinc-500 leading-relaxed font-medium text-[10.5px] whitespace-pre-wrap max-w-xl">
                    {item.scope}
                  </p>
                </td>
                <td className="py-8 px-3 align-top text-right font-black tracking-tight text-white tabular-nums">
                  ₩ {formatCurrency(item.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Director's Perspective */}
      <div className="mt-20 pt-16 border-t border-zinc-900 grid grid-cols-1 md:grid-cols-12 gap-16">
        <div className="md:col-span-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-[2px] bg-zinc-800"></div>
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-600">Strategic Director's Note</h4>
          </div>
          <div className="relative pl-6 border-l-2 border-zinc-800">
            <p className="text-xl font-light leading-relaxed text-zinc-200 italic serif pr-12">
              "{quote.directors_note}"
            </p>
          </div>
        </div>
        
        <div className="md:col-span-4 space-y-10">
          <div className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-3xl backdrop-blur-sm">
            <p className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-4">Agreement Policy</p>
            <p className="text-[10px] leading-relaxed text-zinc-500 font-bold">{quote.terms}</p>
          </div>
          <div className="flex items-center gap-5 pl-2">
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700 shadow-2xl relative overflow-hidden">
               {/* 하단 인장 섹션 로고 교체 */}
               <img 
                 src={LOGO_URL} 
                 alt="Sign Logo" 
                 className="w-10 h-10 object-contain relative z-10 opacity-90" 
               />
            </div>
            <div>
              <p className="text-[13px] google-sans-medium text-white uppercase tracking-tighter">Project Lead Director</p>
              <p className="text-[9px] text-zinc-600 uppercase font-black tracking-[0.3em] mt-1">VVV Studio Strategy Division</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Branding Essence */}
      <div className="mt-24 text-center border-t border-zinc-900/50 pt-16">
        <p className="text-[11px] font-black uppercase tracking-[0.5em] text-zinc-700 mb-6">VVV Studio Directing Workflow</p>
        <p className="text-3xl font-light serif italic text-zinc-600 opacity-40 tracking-wider">
          {quote.concept_copy}
        </p>
      </div>
    </div>
  );
};

export default QuoteResult;