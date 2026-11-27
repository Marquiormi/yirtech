import React from 'react';
import { MessageCircle, Clock, MapPin, Shield } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contacto" className="py-16 sm:py-24 bg-[#09152b] text-white relative overflow-hidden">
      {/* Background Decorative Mesh */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0284c7] via-[#0369a1] to-[#0e2246] border border-sky-400/50 shadow-2xl mb-14 text-center space-y-4">
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            ¿Quieres estar preparado para el próximo apagón?
          </h2>
          <p className="text-sky-100 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            Solicita hoy una evaluación técnica y cotización personalizada sin compromiso para tu hogar o empresa.
            Protege tus alimentos, tu tranquilidad familiar y la productividad de tu negocio.
          </p>

          <div className="pt-2 flex flex-wrap justify-center items-center gap-4">
            <a
              href="https://wa.me/593984391256?text=Hola%20Yirtech,%20deseo%20solicitar%20una%20evaluaci%C3%B3n%20t%C3%A9cnica%20y%20cotizaci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-xl shadow-emerald-900/40 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Contacto Directo</span>
            </a>
          </div>
        </div>

        {/* Direct Contact Info & Trust Badges */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40 mb-3">
              <span>Atención Personalizada</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Ingeniería Energética en Todo Ecuador Continental
            </h3>
            <p className="text-slate-300 text-sm mt-2 leading-relaxed">
              Nuestros ingenieros visitan tus instalaciones o realizan un pre-dimensionamiento satelital
              de tu techado para calcular la producción solar y el banco de litio óptimo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-[#0e2246]/60 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Línea Oficial WhatsApp</div>
                <a
                  href="https://wa.me/593984391256"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-white hover:text-sky-400 transition-colors"
                >
                  +593 98 439 1256
                </a>
                <div className="text-[11px] text-slate-400 mt-0.5">Atención técnica prioritaria</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#0e2246]/60 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Cobertura de Proyectos</div>
                <div className="text-sm font-bold text-white">
                  Pichincha, Guayas, Azuay, Manabí, Tungurahua y todo el país
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">Instalaciones residenciales y comerciales</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#0e2246]/60 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Horarios de Asesoría</div>
                <div className="text-sm font-bold text-white">Lunes a Sábado: 08:00 - 18:30</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Soporte de emergencias ante apagones</div>
              </div>
            </div>
          </div>

          <div className="max-w-md mx-auto p-4 rounded-2xl bg-sky-950/60 border border-sky-800/40 text-xs text-slate-300 flex items-center justify-center gap-3">
            <Shield className="w-5 h-5 text-sky-400 shrink-0" />
            <span>
              Miembros de <strong>BIPV GLOBAL</strong>.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
