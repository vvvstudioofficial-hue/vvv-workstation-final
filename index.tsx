
import React, { useState, useMemo, useRef } from 'react';
import { createRoot } from 'react-dom/client'; // ⭐ 중요: 화면에 그려주는 도구 가져오기
import { Download, Check, AlertCircle, Plus, Minus, ArrowRight, Info } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

// --- [1. Fonts & Styles Setup] ---
const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;900&family=Noto+Sans+KR:wght@300;400;500;700;900&display=swap');
    
    body { font-family: 'Noto Sans KR', sans-serif; margin: 0; }
    .font-eng { font-family: 'Inter', sans-serif; }
    .google-sans-medium { font-family: 'Inter', sans-serif; font-weight: 600; }
  `}</style>
);

export const LOGO_URL = "https://lh3.googleusercontent.com/pw/AP1GczOEeLayklF0w0U1O2wy1VlXaVbcKoO-ct85nMJkBLyaW-ATKt9afv41rPhafwN6Icy-cB3StKnQKtVAZvme9-KXuTSiJG2WGKuv_ZyPRN6blq7wThllY4H9wCQWBgGBCzPWkVZ_zhFHjljWZkxJ_N9E=w1688-h1688-s-no-gm?authuser=0";

// --- [2. Data Setup] ---
// --- [2. Data Setup] ---
// ✅ 수정됨: price(기업용)와 priceB2C(개인용)를 분리했습니다.
const SERVICE_DATA = [
  { 
    id: 'S01', category: 'IDENTITY', categoryKr: '브랜드 아이덴티티', name: 'Standard Identity', nameKr: '로고 및 기초 가이드 시스템', 
    scope: 'Logo Design (3 Types), Color & Font System, Basic Guide', 
    price: 4500000, priceB2C: 3500000 // 👈 개인용 가격 직접 입력
  },
  { 
    id: 'S02', category: 'STRATEGY', categoryKr: '브랜드 전략', name: 'Brand Strategy Deck', nameKr: '시장 분석 및 전략 기획서', 
    scope: 'Market Analysis, Persona, Essence Copywriting (KR/EN)', 
    price: 3000000, priceB2C: 1500000 
  },
  { 
    id: 'S03', category: 'SPACE', categoryKr: '공간 경험', name: 'Spatial Experience', nameKr: '공간 컨셉 및 3D 렌더링', 
    scope: 'Concept Moodboard, 3D Rendering (High-End), CMF Guide', 
    price: 6000000, priceB2C: 5000000 
  },
  { 
    id: 'S04', category: 'PACKAGE', categoryKr: '패키지 디자인', name: 'Package Design System', nameKr: '지기구조 및 인쇄 감리', 
    scope: 'Dieline Structure, Material Selection, Print Supervision', 
    price: 2500000, priceB2C: 1200000 
  },
  { 
    id: 'S05', category: 'DIGITAL', categoryKr: '디지털 에셋', name: 'Digital Presence Kit', nameKr: 'SNS 및 웹 템플릿', 
    scope: 'SNS Templates, Web Asset Elements, Motion Logo', 
    price: 1500000, priceB2C: 800000 
  },
];

// --- [3. Header Component] ---
const Header = ({ onExport, isExporting }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100 no-print">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="VVV Studio" className="w-10 h-10 object-contain" />
            <h1 className="text-xl google-sans-medium text-[#1A1A1A] tracking-tighter font-eng">VVV Studio</h1>
          </div>
          
          <nav className="hidden lg:flex gap-10 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400 font-eng">
            <a href="#" className="text-black transition-colors">Directing Workstation</a>
            <a href="#" className="hover:text-black transition-colors">Project Archive</a>
            <a href="#" className="hover:text-black transition-colors">Billing Logic</a>
            <a href="#" className="hover:text-black transition-colors">Settings</a>
          </nav>
        </div>
        
        <button 
          onClick={onExport}
          disabled={isExporting}
          className="bg-[#1A1A1A] text-white px-6 py-2.5 rounded-full text-[11px] font-bold tracking-tight flex items-center gap-2 hover:bg-black transition-all shadow-sm font-eng disabled:opacity-50"
        >
          {isExporting ? 'Generating PDF...' : 'Export Report'} 
          {!isExporting && <Download size={13} strokeWidth={2.5} />}
        </button>
      </div>
    </header>
  );
};

// --- [4. Main Logic Component] ---
const DirectingWorkstation = () => {
  const [selectedIds, setSelectedIds] = useState(new Set(['S01']));
  const [isRush, setIsRush] = useState(false);
  const [revisionCount, setRevisionCount] = useState(2);
  const [clientType, setClientType] = useState('B2B');
  const [isExporting, setIsExporting] = useState(false);
  const printRef = useRef(null);

  const toggleItem = (id) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const calculation = useMemo(() => {
    let baseTotal = 0;
    const items = [];
    selectedIds.forEach(id => {
      const item = SERVICE_DATA.find(i => i.id === id);
      if (item) {
        const price = clientType === 'B2B' ? item.price : item.price * 0.4;
        baseTotal += price;
        items.push({ ...item, finalPrice: price });
      }
    });

    const rushFee = isRush ? baseTotal * 0.3 : 0;
    let revisionFee = 0;
    if (revisionCount > 2) {
      const extraCnt = revisionCount - 2;
      revisionFee = clientType === 'B2B' ? (baseTotal + rushFee) * 0.1 * extraCnt : 150000 * extraCnt;
    }

    const finalTotal = baseTotal + rushFee + revisionFee;
    return { baseTotal, rushFee, revisionFee, finalTotal, items };
  }, [selectedIds, isRush, revisionCount, clientType]);

  const formatCurrency = (val) => new Intl.NumberFormat('ko-KR').format(Math.round(val));

  const handleExportPDF = async () => {
    if (!printRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(printRef.current, { scale: 2, backgroundColor: '#050505', useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Quote_VVVStudio_${new Date().toISOString().slice(0,10)}.pdf`);
    } catch (error) {
      console.error("PDF Export Failed", error);
      alert("견적서 생성 중 오류가 발생했습니다.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#1A1A1A] pb-32">
      <FontStyles />
      <Header onExport={handleExportPDF} isExporting={isExporting} />

      <main className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 font-eng">
            Directing <br className="md:hidden" />Configurator.
          </h2>
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 md:items-start max-w-4xl">
             <p className="text-zinc-500 text-sm md:text-base font-medium leading-relaxed break-keep">
               <strong className="text-black">시스템 사용 가이드:</strong> 좌측 패널에서 프로젝트에 필요한 서비스 모듈을 선택하세요. 
               설정이 완료되면 상단의 <span className="bg-zinc-200 px-1.5 py-0.5 rounded text-xs font-bold text-black font-eng">Export Report</span> 버튼을 눌러 공식 견적서(PDF)를 발행하세요.
             </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Input */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-wrap gap-6 items-center p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 font-eng">Client Type</span>
                <span className="text-[10px] font-bold text-zinc-400">고객 유형</span>
                <div className="flex bg-zinc-100 p-1 rounded-full mt-1">
                  <button onClick={() => setClientType('B2B')} className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all font-eng ${clientType === 'B2B' ? 'bg-black text-white shadow-md' : 'text-zinc-500'}`}>Corporate (B2B)</button>
                  <button onClick={() => setClientType('B1C')} className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all font-eng ${clientType === 'B1C' ? 'bg-black text-white shadow-md' : 'text-zinc-500'}`}>Personal (B1C)</button>
                </div>
              </div>
              <div className="w-[1px] h-12 bg-zinc-100 hidden md:block mx-2"></div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 font-eng">Timeline</span>
                <span className="text-[10px] font-bold text-zinc-400">납기 옵션</span>
                <button onClick={() => setIsRush(!isRush)} className={`mt-1 flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold border transition-all font-eng ${isRush ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white border-zinc-200 text-zinc-500 hover:border-black hover:text-black'}`}>
                  {isRush && <AlertCircle size={12} />} Rush (+30%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SERVICE_DATA.map((item) => {
                const isSelected = selectedIds.has(item.id);
                const displayPrice = clientType === 'B2B' ? item.price : item.price * 0.4;
                return (
                  <div key={item.id} onClick={() => toggleItem(item.id)} className={`group relative p-8 rounded-[2rem] border cursor-pointer transition-all duration-300 ${isSelected ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow-xl translate-y-[-4px]' : 'bg-white border-gray-100 text-[#1A1A1A] hover:border-gray-300 hover:shadow-md'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex flex-col">
                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] font-eng ${isSelected ? 'text-zinc-500' : 'text-zinc-400'}`}>{item.category}</span>
                        <span className={`text-[10px] font-bold mt-1 ${isSelected ? 'text-zinc-600' : 'text-zinc-300'}`}>{item.categoryKr}</span>
                      </div>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${isSelected ? 'bg-white border-white text-black' : 'border-zinc-200 text-transparent group-hover:border-zinc-400'}`}><Check size={14} strokeWidth={4} /></div>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight mb-1 font-eng">{item.name}</h3>
                    <p className={`text-sm font-medium mb-3 ${isSelected ? 'text-zinc-300' : 'text-zinc-600'}`}>{item.nameKr}</p>
                    
                    {/* 브랜드 영문 정보 회색으로 작게 표현 - Express brand English info small and gray */}
                    <div className="mb-8">
                       <p className={`text-[10px] font-bold uppercase tracking-[0.1em] font-eng leading-relaxed ${isSelected ? 'text-zinc-500' : 'text-zinc-400'}`}>
                         {item.scope}
                       </p>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex items-center justify-between font-eng">
                      <span className="text-lg font-black tracking-tight">₩ {formatCurrency(displayPrice)}</span>
                      <span className={`text-[10px] font-black uppercase tracking-widest ${isSelected ? 'text-zinc-500' : 'text-zinc-300'}`}>KRW / Unit</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Dashboard */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-32 bg-white rounded-[2.5rem] p-8 border border-zinc-200 shadow-2xl shadow-zinc-200/50">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[11px] font-black uppercase tracking-widest text-zinc-400 font-eng">Logic Active</span>
              </div>
              <div className="space-y-4 mb-8 min-h-[120px]">
                {selectedIds.size === 0 ? (
                   <div className="flex flex-col items-center justify-center h-32 text-zinc-300 gap-2">
                     <Info size={20} />
                     <p className="text-xs">서비스 모듈을 선택해주세요.</p>
                   </div>
                ) : (
                  Array.from(selectedIds).map(id => {
                    const item = SERVICE_DATA.find(i => i.id === id);
                    return (
                      <div key={id} className="flex justify-between items-center text-sm">
                        <div>
                          <span className="font-bold text-zinc-700 block font-eng">{item?.name}</span>
                          <span className="text-xs text-zinc-400">{item?.nameKr}</span>
                        </div>
                        <span className="text-zinc-400 font-mono text-xs font-eng">Included</span>
                      </div>
                    )
                  })
                )}
              </div>
              <div className="w-full h-[1px] bg-zinc-100 mb-8"></div>
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3 font-eng">
                   <span className="text-xs font-bold text-zinc-800">Est. Revisions</span>
                   <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Default: 2</span>
                </div>
                <div className="flex items-center justify-between bg-zinc-50 rounded-xl p-2 font-eng">
                   <button onClick={() => setRevisionCount(Math.max(0, revisionCount - 1))} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-zinc-200 transition-colors"><Minus size={14}/></button>
                   <span className="font-bold text-lg w-12 text-center">{revisionCount}</span>
                   <button onClick={() => setRevisionCount(revisionCount + 1)} className="w-8 h-8 flex items-center justify-center bg-[#1A1A1A] text-white rounded-lg shadow-sm hover:bg-black transition-colors"><Plus size={14}/></button>
                </div>
                {revisionCount > 2 && <p className="text-[10px] text-red-500 font-bold mt-2 text-right break-keep">* 초과 수정 할증 적용 (+{formatCurrency(calculation.revisionFee)})</p>}
              </div>
              <div className="space-y-3 mb-8 font-eng">
                <div className="flex justify-between text-xs text-zinc-500"><span>Subtotal</span><span>₩ {formatCurrency(calculation.baseTotal)}</span></div>
                {isRush && <div className="flex justify-between text-xs text-red-500 font-bold"><span>Rush (+30%)</span><span>+ ₩ {formatCurrency(calculation.rushFee)}</span></div>}
                {calculation.revisionFee > 0 && <div className="flex justify-between text-xs text-zinc-500"><span>Extra Revision</span><span>+ ₩ {formatCurrency(calculation.revisionFee)}</span></div>}
                <div className="w-full h-[1px] bg-zinc-200 my-2"></div>
                <div className="flex justify-between items-baseline text-[#1A1A1A]">
                  <span className="text-sm font-black uppercase tracking-widest">Total</span>
                  <span className="text-3xl font-black tracking-tighter">₩ {formatCurrency(calculation.finalTotal)}</span>
                </div>
                <p className="text-[9px] text-right text-zinc-400 font-bold uppercase tracking-wider">(VAT 별도)</p>
              </div>
              <button onClick={handleExportPDF} disabled={isExporting} className="w-full py-4 bg-[#1A1A1A] text-white rounded-xl text-sm font-bold tracking-wide hover:bg-black transition-all flex items-center justify-center gap-2 group font-eng">
                {isExporting ? 'Processing...' : 'Generate Quotation PDF'}
                {!isExporting && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* --- [Hidden Print Area] --- */}
      <div className="absolute top-0 left-[-9999px]">
        <div ref={printRef} className="w-[210mm] min-h-[297mm] bg-[#050505] text-white p-12 font-sans relative">
           <div className="flex justify-between items-start mb-12 border-b border-zinc-800 pb-8">
              <div className="flex items-center gap-4">
                 <img src={LOGO_URL} className="w-16 h-16 object-contain brightness-110" alt="logo" />
                 <div>
                    <h1 className="text-4xl font-black font-eng tracking-tight mb-1">VVV Studio</h1>
                    <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest font-eng">Creative Excellence</p>
                 </div>
              </div>
              <div className="text-right">
                 <p className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase mb-2 font-eng">Official Quotation</p>
                 <p className="text-zinc-400 text-xs font-bold">{new Date().toLocaleDateString()}</p>
              </div>
           </div>
           <div className="mb-12">
              <table className="w-full text-left">
                 <thead className="border-b-2 border-zinc-800 text-zinc-500 text-[10px] font-black uppercase tracking-widest font-eng">
                    <tr><th className="pb-4 pl-2">Item</th><th className="pb-4">Scope</th><th className="pb-4 text-right pr-2">Price</th></tr>
                 </thead>
                 <tbody className="divide-y divide-zinc-900 text-sm">
                    {calculation.items.map((item) => (
                       <tr key={item.id}>
                          <td className="py-6 pl-2 align-top w-1/4">
                             <p className="font-bold text-zinc-200 font-eng">{item.name}</p>
                             <p className="text-xs text-zinc-600 mt-1">{item.nameKr}</p>
                          </td>
                          <td className="py-6 align-top w-1/2 text-zinc-400 text-xs leading-relaxed font-eng">{item.scope}</td>
                          <td className="py-6 pr-2 align-top text-right font-bold font-eng text-zinc-200">₩ {formatCurrency(item.finalPrice)}</td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
           <div className="border-t border-zinc-800 pt-8 flex justify-end mb-16">
              <div className="w-1/2 space-y-4">
                 {isRush && <div className="flex justify-between text-red-500 font-bold text-sm"><span>Rush Fee (30%)</span><span>+ ₩ {formatCurrency(calculation.rushFee)}</span></div>}
                 {calculation.revisionFee > 0 && <div className="flex justify-between text-zinc-500 text-sm"><span>Extra Revisions</span><span>+ ₩ {formatCurrency(calculation.revisionFee)}</span></div>}
                 <div className="flex justify-between text-3xl font-black font-eng mt-4 pt-4 border-t border-zinc-900">
                    <span>Total</span>
                    <span>₩ {formatCurrency(calculation.finalTotal)}</span>
                 </div>
                 <p className="text-right text-[10px] text-zinc-600 font-bold uppercase tracking-widest">(VAT Excluded)</p>
              </div>
           </div>
           <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 mb-8">
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 font-eng">Policy & Terms</p>
              <p className="text-[10px] text-zinc-500 leading-relaxed font-bold break-keep">
                 본 견적서는 발행일로부터 14일간 유효합니다. 프로젝트 착수 전 계약금 50% 입금이 필요하며, 
                 기본 수정 횟수({revisionCount}회) 초과 시 추가 비용이 청구될 수 있습니다. 
              </p>
           </div>
           <div className="text-center opacity-30 text-[10px] uppercase tracking-[0.5em] font-eng mt-12">VVV Studio Directing System</div>
        </div>
      </div>
    </div>
  );
};

// ⭐⭐⭐ 핵심: React를 화면에 렌더링하는 코드 ⭐⭐⭐
const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <DirectingWorkstation />
  </React.StrictMode>
);
