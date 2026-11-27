import React, { useState, useRef } from 'react';
import { Calculator, MessageSquare, Camera, Upload, X, Ruler, User, Mail } from 'lucide-react';
import {
  GoogleMapsLocationPicker,
  SelectedLocationInfo,
} from './GoogleMapsLocationPicker';
import { BackupLoadsSelector } from './BackupLoadsSelector';
import { SelectedLoadItem } from '../data/loadsCatalog';

export const InteractiveSolarCalculator: React.FC = () => {
  const [locationInfo, setLocationInfo] = useState<SelectedLocationInfo>({
    lat: -0.180653,
    lng: -78.467834,
    label: 'Quito, Ecuador',
    irradianceHsp: 4.9,
    zoneName: 'Sierra Norte / Quito',
  });
  const [monthlyBill, setMonthlyBill] = useState<number>(120);
  const [backupHours, setBackupHours] = useState<number>(8);
  const [areaLength, setAreaLength] = useState<string>('');
  const [areaWidth, setAreaWidth] = useState<string>('');
  const [areaPhotos, setAreaPhotos] = useState<{ name: string; previewUrl: string }[]>([]);
  const [selectedLoads, setSelectedLoads] = useState<SelectedLoadItem[]>([]);
  const [clientFullName, setClientFullName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parsedLength = parseFloat(areaLength);
  const parsedWidth = parseFloat(areaWidth);
  const availableAreaM2 =
    !isNaN(parsedLength) && !isNaN(parsedWidth) && parsedLength > 0 && parsedWidth > 0
      ? Number((parsedLength * parsedWidth).toFixed(1))
      : null;

  // Electrical demand derived from Step 5 selected loads
  const totalLoadsWatts = selectedLoads.reduce(
    (sum, item) => sum + item.unitWatts * item.quantity,
    0
  );
  const hasThreePhase = selectedLoads.some((item) => item.threePhase);
  const has220V = selectedLoads.some((item) => item.voltage === '220 V');
  const electricalConfigLabel = hasThreePhase
    ? '220 V Trifásico'
    : has220V
      ? '220 V Bifásico'
      : '110 V Monofásico';

  const areaText = availableAreaM2
    ? `${parsedLength}m x ${parsedWidth}m (${availableAreaM2} m²)`
    : 'Por definir en sitio';

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newPhotos = Array.from(files)
      .slice(0, 3 - areaPhotos.length)
      .map((file) => ({
        name: file.name,
        previewUrl: URL.createObjectURL(file),
      }));

    setAreaPhotos((prev) => [...prev, ...newPhotos].slice(0, 3));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemovePhoto = (index: number) => {
    setAreaPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const buildWhatsAppQuoteUrl = () => {
    const loadsLines =
      selectedLoads.length > 0
        ? `- Cargas/Electrodomésticos a respaldar (${totalLoadsWatts.toLocaleString('es-EC')} W totales - ${electricalConfigLabel}):\n` +
          selectedLoads
            .map(
              (l) =>
                `  • ${l.name} x${l.quantity} (${(l.unitWatts * l.quantity).toLocaleString('es-EC')} W, ${l.voltage}${l.threePhase ? ', Trifásico' : ''})`
            )
            .join('\n') +
          '\n'
        : '- Cargas/Electrodomésticos a respaldar: Por definir\n';

    const trimmedName = clientFullName.trim();
    const trimmedEmail = clientEmail.trim();
    const text = encodeURIComponent(
      `*SOLICITUD DE COTIZACIÓN - YIRTECH*\n` +
        `Hola Yirtech, solicito una cotización formal con la siguiente información:\n\n` +
        (trimmedName ? `- Nombre y apellido: ${trimmedName}\n` : '') +
        (trimmedEmail ? `- Correo electrónico: ${trimmedEmail}\n` : '') +
        `- Ubicación inmueble: ${locationInfo.label}\n` +
        `- Coordenadas Google Maps: https://maps.google.com/?q=${locationInfo.lat.toFixed(5)},${locationInfo.lng.toFixed(5)}\n` +
        `- Irradiancia estimada zona: ${locationInfo.irradianceHsp} kWh/m²/día (${locationInfo.zoneName})\n` +
        `- Planilla eléctrica mensual: $${monthlyBill} USD/mes\n` +
        `- Horas de respaldo requeridas: ${backupHours} horas\n` +
        `- Área disponible para paneles: ${areaText}\n` +
        (areaPhotos.length > 0
          ? `- Fotos del área: Tengo ${areaPhotos.length} foto(s) lista(s) para enviar por este chat.\n`
          : '') +
        loadsLines +
        `\nPor favor enviarme la cotización formal y coordinar la evaluación técnica.`
    );
    return `https://wa.me/593984391256?text=${text}`;
  };

  const whatsappQuoteUrl = buildWhatsAppQuoteUrl();

  return (
    <section id="calculadora" className="py-16 sm:py-24 bg-[#0a1730] text-white border-b border-sky-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-3 py-1 rounded-md border border-sky-800/40">
            <Calculator className="w-3.5 h-3.5" />
            <span>Información para tu cotización</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Calcula tu inversión, <span className="text-sky-400">ahorro y horas de respaldo</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Déjanos la información del siguiente formulario y un ingeniero realizará un estudio preliminar sin costo para preparar tu cotización personalizada
          </p>
        </div>

        {/* Centered Quote Information Card */}
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#0e2246]/80 border border-sky-800/50 space-y-6 shadow-2xl">
          {/* Client Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-sky-900/50">
            <div className="space-y-2">
              <label
                htmlFor="quote-client-name"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300"
              >
                <User className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Nombre y apellido</span>
              </label>
              <input
                id="quote-client-name"
                type="text"
                autoComplete="name"
                placeholder="Ej. Carlos Mendoza"
                value={clientFullName}
                onChange={(e) => setClientFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#09152b] border border-slate-700 focus:border-sky-400 focus:outline-none text-xs sm:text-sm text-white placeholder-slate-500"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="quote-client-email"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300"
              >
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Correo electrónico</span>
              </label>
              <input
                id="quote-client-email"
                type="email"
                autoComplete="email"
                placeholder="Ej. carlos@ejemplo.com"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#09152b] border border-slate-700 focus:border-sky-400 focus:outline-none text-xs sm:text-sm text-white placeholder-slate-500"
              />
            </div>
          </div>

          {/* Control 1: Google Maps Property Location */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
              1. Ubicación inmueble (para calcular la irradiancia solar en la zona)
            </label>
            <GoogleMapsLocationPicker value={locationInfo} onChange={setLocationInfo} />
          </div>

          {/* Control 2: Monthly Electric Bill */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                2. Valor promedio planilla eléctrica mensual:
              </label>
              <span className="text-lg font-black text-amber-400 tabular-nums">
                ${monthlyBill} USD
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="800"
              step="10"
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>$30 USD</span>
              <span>$250 USD</span>
              <span>$500 USD</span>
              <span>$800+ USD</span>
            </div>
          </div>

          {/* Control 3: Backup Hours Needed */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                3. Horas de respaldo requeridas ante apagón:
              </label>
              <span className="text-lg font-black text-sky-400 tabular-nums">
                {backupHours} Horas
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[4, 8, 12, 18].map((hours) => (
                <button
                  key={hours}
                  type="button"
                  onClick={() => setBackupHours(hours)}
                  className={`py-2 text-xs font-bold rounded-xl transition-all ${
                    backupHours === hours
                      ? 'bg-sky-500 text-white shadow-md'
                      : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-700/60'
                  }`}
                >
                  {hours} Horas
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400">
              Cubre refrigeración, sistemas de iluminación, Wi-Fi, laptops y cámaras durante cortes prolongados de estiaje.
            </p>
          </div>

          {/* Control 4: Photo & Approximate Area for Panels */}
          <div className="space-y-3 pt-2 border-t border-sky-900/50">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                4. Foto y medidas aproximadas área disponible para paneles
              </label>
              {availableAreaM2 !== null && (
                <span className="text-xs font-black text-emerald-400 tabular-nums shrink-0">
                  {availableAreaM2} m²
                </span>
              )}
            </div>

            {/* Approximate Dimensions Inputs */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                  <Ruler className="w-3 h-3 text-sky-400" />
                  <span>Largo aprox. (m)</span>
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  placeholder="Ej. 6"
                  value={areaLength}
                  onChange={(e) => setAreaLength(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 focus:border-sky-400 focus:outline-none text-xs sm:text-sm text-white placeholder-slate-500 tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                  <Ruler className="w-3 h-3 text-sky-400" />
                  <span>Ancho aprox. (m)</span>
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  placeholder="Ej. 4"
                  value={areaWidth}
                  onChange={(e) => setAreaWidth(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 focus:border-sky-400 focus:outline-none text-xs sm:text-sm text-white placeholder-slate-500 tabular-nums"
                />
              </div>
            </div>

            {/* Photo Upload Zone */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={areaPhotos.length >= 3}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-dashed border-sky-700/70 bg-[#09152b]/70 hover:bg-[#09152b] hover:border-sky-400 text-xs font-semibold text-slate-300 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Camera className="w-4 h-4 text-sky-400 shrink-0" />
              <span>
                {areaPhotos.length >= 3
                  ? 'Máximo 3 fotos adjuntas'
                  : 'Subir foto del techo, terraza o área disponible (máx. 3)'}
              </span>
              <Upload className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>

            {areaPhotos.length > 0 && (
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {areaPhotos.map((photo, idx) => (
                  <div
                    key={idx}
                    className="relative group rounded-xl overflow-hidden border border-sky-800/60 bg-slate-900 aspect-[4/3]"
                  >
                    <img
                      src={photo.previewUrl}
                      alt={`Área disponible ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(idx)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-black/75 text-white hover:bg-red-500 transition-colors"
                      aria-label="Eliminar foto"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Control 5: Backup Loads / Appliances Selector */}
          <BackupLoadsSelector value={selectedLoads} onChange={setSelectedLoads} />

          {/* CTAs */}
          <div className="pt-4 border-t border-sky-900/50">
            <a
              href={whatsappQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.01]"
            >
              <MessageSquare className="w-4 h-4 fill-white shrink-0" />
              <span>Solicitar cotización</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
