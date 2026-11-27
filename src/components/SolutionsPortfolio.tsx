import React from 'react';
import { Home, Wallet, Briefcase, Check } from 'lucide-react';

export const SolutionsPortfolio: React.FC = () => {
  const solutions = [
    {
      id: 'residencias',
      title: 'Solución Residencial Premium, Confort o Básica',
      subtitle: 'Ahorro + Respaldo + Confort',
      description: 'Diseñados para reducir sustancialmente el consumo de red eléctrica y garantizar las cargas esenciales de tu hogar durante los cortes de luz.',
      icon: Home,
      features: [
        'Respaldo para refrigeración e iluminación clave',
        'Wi-Fi y enchufes para computadoras y celulares',
        'Ahorro notable en la factura mensual de electricidad',
        'Inversor monofásico/bifásico de alta eficiencia',
      ],
      badge: 'Más Popular Familiar',
      highlight: false,
    },
    {
      id: 'accesible',
      title: 'Presupuesto Accesible',
      subtitle: 'Energía Solar Modular Escalable',
      description: 'Soluciones escalables y accesibles que permiten priorizar cargas críticas hoy e ir ampliando la capacidad del banco de baterías y paneles mañana.',
      icon: Wallet,
      features: [
        'Inversión inicial contenida y modular',
        'Priorización de cargas indispensables de emergencia',
        'Capacidad de añadir módulos de litio progresivamente',
        'Apoyo para financiamiento flexible adaptado a tu presupuesto',
      ],
      badge: 'Inversión Progresiva',
      highlight: false,
    },
    {
      id: 'oficinas',
      title: 'Oficinas Administrativas de Empresas & PyMEs',
      subtitle: 'Productividad Continua sin Pausas',
      description: 'Respaldo sin interrupciones para computadores, servidores, enlaces de fibra/internet, conmutadores y sistemas de videovigilancia corporativa.',
      icon: Briefcase,
      features: [
        'Conmutación ultra rápida (<10ms) que no reinicia PCs',
        'Mantiene intacto el software de facturación y ERP',
        'Protección contra fluctuaciones y picos de voltaje',
        'Monitoreo centralizado para el departamento de TI',
      ],
      badge: 'Continuidad de Negocio',
      highlight: true,
    },
  ];

  return (
    <section id="soluciones" className="py-16 sm:py-24 bg-[#09152b] text-white border-b border-sky-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40">
            <span>Portafolio de Soluciones</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Soluciones YIRTECH <span className="text-sky-400">para cada cliente</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Cada instalación es dimensionada por ingenieros especialistas según tus requerimientos de carga,
            espacio de techado y horas de autonomía requeridas.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  item.highlight
                    ? 'bg-gradient-to-b from-[#102a5c] to-[#0c1f40] border-2 border-sky-400 shadow-xl shadow-sky-500/10'
                    : 'bg-[#0e2246]/60 border border-slate-800 hover:border-sky-700/60'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-sky-300 bg-sky-950/90 border border-sky-800/60 px-2.5 py-0.5 rounded-md">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                    <p className="text-xs font-semibold text-sky-400 mt-0.5">{item.subtitle}</p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>

                  <div className="pt-2 border-t border-slate-800/80 space-y-2">
                    {item.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
