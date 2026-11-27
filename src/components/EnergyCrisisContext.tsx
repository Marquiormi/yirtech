import React from 'react';
import { ShieldCheck, CloudSun, AlertOctagon, TrendingDown, Sun, Battery, Cpu } from 'lucide-react';

export const EnergyCrisisContext: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#09152b] text-white border-b border-sky-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40">
            <span>Contexto Energético Ecuador</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            En Ecuador, la energía <span className="text-sky-400">también necesita respaldo</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            El sistema eléctrico ecuatoriano depende prioritariamente de la generación hidroeléctrica.
            Durante los períodos de <strong>estiaje (octubre a marzo)</strong>, la baja disponibilidad hídrica
            incrementa sustancialmente el riesgo de cortes de luz y racionamientos en todo el país.
          </p>
        </div>

        {/* 2-Part Grid: The Vulnerability vs The Defensive Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: 3 Critical Vulnerabilities */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            <div className="p-6 rounded-2xl bg-[#0e2246]/60 border border-slate-800 space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <AlertOctagon className="w-4 h-4" />
                <span>Factores de Vulnerabilidad de la Red</span>
              </div>

              {/* Point 1 */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                  <CloudSun className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Estiaje Prolongado</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Reducción crítica de caudales en las principales centrales hidroeléctricas del austro y la cuenca amazónica entre octubre y marzo.
                  </p>
                </div>
              </div>

              {/* Point 2 */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-sky-400 shrink-0">
                  <TrendingDown className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Presión sobre la Red Nacional</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Alta vulnerabilidad del suministro interconectado, limitando la capacidad de respuesta ante sobrecargas y fallas técnicas.
                  </p>
                </div>
              </div>

              {/* Point 3 */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 shrink-0">
                  <AlertOctagon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Riesgo de Racionamientos</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Cortes imprevistos y programados de energía que paralizan hogares, actividades laborales, cadenas de frío e industrias.
                  </p>
                </div>
              </div>
            </div>

            {/* Official Source Reference Note (From PDF Page 4) */}
            <div className="p-4 rounded-xl bg-[#0b1a36] border border-sky-900/40 text-xs text-slate-400 flex items-center justify-between">
              <div>
                <strong className="text-sky-300 font-semibold">Dato de Referencia:</strong> Aproximadamente el{' '}
                <span className="text-white font-bold">85%</span> de la generación eléctrica nacional proviene de hidroelectricidad.
              </div>
              <span className="text-[10px] text-slate-500 shrink-0 ml-3">Fuente: Primicias Ecuador</span>
            </div>
          </div>

          {/* Right Column: La Solución Defensiva YIRTECH */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-2xl bg-gradient-to-br from-[#102a5c] to-[#0a1733] border-2 border-sky-500/50 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-400/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-sky-500 text-white shadow-md">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-wide">
                  La Solución Defensiva YIRTECH
                </h3>
              </div>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                No podemos controlar el clima ni las decisiones de la red pública, pero sí podemos independizar tu suministro.
                Integramos tres componentes de ingeniería alemana y asiática certificados para crear un escudo energético autónomo:
              </p>

              {/* Equation Box (From PDF Page 4) */}
              <div className="p-5 rounded-xl bg-[#081429]/90 border border-sky-600/40 space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-3 rounded-lg bg-sky-950/80 border border-sky-800/60">
                    <Sun className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                    <div className="text-xs font-bold text-white">Solar Yirtech</div>
                    <div className="text-[10px] text-slate-400">Generación 100% limpia</div>
                  </div>
                  <div className="p-3 rounded-lg bg-sky-950/80 border border-sky-800/60">
                    <Battery className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                    <div className="text-xs font-bold text-white">Baterías Litio</div>
                    <div className="text-[10px] text-slate-400">Almacenamiento LFP</div>
                  </div>
                  <div className="p-3 rounded-lg bg-sky-950/80 border border-sky-800/60">
                    <Cpu className="w-5 h-5 text-sky-400 mx-auto mb-1" />
                    <div className="text-xs font-bold text-white">Inversor Híbrido</div>
                    <div className="text-[10px] text-slate-400">Gestión inteligente</div>
                  </div>
                </div>

                <div className="text-center pt-2 border-t border-sky-900/60">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    = Energía de Respaldo Automática y Autónoma
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    Conmutación imperceptible en menos de 10 milisegundos sin intervención humana.
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-sky-900/60 flex items-center justify-between text-xs text-slate-300 relative z-10">
              <span className="font-semibold text-white">Garantía de Suministro Continuo</span>
              <span className="text-sky-400 font-bold">100% Cero Emisiones</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
