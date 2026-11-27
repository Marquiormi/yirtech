/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TopContactBar } from './components/TopContactBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EnergyCrisisContext } from './components/EnergyCrisisContext';
import { HybridSystemDiagram } from './components/HybridSystemDiagram';
import { GeneratorComparison } from './components/GeneratorComparison';
import { ContinuitySecurity } from './components/ContinuitySecurity';
import { SolutionsPortfolio } from './components/SolutionsPortfolio';
import { InteractiveSolarCalculator } from './components/InteractiveSolarCalculator';
import { MissionVisionValues } from './components/MissionVisionValues';
import { FinancingSection } from './components/FinancingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<string>('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleOpenQuote = (solutionName?: string) => {
    if (solutionName) {
      setSelectedSolution(solutionName);
    } else {
      setSelectedSolution('Sistema Híbrido Personalizado');
    }
    setIsQuoteOpen(true);
  };

  const handleScrollToCalculator = () => {
    const element = document.getElementById('calculadora');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09152b] text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* 1. Top Contact & Credentials Bar */}
      <TopContactBar />

      {/* 2. Primary Navigation Bar */}
      <Navbar />

      <main className="flex-1">
        {/* 3. Impactful Hero Section with Executive Summary & Live Outage Simulator */}
        <Hero
          onOpenQuote={() => handleOpenQuote('Evaluación Técnica Inicial')}
          onOpenCalculator={handleScrollToCalculator}
        />

        {/* 4. Ecuador Energy Context & Defensive Strategy (From PDF Page 4) */}
        <EnergyCrisisContext />

        {/* 5. Interactive System Operating Flow Schema (From PDF Page 11) */}
        <HybridSystemDiagram />

        {/* 6. Traditional Generator vs Yirtech Clean Technology (From PDF Page 6) */}
        <GeneratorComparison />

        {/* 7. Operational Continuity & Security for Home & Business (From PDF Pages 5, 7, 8, 9) */}
        <ContinuitySecurity />

        {/* 8. Portfolio of Tailored Solutions (From PDF Page 10) */}
        <SolutionsPortfolio />

        {/* 9. Interactive Solar, Lithium Battery & Savings Calculator */}
        <InteractiveSolarCalculator />

        {/* 10. Purpose, Mission, Vision 2031 & Corporate Values (From PDF Pages 2, 3, 12, 13) */}
        <MissionVisionValues />

        {/* 11. Smart Financing (From PDF Page 14) */}
        <FinancingSection />

        {/* 12. High-Impact CTA Banner & Lead Capture Contact (From PDF Page 15) */}
        <ContactSection />
      </main>

      {/* 13. Corporate Footer */}
      <Footer />

      {/* Interactive Quick Quote Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        presetSolution={selectedSolution}
      />

      {/* Floating Instant WhatsApp Button */}
      <a
        href="https://wa.me/593984391256?text=Hola%20YIRTECH,%20deseo%20asesor%C3%ADa%20para%20un%20sistema%20solar%20h%C3%ADbrido%20con%20bater%C3%ADas%20de%20litio"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs sm:text-sm shadow-2xl shadow-emerald-950/60 transition-all hover:scale-105 active:scale-95 group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-white shrink-0" />
        <span className="hidden sm:inline">WhatsApp +593 98 439 1256</span>
      </a>
    </div>
  );
}
