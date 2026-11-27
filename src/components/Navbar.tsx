import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { YirtechLogo } from './YirtechLogo';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Quiénes Somos', href: '#quienes-somos' },
    { label: 'Soluciones', href: '#soluciones' },
    { label: 'Sistema Híbrido', href: '#sistema-hibrido' },
    { label: 'Respaldo vs Diésel', href: '#comparativa' },
    { label: 'Financiamiento', href: '#financiamiento' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0e2246]/95 backdrop-blur-md border-b border-sky-900/40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-8 py-3.5">
        {/* Zone 1: Brand Wordmark */}
        <a href="#inicio" className="shrink-0 flex items-center">
          <YirtechLogo variant="light" />
        </a>

        {/* Zone 2: Navigation Links (Clean single-line prose, hover underlines/color) */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/60"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c1c38] border-b border-sky-900/50 px-6 py-5 space-y-3 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-200 hover:text-sky-400 border-b border-slate-800/50"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
