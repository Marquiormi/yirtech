import React, { useState } from 'react';
import { Shield, Zap, ArrowRight, Sun, BatteryCharging, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';

interface HeroProps {
  onOpenQuote: () => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote, onOpenCalculator }) => {
  const [simulationMode, setSimulationMode] = useState<'normal' | 'apagon'>('normal');

  return (
    <section id="inicio" className="relative bg-[#0b1a36] text-white overflow-hidden pt-8 pb-16 lg:py-20 border-b border-sky-950">
      {/* Background Decorative Solar Grid lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Top Kicker - clean unboxed metadata */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-sky-400 mb-4">
          <span className="flex items-center gap-1.5 bg-sky-950/80 border border-sky-800/60 px-3 py-1 rounded-md text-sky-300">
            <Shield className="w-3.5 h-3.5 text-sky-400" />
            Soluciones Solares Fotovoltaicas
          </span>
          <span className="text-slate-500">·</span>
          <span className="text-slate-300">Respaldo Inteligente ante el Estiaje</span>
          <span className="text-slate-500">·</span>
          <span className="text-amber-400 font-bold">Ecuador</span>
        </div>

        {/* 2-Column Split Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline & Executive Summary */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
              TU ENERGÍA. <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-300 to-blue-200">
                TU AHORRO.
              </span>{' '}
              <br className="hidden sm:inline" />
              TU RESPALDO.
            </h1>

            {/* Executive Summary Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0f244c]/80 border border-sky-800/40 backdrop-blur-sm space-y-3 shadow-xl shadow-black/20">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Activity className="w-4 h-4 text-sky-400" />
                <span>Resumen Ejecutivo YIRTECH</span>
              </div>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Soluciones inteligentes para <strong className="text-white font-semibold">generar, almacenar y disponer de energía eléctrica limpia</strong> cuando más la necesitas.
                Frente a los racionamientos y la vulnerabilidad de la red durante el estiaje en Ecuador, garantizamos energía continua y automática para tu hogar y empresa.
              </p>
            </div>

            {/* 5 Core Pillars Unboxed Metadata Strip (From PDF Page 1) */}
            <div className="pt-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                Pilares Estratégicos del Sistema
              </p>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold text-slate-200">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800/40">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Ahorro
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800/40">
                  <span className="w-2 h-2 rounded-full bg-sky-400" /> Respaldo
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800/40">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" /> Continuidad
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800/40">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> Independencia
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800/40">
                  <span className="w-2 h-2 rounded-full bg-blue-400" /> Protección
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl hover:from-sky-400 hover:to-blue-500 shadow-xl shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Solicitar Evaluación Técnica</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCalculator}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-xl transition-all"
              >
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Simular Ahorro y Batería</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset + Live Outage Simulator */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-sky-800/50 shadow-2xl group">
              <img
                src="/src/assets/images/hero_solar_ecuador_1794440904299.jpg"
                alt="Instalación Solar Fotovoltaica con Respaldo Yirtech en Ecuador"
                className="w-full h-[340px] sm:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a36] via-[#0b1a36]/40 to-transparent"></div>

              {/* Float badge: BIPV Global member & Status */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-md bg-[#0b1a36]/90 border border-sky-500/40 text-[11px] font-semibold text-sky-300 backdrop-blur-md">
                  Miembros de BIPV GLOBAL
                </span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-950/90 border border-emerald-500/40 text-[11px] font-bold text-emerald-300 flex items-center gap-1.5 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Sistema Operativo 24/7
                </span>
              </div>

              {/* Interactive Simulation Switcher Inside the Hero Visual */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#09152b]/95 border border-sky-700/50 backdrop-blur-md space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Simulador de Respuesta Energética
                  </span>
                  <div className="flex items-center bg-slate-900/90 p-0.5 rounded-lg border border-slate-700 text-[11px]">
                    <button
                      onClick={() => setSimulationMode('normal')}
                      className={`px-2.5 py-1 rounded font-medium transition-colors ${
                        simulationMode === 'normal'
                          ? 'bg-sky-500 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Red Activa
                    </button>
                    <button
                      onClick={() => setSimulationMode('apagon')}
                      className={`px-2.5 py-1 rounded font-medium transition-colors ${
                        simulationMode === 'apagon'
                          ? 'bg-red-500 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      ¡Apagón en Red!
                    </button>
                  </div>
                </div>

                {simulationMode === 'normal' ? (
                  <div className="flex items-center justify-between text-xs text-slate-300 pt-1 border-t border-slate-800">
                    <div className="flex items-center gap-1.5 text-sky-400 font-medium">
                      <Sun className="w-3.5 h-3.5" />
                      <span>Generación Solar Directa</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                      <BatteryCharging className="w-3.5 h-3.5" />
                      <span>Baterías cargando al 100%</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5 pt-1 border-t border-red-900/50">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-red-400 font-semibold">
                        <AlertTriangle className="w-3.5 h-3.5" /> Red Externa: 0V
                      </span>
                      <span className="flex items-center gap-1 text-emerald-400 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Respaldo Yirtech: ACTIVO
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Conmutación en <strong className="text-sky-300">&lt;10ms</strong>. Luces, servidores, refrigeradores y Wi-Fi continúan sin interrupciones.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Micro-stats under image */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-[#0f244c]/60 border border-sky-900/50">
                <div className="text-base sm:text-lg font-bold text-sky-400 tabular-nums">&lt; 10 ms</div>
                <div className="text-[10px] text-slate-400 font-medium">Conmutación</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#0f244c]/60 border border-sky-900/50">
                <div className="text-base sm:text-lg font-bold text-emerald-400 tabular-nums">0% Diésel</div>
                <div className="text-[10px] text-slate-400 font-medium">100% Silencioso</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#0f244c]/60 border border-sky-900/50">
                <div className="text-base sm:text-lg font-bold text-amber-400 tabular-nums">6.000+</div>
                <div className="text-[10px] text-slate-400 font-medium">Ciclos Litio LFP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
