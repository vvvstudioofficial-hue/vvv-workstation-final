
import React, { useState } from 'react';
import { ClientType, QuoteRequest } from '../types';
import { Send, Zap, Briefcase, User, Lightbulb, Settings2, Sliders } from 'lucide-react';

interface Props {
  onGenerate: (request: QuoteRequest) => void;
  isLoading: boolean;
}

const QuoteForm: React.FC<Props> = ({ onGenerate, isLoading }) => {
  const [clientType, setClientType] = useState<ClientType>(ClientType.B2B);
  const [isUrgent, setIsUrgent] = useState(false);
  const [requirements, setRequirements] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requirements.trim()) return;
    onGenerate({ clientType, isUrgent, requirements });
  };

  const setRoutinePreset = () => {
    setClientType(ClientType.B2B);
    setIsUrgent(true);
    setRequirements("프로젝트 'Routine(기능성 민트 캔디)'. VC 배경의 클라이언트 제안용. 브랜드 전략, 비주얼 시스템, 틴케이스 패키지 CMF 가이드, 그리고 투자용 피치덱이 포함된 프리미엄 견적이 필요합니다. 일정이 촉박하여 2주 내 완료 조건입니다.");
  };

  return (
    <div className="space-y-12">
      {/* Logic Dashboard Mini-Chart - Matching Screenshot */}
      <div className="p-7 bg-gray-50/50 rounded-2xl border border-gray-100 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings2 size={14} className="text-gray-400" />
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Automation Logic</h4>
          </div>
          <button 
            type="button"
            onClick={setRoutinePreset} 
            className="text-[9px] font-bold text-blue-500 hover:text-blue-600 uppercase tracking-widest bg-blue-50/50 px-3 py-1.5 rounded-md transition-all border border-blue-100/50"
          >
            Load Routine Preset
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-1.5">
            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Multiplier</p>
            <p className="text-sm font-bold text-[#1A1A1A]">{clientType === ClientType.B2B ? '3.5x (Premium)' : '1.0x (Lite)'}</p>
          </div>
          <div className="space-y-1.5">
            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Rush Fee</p>
            <p className="text-sm font-bold text-[#E29A1D]">{isUrgent ? '+30.0%' : '0.0%'}</p>
          </div>
        </div>
        
        <div className="pt-2">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Strategic Sensitivity</span>
            <span className="text-[9px] font-bold text-gray-800 uppercase tracking-tighter">High (Director Class)</span>
          </div>
          <div className="w-full h-1 bg-gray-200/50 rounded-full overflow-hidden">
            <div className="h-full bg-black w-[92%] transition-all duration-1000"></div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        <div className="space-y-5">
          <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
            <Sliders size={12} className="text-gray-300" />
            Client Segment
          </label>
          <div className="grid grid-cols-1 gap-3">
            {Object.values(ClientType).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setClientType(type)}
                className={`group py-4 px-6 rounded-2xl text-[12px] font-bold transition-all border text-left flex justify-between items-center ${
                  clientType === type
                    ? 'bg-black text-white border-black shadow-2xl shadow-black/10'
                    : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200 hover:text-gray-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  {type.includes('Corporate') ? <Briefcase size={16} /> : <User size={16} />}
                  <span className="tracking-tight">{type.split(': ')[1]}</span>
                </div>
                <div className={`w-1.5 h-1.5 rounded-full transition-all ${clientType === type ? 'bg-white scale-100' : 'bg-transparent scale-0'}`}></div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Project Requirement
          </label>
          <textarea
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Describe the branding project context and specific deliverables..."
            className="w-full h-44 p-7 rounded-3xl bg-gray-50/30 border border-gray-100 focus:bg-white focus:border-gray-200 focus:ring-0 transition-all text-sm leading-relaxed font-light text-gray-600 placeholder:text-gray-300 resize-none"
            required
          />
        </div>

        <div className="flex items-center justify-between p-6 bg-gray-50/50 rounded-3xl border border-gray-100 transition-colors group">
          <div className="flex items-center gap-4">
            <div className={`p-2.5 rounded-xl transition-all ${isUrgent ? 'bg-black text-white shadow-lg shadow-black/10' : 'bg-white text-gray-200 border border-gray-100'}`}>
              <Zap size={16} fill={isUrgent ? 'currentColor' : 'none'} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-800 uppercase tracking-tight">Rush Completion</p>
              <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mt-0.5">+30% Directing Fee</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsUrgent(!isUrgent)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all focus:outline-none ${
              isUrgent ? 'bg-black' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full transition-transform bg-white ${
                isUrgent ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading || !requirements.trim()}
          className="w-full py-5 rounded-3xl bg-black text-white font-bold text-[11px] tracking-[0.3em] uppercase flex items-center justify-center gap-4 hover:bg-[#1A1A1A] transition-all disabled:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed shadow-2xl shadow-black/10"
        >
          {isLoading ? (
            'Processing Logic...'
          ) : (
            <>
              Initialize Drafting
              <Send size={14} className="opacity-40" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default QuoteForm;
