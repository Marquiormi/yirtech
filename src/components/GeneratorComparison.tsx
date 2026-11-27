import React from 'react';
import { XCircle, CheckCircle, Fuel, Volume2, DollarSign, Wind, Wrench, Sun, Battery, VolumeX, Smartphone, Zap } from 'lucide-react';

export const GeneratorComparison: React.FC = () => {
  return (
    <section id="comparativa" className="py-16 sm:py-20 bg-[#09152b] text-white border-b border-sky-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40">
            <span>Tecnología de Respaldo Limpia</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Sin combustible <span className="text-sky-400">para el respaldo</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Los generadores a diésel o gasolina son ruidosos, costosos y contaminantes.
            Descubre por qué la tecnología solar híbrida de YIRTECH es la opción definitiva.
          </p>
        </div>

        {/* Side-by-Side Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Left Card: Generador Tradicional (Red theme) */}
          <div className="p-6 sm:p-8 rounded-3xl bg-red-950/20 border-2 border-red-500/30 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-red-900/40">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-red-500/20 text-red-400">
                    <Fuel className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-red-400">Generador Tradicional</h3>
                    <p className="text-xs text-red-300/80">Diésel o Gasolina Fósil</p>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-red-900/60 text-red-300 border border-red-800">
                  Desventajas
                </span>
              </div>

              <ul className="space-y-4 pt-6 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-red-200">Compra, transporte y almacenaje:</strong> Obligación de almacenar bidones de combustible inflamable en tu predio.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-red-200">Alto costo recurrente:</strong> Cada hora de apagón consume galones de combustible a precio de mercado.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Volume2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-red-200">Ruido ensordecedor:</strong> Ruido molesto (80-95 dB) que perturba el descanso familiar o el trabajo en oficina.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Wind className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-red-200">Gases tóxicos y humo:</strong> Emisiones contaminantes de monóxido de carbono e impurezas.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Wrench className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-red-200">Mantenimiento continuo:</strong> Cambios de aceite frecuentes, bujías, filtros y riesgo de que no arranque.
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-red-950/60 border border-red-900/50 text-center text-xs text-red-300">
              Arranca manualmente o con demoras de varios minutos.
            </div>
          </div>

          {/* Right Card: Solución YIRTECH (Green / Cyan theme) */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0f284e]/60 border-2 border-emerald-500/50 flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-emerald-500/30">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <Sun className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-emerald-400">Solución YIRTECH</h3>
                    <p className="text-xs text-emerald-300/80">Solar Híbrido + Litio LFP</p>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-600">
                  Recomendado
                </span>
              </div>

              <ul className="space-y-4 pt-6 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Energía 100% gratuita del sol:</strong> Se recarga automáticamente con radiación solar cada día sin gastar ni un dólar.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Battery className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Almacenamiento eficiente en Litio:</strong> Baterías LiFePO4 de alta densidad, seguras y de 6.000+ ciclos de vida.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <VolumeX className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Operación 100% silenciosa:</strong> Cero decibeles molestos. Disfruta de la tranquilidad en tu casa y oficina.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Wind className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Cero emisiones ni humo local:</strong> 100% limpio y ecológico. Apto para interiores sin peligro de asfixia.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Monitoreo inteligente por App móvil:</strong> Visualiza en tu teléfono la generación en vivo, nivel de batería y consumo.
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-600/40 text-center text-xs text-emerald-300 font-semibold">
              Conmutación automática instantánea en menos de 10 milisegundos.
            </div>
          </div>
        </div>

        {/* Highlight Banner (From PDF Page 6) */}
        <div className="mt-12 max-w-4xl mx-auto p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-sky-900/80 via-blue-900/90 to-sky-900/80 border border-sky-500/50 text-center shadow-lg">
          <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-black tracking-wide text-white uppercase">
            <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
            <span>Energía de respaldo sin combustible, sin ruido y sin humo</span>
          </div>
        </div>
      </div>
    </section>
  );
};
