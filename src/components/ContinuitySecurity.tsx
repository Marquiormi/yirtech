import React, { useState } from 'react';
import { Home, Building2, Shield, Wifi, Snowflake, Video, Server, Network, KeyRound } from 'lucide-react';

export const ContinuitySecurity: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'hogar' | 'empresa'>('hogar');

  return (
    <section className="py-16 sm:py-24 bg-[#0a1730] text-white border-b border-sky-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40">
            <span>Seguridad Energética Integral</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            ¿Y si el próximo apagón <span className="text-sky-400">no te afectara?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-medium">
            El apagón puede afectar a la red. No necesariamente a tu operación.
          </p>

          {/* Tab Selector */}
          <div className="pt-4 flex justify-center">
            <div className="inline-flex p-1 rounded-xl bg-[#081326] border border-sky-900/60 shadow-lg">
              <button
                onClick={() => setActiveTab('hogar')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'hogar'
                    ? 'bg-sky-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>En Tu Vivienda / Hogar</span>
              </button>
              <button
                onClick={() => setActiveTab('empresa')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'empresa'
                    ? 'bg-sky-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>En Tu Empresa / PyME</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab 1: Vivienda / Hogar */}
        {activeTab === 'hogar' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
            {/* Left: Real Photography of Home in Blackout */}
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-sky-800/50 shadow-2xl group">
              <img
                src="/src/assets/images/home_backup_security_1794440905845.jpg"
                alt="Familia disfrutando de luz y energía durante un apagón con YIRTECH"
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a36] via-[#0b1a36]/30 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#09152b]/90 border border-sky-800/40 backdrop-blur-md">
                <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
                  Tranquilidad Familiar Garantizada
                </div>
                <p className="text-xs text-slate-200">
                  Mientras el vecindario queda a oscuras, tu casa permanece iluminada, segura y con Wi-Fi permanente.
                </p>
              </div>
            </div>

            {/* Right: Key Home Protections (From PDF Pages 5 & 7) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 rounded-2xl bg-[#0e2246]/70 border border-sky-800/40 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Snowflake className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Conservación de Alimentos</h3>
                    <p className="text-xs text-slate-300">
                      Mantén refrigeradores y congeladores encendidos para evitar la descomposición de víveres e insumos perecibles.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0e2246]/70 border border-sky-800/40 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Seguridad Integral</h3>
                    <p className="text-xs text-slate-300">
                      Videovigilancia, cámaras de seguridad, portones automáticos y cerca eléctrica siempre activos, sin puntos ciegos.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0e2246]/70 border border-sky-800/40 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Wifi className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Conectividad & Confort</h3>
                    <p className="text-xs text-slate-300">
                      Wi-Fi continuo para trabajo remoto (home office), clases virtuales de tus hijos, streaming y entretenimiento.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-sky-950/40 border border-sky-800/30 text-xs text-slate-400">
                * La autonomía y las cargas respaldadas dependen de la potencia del inversor, capacidad del banco de baterías y dimensionamiento técnico del sistema.
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Empresa / PyME */}
        {activeTab === 'empresa' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
            {/* Left: Real Photography of IT Server Room & Office */}
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-sky-800/50 shadow-2xl group">
              <img
                src="/src/assets/images/corporate_admin_office_1794949661311.jpg"
                alt="Oficina administrativa empresarial operando con continuidad energética YIRTECH"
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a36] via-[#0b1a36]/30 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#09152b]/90 border border-sky-800/40 backdrop-blur-md">
                <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
                  Tu empresa no puede detenerse por un apagón
                </div>
                <p className="text-xs text-slate-200">
                  Impacto cero en facturación, operaciones comerciales y seguridad de centros de cómputo.
                </p>
              </div>
            </div>

            {/* Right: Key Enterprise Protections (From PDF Pages 5 & 9) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 rounded-2xl bg-[#0e2246]/70 border border-sky-800/40 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Server className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Sistemas Críticos IT</h3>
                    <p className="text-xs text-slate-300">
                      Garantizamos energía ininterrumpida para servidores y sistemas de datos para evitar la pérdida o corrupción de información crítica.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0e2246]/70 border border-sky-800/40 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Seguridad Física & Accesos</h3>
                    <p className="text-xs text-slate-300">
                      Protegemos la videovigilancia y el control de acceso biométrico/electrónico para mantener la integridad física de las instalaciones.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0e2246]/70 border border-sky-800/40 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Network className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Continuidad Operativa Total</h3>
                    <p className="text-xs text-slate-300">
                      Asegura la disponibilidad de tu red, internet, central telefónica y sistemas de facturación y cobro. Cero pérdidas de ventas.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-sky-950/40 border border-sky-800/30 text-xs text-slate-400">
                * La autonomía y las cargas respaldadas dependen de la potencia del inversor, capacidad del banco de baterías y dimensionamiento técnico del sistema.
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
