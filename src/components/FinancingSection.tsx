import React from 'react';
import { CreditCard, Percent, Wrench, PiggyBank, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';

export const FinancingSection: React.FC = () => {
  const whatsappFinancingUrl = `https://wa.me/593984391256?text=${encodeURIComponent(
    'Hola YIRTECH, deseo consultar las opciones de financiamiento disponibles para el sistema solar fotovoltaico cotizado.'
  )}`;
  const points = [
    {
      title: 'Créditos Flexibles',
      subtitle: 'Cuotas según tu flujo de caja',
      description: 'Estructuración de pagos adaptados a los ciclos financieros de tu familia o negocio, facilitando la amortización.',
      icon: CreditCard,
    },
    {
      title: 'Tasas Atractivas',
      subtitle: 'Condiciones preferenciales',
      description: 'Acceso a líneas de financiamiento verde y sostenibilidad con tasas competitivas del mercado financiero.',
      icon: Percent,
    },
    {
      title: 'Proyectos Completos',
      subtitle: 'Estudio, ingeniería, suministro e instalación',
      description: 'Solución llave en mano: nos encargamos de la ingeniería, suministro, instalación, y puesta en operación.',
      icon: Wrench,
    },
    {
      title: 'Ahorro Inmediato',
      subtitle: 'Menos factura desde el primer mes',
      description: 'La disminución de tu gasto en la planilla eléctrica ayuda a cubrir la cuota de tu propio activo solar.',
      icon: PiggyBank,
    },
  ];

  return (
    <section id="financiamiento" className="py-16 sm:py-20 bg-[#0a1730] text-white border-b border-sky-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40">
            <span>Facilidades de Adquisición</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Financiamiento <span className="text-sky-400">Inteligente</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Desde instalaciones residenciales hasta desarrollos industriales,
            buscamos una opción que se ajuste a tus metas y liquidez.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {points.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0e2246]/60 border border-slate-800 hover:border-sky-500/50 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 w-fit">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{p.title}</h3>
                    <p className="text-xs font-semibold text-sky-400 mt-0.5">{p.subtitle}</p>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{p.description}</p>
                </div>
                <div className="pt-3 border-t border-slate-800 flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Aprobación ágil</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#102a5c] via-[#0d2248] to-[#102a5c] border border-sky-500/40 text-center max-w-4xl mx-auto space-y-4 shadow-xl">
          <h3 className="text-lg sm:text-xl font-bold text-white">
            ¿Deseas conocer las opciones de crédito disponibles para tu proyecto?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            Nuestros asesores te presentarán el plan de amortización con el retorno de inversión detallado según tu tarifa de luz actual.
          </p>
          <div className="pt-2">
            <a
              href={whatsappFinancingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/25 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4 fill-white shrink-0" />
              <span>Consultar opciones de financiamiento</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
