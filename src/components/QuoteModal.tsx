import React, { useState } from 'react';
import { X, Send, MessageCircle, CheckCircle2, Shield } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetSolution?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  presetSolution = '',
}) => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    ciudad: 'Quito',
    solucion: presetSolution || 'Residencial',
    planillaAprox: '$100 - $250 USD',
    comentario: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Update solution if preset changes
  React.useEffect(() => {
    if (presetSolution) {
      setFormData((prev) => ({ ...prev, solucion: presetSolution }));
    }
  }, [presetSolution]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre || !formData.telefono) return;
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hola YIRTECH, deseo cotizar:\n` +
      `- Solución: ${formData.solucion}\n` +
      `- Nombre: ${formData.nombre || 'Interesado'}\n` +
      `- Teléfono: ${formData.telefono || 'Por coordinar'}\n` +
      `- Ciudad: ${formData.ciudad}\n` +
      `- Planilla estimada: ${formData.planillaAprox}\n` +
      `- Nota: ${formData.comentario || 'Deseo evaluación técnica para respaldo ante cortes de luz.'}`
    );
    window.open(`https://wa.me/593984391256?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#0e2246] border border-sky-600/50 rounded-3xl p-6 sm:p-8 text-white shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4 animate-in fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">
              ¡Cotización Solicitada!
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Hemos recibido tu información para <strong className="text-white">{formData.solucion}</strong>. Un especialista técnico te contactará al {formData.telefono}.
            </p>
            <div className="pt-3 flex flex-col gap-2">
              <button
                onClick={handleWhatsApp}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-xs sm:text-sm text-white shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Continuar por WhatsApp (Respuesta Rápida)</span>
              </button>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="py-2 text-xs text-slate-400 hover:text-white"
              >
                Cerrar ventana
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
                <Shield className="w-3.5 h-3.5" />
                <span>Evaluación Técnica Gratuita</span>
              </div>
              <h3 className="text-xl font-black text-white">
                Cotizar Sistema Solar YIRTECH
              </h3>
              <p className="text-xs text-slate-300">
                Respaldo continuo con paneles solares e inversores con baterías de litio en Ecuador.
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">
                Solución o Tipo de Proyecto
              </label>
              <select
                value={formData.solucion}
                onChange={(e) => setFormData({ ...formData, solucion: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
              >
                <option value="Solución Residencial Premium, Confort o Básica">Solución Residencial Premium, Confort o Básica (Ahorro + Respaldo)</option>
                <option value="Presupuesto Accesible">Presupuesto Accesible (Modular Escalable)</option>
                <option value="Oficinas Administrativas">Oficinas Administrativas (Continuidad IT)</option>
                <option value="Empresas & PyMEs">Empresas & PyMEs (Eficiencia + Respaldo Crítico)</option>
                <option value="Sistema Híbrido Personalizado">Sistema Híbrido Personalizado</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">
                  Teléfono / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+593 98 439 1256"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">
                  Ciudad
                </label>
                <select
                  value={formData.ciudad}
                  onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
                >
                  <option value="Quito">Quito / Pichincha</option>
                  <option value="Guayaquil">Guayaquil / Guayas</option>
                  <option value="Cuenca">Cuenca / Azuay</option>
                  <option value="Manta">Manta / Manabí</option>
                  <option value="Machala">Machala / El Oro</option>
                  <option value="Ambato">Ambato / Tungurahua</option>
                  <option value="Otra Ciudad">Otra ciudad en Ecuador</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">
                  Planilla de Luz Mensual Aprox.
                </label>
                <select
                  value={formData.planillaAprox}
                  onChange={(e) => setFormData({ ...formData, planillaAprox: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
                >
                  <option value="Menos de $80 USD">Menos de $80 USD</option>
                  <option value="$80 - $200 USD">$80 - $200 USD</option>
                  <option value="$200 - $500 USD">$200 - $500 USD</option>
                  <option value="Más de $500 USD">Más de $500 USD</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">
                Comentarios Adicionales
              </label>
              <textarea
                rows={2}
                placeholder="Ej. Requiero respaldo para refrigerador, 3 computadoras e internet..."
                value={formData.comentario}
                onChange={(e) => setFormData({ ...formData, comentario: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 font-bold text-xs sm:text-sm text-white shadow-lg transition-all"
              >
                Solicitar Cotización Web
              </button>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-xs sm:text-sm text-white transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Por WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
