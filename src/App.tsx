import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProps } from './components/ValueProps';
import { InteractiveStudio } from './components/InteractiveStudio';
import { MathPlayground } from './components/MathPlayground';
import { HabitMatrixDemo } from './components/HabitMatrixDemo';
import { VoiceAisleDemo } from './components/VoiceAisleDemo';
import { Architecture } from './components/Architecture';
import { Faq } from './components/Faq';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0A0F1D] text-[#F8FAFC] flex flex-col font-sans selection:bg-[#6366F1] selection:text-white">
      {/* Sticky Top Nav */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero />
        <ValueProps />
        <InteractiveStudio />
        <MathPlayground />
        <HabitMatrixDemo />
        <VoiceAisleDemo />
        <Architecture />
        <Faq />
        <CtaBanner />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
