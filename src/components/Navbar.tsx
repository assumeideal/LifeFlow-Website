import React, { useState, useEffect } from 'react';
import { Menu, X, Smartphone, Activity, Bell } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Interactive Demo', href: '#studio' },
    { name: 'Math Engine', href: '#math-engine' },
    { name: 'Habits', href: '#habits' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0F1D]/90 backdrop-blur-xl border-b border-[#1E293B]/80 shadow-2xl py-3'
          : 'bg-[#0A0F1D]/50 backdrop-blur-sm py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group active:scale-95 transition-transform">
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-[#6366F1] to-[#818CF8] p-[1px] shadow-glow-indigo">
            <div className="w-full h-full bg-[#0A0F1D] rounded-xl flex items-center justify-center overflow-hidden">
              <img src="./icon.png" alt="LifeFlow Logo" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover" onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }} />
              <Activity className="w-4 h-4 text-[#818CF8] absolute" />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base sm:text-lg tracking-tight text-white font-sans">
                LifeFlow
              </span>
              <span className="text-[9px] uppercase font-mono tracking-wider px-1.5 py-0.5 rounded-full bg-[#6366F1]/20 text-[#818CF8] border border-[#6366F1]/30">
                Coming Soon
              </span>
            </div>
            <span className="text-[10px] text-[#94A3B8] hidden xs:inline">
              Life Operating System
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs sm:text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#early-access"
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#6366F1] hover:bg-[#4F46E5] text-white shadow-glow-indigo transition-all duration-200 active:scale-95"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Get Early Access</span>
          </a>
        </div>

        {/* Mobile Action & Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#early-access"
            className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-[#6366F1] text-white shadow-glow-indigo active:scale-95"
          >
            <Bell className="w-3 h-3" />
            <span>Join Beta</span>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#0F172A] border border-[#1E293B] text-[#94A3B8] hover:text-white active:scale-95"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[54px] bg-[#0A0F1D]/98 backdrop-blur-2xl border-b border-[#1E293B] px-5 py-5 space-y-3 shadow-2xl animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-[#CBD5E1] hover:text-white py-2 border-b border-[#1E293B]/40"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#4F46E5] text-white font-bold text-sm shadow-glow-indigo active:scale-95"
            >
              <Smartphone className="w-4 h-4" />
              <span>Android App • Coming Soon (Get Notified)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
