import React from 'react';
import { Phone, MapPin, Zap, MessageCircle } from 'lucide-react';

export const TopContactBar: React.FC = () => {
  return (
    <div className="bg-[#081326] border-b border-sky-950/60 text-slate-300 text-xs py-2 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left items: Coverage & Affiliation */}
        <div className="flex items-center gap-4 text-[11px] sm:text-xs">
          <div className="flex items-center gap-1.5 text-sky-400 font-medium">
            <Zap className="w-3.5 h-3.5" />
            <span>Sistemas Fotovoltaicos & Respaldo con Baterías de Litio</span>
          </div>
          <span className="hidden md:inline text-slate-600">|</span>
          <div className="hidden md:flex items-center gap-1.5 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>Cobertura Nacional · Ecuador</span>
          </div>
          <span className="hidden lg:inline text-slate-600">|</span>
          <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
            <span>Miembros de <strong className="text-white font-semibold">BIPV GLOBAL</strong></span>
          </div>
        </div>

        {/* Right items: Direct phone & WhatsApp */}
        <div className="flex items-center gap-4 ml-auto text-[11px] sm:text-xs">
          <a
            href="tel:+593984391256"
            className="flex items-center gap-1.5 text-slate-200 hover:text-sky-400 transition-colors font-medium whitespace-nowrap"
          >
            <Phone className="w-3 h-3 text-sky-400" />
            <span>+593 98 439 1256</span>
          </a>
          <a
            href="https://wa.me/593984391256?text=Hola%20Yirtech,%20deseo%20asesor%C3%ADa%20y%20cotizaci%C3%B3n%20para%20un%20sistema%20solar%20con%20respaldo%20de%20bater%C3%ADas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3 h-3 fill-white" />
            <span>WhatsApp Directo</span>
          </a>
        </div>
      </div>
    </div>
  );
};
