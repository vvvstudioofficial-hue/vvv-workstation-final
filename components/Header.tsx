
import React from 'react';
import { Download } from 'lucide-react';

export const LOGO_URL = "https://lh3.googleusercontent.com/pw/AP1GczOEeLayklF0w0U1O2wy1VlXaVbcKoO-ct85nMJkBLyaW-ATKt9afv41rPhafwN6Icy-cB3StKnQKtVAZvme9-KXuTSiJG2WGKuv_ZyPRN6blq7wThllY4H9wCQWBgGBCzPWkVZ_zhFHjljWZkxJ_N9E=w1688-h1688-s-no-gm?authuser=0";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100 no-print">
      <div className="max-w-[1440px] mx-auto px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="VVV Studio" className="w-10 h-10 object-contain" />
            <h1 className="text-xl google-sans-medium text-[#1A1A1A] tracking-tighter">VVV Studio</h1>
          </div>
          
          <nav className="hidden lg:flex gap-10 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
            <a href="#" className="hover:text-black transition-colors">Directing Workstation</a>
            <a href="#" className="hover:text-black transition-colors">Project Archive</a>
            <a href="#" className="hover:text-black transition-colors">Billing Logic</a>
            <a href="#" className="hover:text-black transition-colors">Settings</a>
          </nav>
        </div>
        
        <div>
          <button className="bg-[#1A1A1A] text-white px-6 py-2.5 rounded-full text-[11px] font-bold tracking-tight flex items-center gap-2 hover:bg-black transition-all shadow-sm">
            Export Report <Download size={13} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
