import React from 'react';
import { Phone, MapPin, Shield, ArrowUp, MessageCircle } from 'lucide-react';
import { YirtechLogo } from './YirtechLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#071120] text-slate-400 border-t border-sky-950 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand & Purpose (From PDF Page 2) */}
          <div className="lg:col-span-5 space-y-4">
            <YirtechLogo variant="light" />
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              Empresa ecuatoriana especializada en soluciones de energía solar fotovoltaica y sistemas de respaldo con baterías de litio.
              Tecnología confiable, eficiente y accesible para hogares, empresas y comunidades.
            </p>
            <div className="text-xs font-semibold text-sky-400 italic">
              "YIRTECH. Tecnología para vivir hacia adelante."
            </div>
            <div className="pt-2 flex items-center gap-2 text-slate-300 text-xs">
              <Shield className="w-4 h-4 text-sky-400" />
              <span>Miembros certificados de <strong className="text-white">BIPV GLOBAL</strong></span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navegación</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#inicio" className="hover:text-sky-400 transition-colors">Inicio</a>
              </li>
              <li>
                <a href="#quienes-somos" className="hover:text-sky-400 transition-colors">Quiénes Somos & Propósito</a>
              </li>
              <li>
                <a href="#soluciones" className="hover:text-sky-400 transition-colors">Portafolio de Soluciones</a>
              </li>
              <li>
                <a href="#sistema-hibrido" className="hover:text-sky-400 transition-colors">Esquema Operativo Híbrido</a>
              </li>
              <li>
                <a href="#comparativa" className="hover:text-sky-400 transition-colors">Yirtech vs Generador Diésel</a>
              </li>
              <li>
                <a href="#calculadora" className="hover:text-sky-400 transition-colors">Simulador de Ahorro y Litio</a>
              </li>
              <li>
                <a href="#financiamiento" className="hover:text-sky-400 transition-colors">Financiamiento Inteligente</a>
              </li>
            </ul>
          </div>

          {/* Contact and Direct Help */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contacto Directo</h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Teléfono / Ventas: <strong>+593 98 439 1256</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/593984391256"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-400 transition-colors"
                >
                  WhatsApp: +593 98 439 1256
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Quito · Guayaquil · Cuenca · Cobertura Nacional, Ecuador</span>
              </div>
            </div>

            <div className="pt-3">
              <a
                href="https://wa.me/593984391256?text=Deseo%20cotizar%20un%20sistema%20solar%20con%20Yirtech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-white border border-sky-400/30 transition-all font-semibold"
              >
                <span>Solicitar Asesoría por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} YIRTECH. Todos los derechos reservados. Soluciones Solares Fotovoltaicas en Ecuador.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
