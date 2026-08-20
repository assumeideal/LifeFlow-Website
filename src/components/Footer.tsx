import React from 'react';
import { Activity } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060913] border-t border-[#1E293B] py-10 sm:py-12 text-[#94A3B8] text-xs">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#6366F1] flex items-center justify-center shadow-glow-indigo p-0.5">
              <img src="./icon.png" alt="LifeFlow" className="w-full h-full object-cover rounded-lg" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-sm text-white block">LifeFlow</span>
              <span className="text-[10px] text-[#64748B]">Mobile Life Operating System</span>
            </div>
          </div>

          {/* Quick Nav Anchors */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs">
            <a href="#features" className="hover:text-white transition-colors py-1">Features</a>
            <a href="#studio" className="hover:text-white transition-colors py-1">Interactive Studio</a>
            <a href="#math-engine" className="hover:text-white transition-colors py-1">Math Engine</a>
            <a href="#habits" className="hover:text-white transition-colors py-1">Habits</a>
            <a href="#architecture" className="hover:text-white transition-colors py-1">Architecture</a>
            <a href="#faq" className="hover:text-white transition-colors py-1">FAQ</a>
            <a href="#early-access" className="text-[#818CF8] hover:text-white font-medium transition-colors py-1">Early Access</a>
          </div>
        </div>

        <div className="pt-5 border-t border-[#1E293B]/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-[10px] sm:text-[11px] text-[#64748B]">
          <p>
            LifeFlow • Built with React Native, Expo SDK 54, SQLite WAL & Google Gemini 3.1 Pro.
          </p>
          <div className="flex items-center gap-2">
            <span>Privacy-First & Offline</span>
            <span>•</span>
            <span className="font-mono text-[#818CF8]">Android Release Coming Soon</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
