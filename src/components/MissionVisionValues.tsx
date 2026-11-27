import React from 'react';
import { Target, Compass, HeartHandshake, Award, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export const MissionVisionValues: React.FC = () => {
  const values = [
    {
      title: 'Cuidado, Empatía y Responsabilidad Social',
      description: 'Buscamos proteger el bienestar y la tranquilidad del cliente. Creemos que el acceso a la energía y la tecnología sostenible es un motor de equidad para el avance del país.',
      icon: HeartHandshake,
    },
    {
      title: 'Provisión con Excelencia y Orientación al Cliente',
      description: 'Nos esforzamos por escuchar y comprender las necesidades reales. Buscamos asegurar la satisfacción con soluciones personalizadas, eficientes y de alta calidad.',
      icon: Award,
    },
    {
      title: 'Integridad y Transparencia',
      description: 'Actuamos con honestidad, transparencia, ética y responsabilidad, cumpliendo los compromisos asumidos, con soluciones confiables y beneficiosas para nuestros clientes y el Ecuador.',
      icon: ShieldCheck,
    },
    {
      title: 'Calidad y Mejora Continua',
      description: 'Entregamos soluciones que cumplen rigurosamente los estándares acordados y verificamos su desempeño; cada proyecto es una oportunidad para aprender, innovar y optimizar.',
      icon: Sparkles,
    },
  ];

  return (
    <section id="quienes-somos" className="py-16 sm:py-24 bg-[#09152b] text-white border-b border-sky-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        {/* Section 1: Quiénes Somos & Razón de Ser */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40">
              <span>¿Quiénes Somos?</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Una empresa ecuatoriana <span className="text-sky-400">con propósito</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              En <strong className="text-white">YIRTECH</strong> creemos que el acceso a la energía y la tecnología no debe ser un privilegio,
              sino una oportunidad para mejorar la calidad de vida de las personas y contribuir al progreso de nuestro país.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Somos una empresa ecuatoriana creada para acercar soluciones de energía y tecnología confiables, eficientes y accesibles
              a más hogares, empresas y comunidades en todo el territorio nacional.
            </p>
            <div className="p-4 rounded-xl bg-[#0e2246]/70 border border-sky-800/40 text-xs sm:text-sm text-sky-200 font-semibold italic">
              "Creemos en una tecnología más cercana, más útil y más humana. Una tecnología que acompañe, que transforme y que esté presente cuando más se necesita. YIRTECH: Tecnología para vivir hacia adelante."
            </div>
          </div>

          {/* Razón de ser callout */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-[#102a5c] to-[#0a1733] border border-sky-500/40 space-y-5 shadow-2xl">
            <div className="text-xs font-bold uppercase tracking-widest text-sky-300">
              Nuestra Razón de Ser
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
              "Creemos que vivir bien no debería depender de la suerte."
            </h3>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              Que tener energía, conexión y acceso a la tecnología no tendría que ser un lujo, sino parte natural de avanzar,
              trabajar, crecer y vivir tranquilos.
            </p>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              Porque mientras el mundo avanza, millones de personas todavía viven esperando que vuelva la luz, limitando sus oportunidades o postergando su futuro. Y nosotros no queremos acostumbrarnos a eso.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-bold text-sky-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Soluciones que hacen la vida más estable, más eficiente y más libre.</span>
            </div>
          </div>
        </div>

        {/* Section 2: Misión y Visión 2031 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0e2246]/60 border border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-500/20 text-sky-400">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Misión</h3>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Brindar soluciones integrales de energía y tecnología, con sistemas fotovoltaicos confiables, eficientes y accesibles,
              que mejoren la calidad de vida de más hogares, empresas y comunidades, mediante servicios de diseño, asesoramiento técnico,
              implementación y posventa, con calidad, responsabilidad, mejora continua y enfoque humano, para que el aprovechamiento de la energía solar,
              que nos llega gratuitamente todos los días, sea una herramienta de estabilidad y progreso.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0e2246]/60 border border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-500/20 text-sky-400">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Visión 2031</h3>
                <span className="text-[11px] text-sky-400 font-semibold">Rumbo Estratégico</span>
              </div>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Ser en 2031 una empresa reconocida por hacer accesible soluciones de energía confiables y de calidad
              a más hogares y organizaciones, contribuyendo al desarrollo de un país más eficiente, conectado y preparado para el futuro.
            </p>
          </div>
        </div>

        {/* Section 3: Valores Corporativos (From PDF Page 13) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Nuestros Valores
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Los principios que guían cada proyecto de ingeniería e instalación en YIRTECH.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-[#0e2246]/40 border border-slate-800/80 space-y-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 w-fit">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white leading-snug">{v.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
