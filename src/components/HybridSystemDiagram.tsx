import React, { useState } from 'react';
import { Sun, Layers, Cpu, Battery, Home, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

export const HybridSystemDiagram: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'modo1' | 'modo2'>('modo1');

  return (
    <section id="sistema-hibrido" className="py-16 sm:py-24 bg-[#0a1730] text-white border-b border-sky-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40">
            <span>Esquema Operativo Certificado</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            ¿Cómo funciona un <span className="text-sky-400">sistema híbrido YIRTECH?</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Nuestros inversores híbridos inteligentes gestionan los flujos entre paneles solares,
            baterías de litio de alta densidad y la red eléctrica, garantizando máxima eficiencia y cero cortes.
          </p>

          {/* Interactive Mode Segmented Switch */}
          <div className="pt-4 flex justify-center">
            <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-sky-900/60 shadow-lg">
              <button
                onClick={() => setActiveMode('modo1')}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeMode === 'modo1'
                    ? 'bg-sky-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Modo 1: Con Red Conectada (Día normal)
              </button>
              <button
                onClick={() => setActiveMode('modo2')}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeMode === 'modo2'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Modo 2: Durante un Apagón (Corte de red)
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Architecture Flow Diagram */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0e2246]/70 border border-sky-800/40 shadow-2xl space-y-8">
          {/* 4 Steps in Horizontal Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {/* Step 1: El Sol */}
            <div className="p-5 rounded-2xl bg-[#09152b] border border-sky-900/60 text-center space-y-2 relative">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mx-auto flex items-center justify-center">
                <Sun className="w-6 h-6 animate-spin-slow" />
              </div>
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">01. Sol</div>
              <h3 className="text-sm font-bold text-white">Radiación Solar</h3>
              <p className="text-xs text-slate-400">Fuente de energía 100% gratuita y continua del sol ecuatorial.</p>
            </div>

            {/* Step 2: Paneles Solares */}
            <div className="p-5 rounded-2xl bg-[#09152b] border border-sky-900/60 text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 mx-auto flex items-center justify-center">
                <Layers className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">02. Paneles</div>
              <h3 className="text-sm font-bold text-white">Módulos Tier 1</h3>
              <p className="text-xs text-slate-400">Captación fotovoltaica monocristalina de alta eficiencia.</p>
            </div>

            {/* Step 3: Inversor Híbrido (Core Heart) */}
            <div className="p-5 rounded-2xl bg-gradient-to-b from-[#102a5c] to-[#0b1a36] border-2 border-sky-500 text-center space-y-2 shadow-lg shadow-sky-500/10">
              <div className="w-12 h-12 rounded-xl bg-sky-500 text-white mx-auto flex items-center justify-center shadow-md">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-sky-300 uppercase tracking-wider">03. Inversor Híbrido</div>
              <h3 className="text-sm font-bold text-white">Cerebro del Sistema</h3>
              <p className="text-xs text-slate-300">Conmuta y distribuye la energía en tiempo real en microsegundos.</p>
            </div>

            {/* Step 4: Destinos (Consumo, Baterías, Red) */}
            <div className="p-5 rounded-2xl bg-[#09152b] border border-sky-900/60 text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
                <Home className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">04. Destino</div>
              <h3 className="text-sm font-bold text-white">Hogar & Empresa</h3>
              <p className="text-xs text-slate-400">Alimentación directa, almacenamiento en litio o inyección a red.</p>
            </div>
          </div>

          {/* Interactive Explanation Box based on selected mode (From PDF Page 11) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
            <div className="lg:col-span-7">
              {activeMode === 'modo1' ? (
                <div className="p-6 sm:p-7 rounded-2xl bg-sky-950/40 border border-sky-600/40 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-sky-500 text-white font-bold text-xs">MODO 1</span>
                    <h3 className="text-lg font-bold text-white">Con Red Conectada (Autoconsumo y Carga)</h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span><strong>Alimentación en tiempo real:</strong> La energía solar generada abastece directamente todos los consumos del hogar o empresa durante el día.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span><strong>Carga de Baterías:</strong> Todo el excedente de energía solar carga el banco de baterías de litio para tener reserva al 100%.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span><strong>Complemento transparente:</strong> Si la demanda excede la generación solar puntual, la red pública complementa de forma automática sin saltos.</span>
                    </li>
                  </ul>
                  <div className="pt-2 text-xs font-semibold text-sky-300">
                    Resultado: Reducción drástica del costo en la planilla eléctrica mensual.
                  </div>
                </div>
              ) : (
                <div className="p-6 sm:p-7 rounded-2xl bg-amber-950/30 border border-amber-500/50 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs">MODO 2</span>
                    <h3 className="text-lg font-bold text-white">Durante un Apagón (Respaldo Automático)</h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Conmutación en milisegundos (&lt;10ms):</strong> El inversor detecta la caída de la red y activa el respaldo de inmediato. Computadoras, routers y servidores ni siquiera se reinician.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Solar + Baterías al mando:</strong> Los paneles solares siguen generando (si es de día) y las baterías de litio abastecen el 100% de tus cargas protegidas.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Tus cargas críticas no sufren interrupción:</strong> Refrigeración, iluminación, cámaras de seguridad, internet y servidores operan con total normalidad.</span>
                    </li>
                  </ul>
                  <div className="pt-2 text-xs font-semibold text-amber-300">
                    Resultado: Tu vecindario o zona comercial queda a oscuras, pero tu operación y tu seguridad quedan intactos.
                  </div>
                </div>
              )}
            </div>

            {/* Right: Technical Photo of Hybrid Equipment */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-sky-800/50 shadow-xl group">
              <img
                src="/src/assets/images/hybrid_solar_battery_unbranded_1794945191263.jpg"
                alt="Inversor Híbrido y Batería de Litio Yirtech"
                className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a36] via-[#0b1a36]/30 to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#09152b]/90 border border-sky-800/40 text-xs flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">Equipos Homologados & Certificados</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sky-400 tabular-nums">10 Años</div>
                  <div className="text-[10px] text-slate-400">Garantía extendible</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
