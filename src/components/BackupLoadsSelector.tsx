import React, { useMemo, useState } from 'react';
import {
  Plus,
  Minus,
  Trash2,
  Search,
  Home,
  Building2,
  Zap,
  PlusCircle,
  X,
} from 'lucide-react';
import {
  RESIDENTIAL_LOADS,
  PYME_LOADS,
  LoadProfile,
  CatalogLoadItem,
  SelectedLoadItem,
} from '../data/loadsCatalog';

interface BackupLoadsSelectorProps {
  value: SelectedLoadItem[];
  onChange: React.Dispatch<React.SetStateAction<SelectedLoadItem[]>>;
}

const QUICK_RESIDENTIAL_IDS = [
  'res-refri',
  'res-focos-int',
  'res-router',
  'res-camaras',
  'res-laptop',
  'res-smart-tv',
];

const QUICK_PYME_IDS = [
  'pyme-pc-desk',
  'pyme-laptops',
  'pyme-router',
  'pyme-paneles-led',
  'pyme-camaras',
  'pyme-servidor',
];

export const BackupLoadsSelector: React.FC<BackupLoadsSelectorProps> = ({
  value,
  onChange,
}) => {
  const [profile, setProfile] = useState<LoadProfile>('residencial');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [showCustomForm, setShowCustomForm] = useState<boolean>(false);

  const [customName, setCustomName] = useState<string>('');
  const [customQty, setCustomQty] = useState<string>('1');
  const [customWatts, setCustomWatts] = useState<string>('200');
  const [customVoltage, setCustomVoltage] = useState<'110 V' | '220 V'>('110 V');
  const [customThreePhase, setCustomThreePhase] = useState<boolean>(false);

  const activeCatalog = profile === 'residencial' ? RESIDENTIAL_LOADS : PYME_LOADS;

  const categories = useMemo(() => {
    const unique = Array.from(new Set(activeCatalog.map((item) => item.category)));
    return ['Todas', ...unique];
  }, [activeCatalog]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeCatalog.filter((item) => {
      const matchesCat =
        selectedCategory === 'Todas' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCatalog, searchQuery, selectedCategory]);

  const quickItems = useMemo(() => {
    const ids = profile === 'residencial' ? QUICK_RESIDENTIAL_IDS : QUICK_PYME_IDS;
    return ids
      .map((id) => activeCatalog.find((item) => item.id === id))
      .filter((item): item is CatalogLoadItem => Boolean(item));
  }, [activeCatalog, profile]);

  const handleProfileChange = (nextProfile: LoadProfile) => {
    setProfile(nextProfile);
    setSelectedCategory('Todas');
    setSearchQuery('');
  };

  const handleAddCatalogItem = (item: CatalogLoadItem) => {
    onChange((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.id === item.id);
      if (existingIndex >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      const nextItem: SelectedLoadItem = {
        id: item.id,
        name: item.name,
        quantity: item.defaultQty,
        unitWatts: item.unitWatts,
        voltage: item.voltage,
        threePhase: item.threePhase,
        nightHours: item.defaultNightHours,
      };
      return [...prev, nextItem];
    });
  };

  const handleUpdateQuantity = (id: string, nextQty: number) => {
    if (nextQty <= 0) {
      onChange((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    onChange((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    onChange((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddCustomLoad = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customName.trim();
    if (!trimmedName) return;

    const qty = Math.max(1, parseInt(customQty, 10) || 1);
    const watts = Math.max(5, parseInt(customWatts, 10) || 200);
    const effectiveVoltage: '110 V' | '220 V' = customThreePhase ? '220 V' : customVoltage;

    const newItem: SelectedLoadItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmedName,
      quantity: qty,
      unitWatts: watts,
      voltage: effectiveVoltage,
      threePhase: customThreePhase,
      nightHours: 4.0,
      isCustom: true,
    };

    onChange((prev) => [...prev, newItem]);
    setCustomName('');
    setCustomQty('1');
    setCustomWatts('200');
    setCustomVoltage('110 V');
    setCustomThreePhase(false);
    setShowCustomForm(false);
  };

  const totalConnectedWatts = value.reduce(
    (sum, item) => sum + item.unitWatts * item.quantity,
    0
  );
  const totalUnitsCount = value.reduce((sum, item) => sum + item.quantity, 0);
  const hasThreePhase = value.some((item) => item.threePhase);
  const has220V = value.some((item) => item.voltage === '220 V');
  const electricalSpec = hasThreePhase
    ? '220 V Trifásico'
    : has220V
      ? '220 V Bifásico'
      : '110 V Monofásico';

  return (
    <div className="space-y-3 pt-2 border-t border-sky-900/50">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
          5. Cargas/Electrodomésticos a respaldar
        </label>
        {value.length > 0 && (
          <span className="text-xs font-black text-sky-400 tabular-nums shrink-0 whitespace-nowrap">
            {totalConnectedWatts.toLocaleString('es-EC')} W ({totalUnitsCount} eq.)
          </span>
        )}
      </div>

      {/* Profile Selector Tabs */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handleProfileChange('residencial')}
          className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            profile === 'residencial'
              ? 'bg-sky-500 text-white shadow-md'
              : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-700/60'
          }`}
        >
          <Home className="w-3.5 h-3.5 shrink-0" />
          <span>Matriz Residencial</span>
        </button>
        <button
          type="button"
          onClick={() => handleProfileChange('pyme')}
          className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            profile === 'pyme'
              ? 'bg-sky-500 text-white shadow-md'
              : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-700/60'
          }`}
        >
          <Building2 className="w-3.5 h-3.5 shrink-0" />
          <span>Matriz Oficina / PyME</span>
        </button>
      </div>

      {/* Quick-add Frequent Loads */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-medium text-slate-400">
          Selección rápida frecuente:
        </div>
        <div className="flex flex-wrap gap-1.5">
          {quickItems.map((item) => {
            const selected = value.find((v) => v.id === item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleAddCatalogItem(item)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all border whitespace-nowrap ${
                  selected
                    ? 'bg-sky-500/20 border-sky-400/70 text-sky-200'
                    : 'bg-[#09152b] border-slate-700/80 text-slate-300 hover:border-sky-500/60 hover:text-white'
                }`}
              >
                <Plus className="w-3 h-3 text-sky-400 shrink-0" />
                <span>{item.name}</span>
                {selected && (
                  <span className="ml-0.5 px-1.5 py-0.5 rounded bg-sky-500 text-white text-[10px] font-black tabular-nums">
                    ×{selected.quantity}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
        <div className="sm:col-span-7 relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar carga o electrodoméstico..."
            className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#09152b] border border-slate-700 focus:border-sky-400 focus:outline-none text-xs text-white placeholder-slate-500"
          />
        </div>
        <div className="sm:col-span-5">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filtrar por categoría"
            className="w-full px-2.5 py-2 rounded-xl bg-[#09152b] border border-slate-700 focus:border-sky-400 focus:outline-none text-xs text-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'Todas' ? 'Todas las categorías' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Scrollable Catalog List */}
      <div className="max-h-44 overflow-y-auto rounded-xl border border-sky-900/60 bg-[#09152b]/85 divide-y divide-slate-800/70">
        {filteredCatalog.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-400">
            No se encontraron cargas con "{searchQuery}". Usa el botón "Agregar otra carga" abajo.
          </div>
        ) : (
          filteredCatalog.map((item) => {
            const existing = value.find((v) => v.id === item.id);
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 px-3 py-2 hover:bg-sky-950/40 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-100 truncate">
                    {item.name}
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-2 tabular-nums">
                    <span>{item.unitWatts} W</span>
                    <span>•</span>
                    <span>{item.voltage}</span>
                    {item.threePhase && (
                      <>
                        <span>•</span>
                        <span className="text-amber-400 font-semibold">Trifásico</span>
                      </>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddCatalogItem(item)}
                  className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                    existing
                      ? 'bg-sky-600/30 border border-sky-400/60 text-sky-200 hover:bg-sky-600/50'
                      : 'bg-sky-500/15 border border-sky-700/60 text-sky-300 hover:bg-sky-500 hover:text-white'
                  }`}
                >
                  <Plus className="w-3 h-3" />
                  <span>{existing ? `+1 (×${existing.quantity})` : 'Agregar'}</span>
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Toggle Custom Load Form */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowCustomForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap"
        >
          {showCustomForm ? (
            <>
              <X className="w-3.5 h-3.5" />
              <span>Cerrar carga personalizada</span>
            </>
          ) : (
            <>
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Agregar otra carga no listada</span>
            </>
          )}
        </button>

        {value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="text-[11px] font-semibold text-slate-400 hover:text-red-300 transition-colors whitespace-nowrap"
          >
            Limpiar lista
          </button>
        )}
      </div>

      {/* Custom Load Inline Form */}
      {showCustomForm && (
        <form
          onSubmit={handleAddCustomLoad}
          className="p-3.5 rounded-xl bg-[#09152b] border border-amber-500/40 space-y-3"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Nueva carga personalizada
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <div className="sm:col-span-6 space-y-1">
              <label className="text-[11px] text-slate-400 block">
                Nombre del equipo o carga *
              </label>
              <input
                type="text"
                required
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Ej. Bomba cisterna, POS, Equipo médico"
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-amber-400 focus:outline-none text-xs text-white placeholder-slate-500"
              />
            </div>
            <div className="sm:col-span-3 space-y-1">
              <label className="text-[11px] text-slate-400 block">Cantidad</label>
              <input
                type="number"
                min="1"
                value={customQty}
                onChange={(e) => setCustomQty(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-amber-400 focus:outline-none text-xs text-white tabular-nums"
              />
            </div>
            <div className="sm:col-span-3 space-y-1">
              <label className="text-[11px] text-slate-400 block">Potencia c/u (W)</label>
              <input
                type="number"
                min="5"
                step="5"
                value={customWatts}
                onChange={(e) => setCustomWatts(e.target.value)}
                placeholder="200"
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-amber-400 focus:outline-none text-xs text-white tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-3">
              <div className="inline-flex rounded-lg bg-slate-900 border border-slate-700 p-0.5">
                {(['110 V', '220 V'] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => {
                      setCustomVoltage(v);
                      if (v === '110 V') setCustomThreePhase(false);
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap ${
                      customVoltage === v && !customThreePhase
                        ? 'bg-sky-500 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={customThreePhase}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setCustomThreePhase(checked);
                    if (checked) setCustomVoltage('220 V');
                  }}
                  className="rounded border-slate-600 bg-slate-900 text-amber-400 focus:ring-0"
                />
                <span>Trifásico</span>
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Agregar carga</span>
            </button>
          </div>
        </form>
      )}

      {/* Selected Loads List */}
      {value.length > 0 && (
        <div className="space-y-2 pt-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Cargas seleccionadas ({value.length})
          </div>
          <div className="max-h-52 overflow-y-auto space-y-1.5 pr-0.5">
            {value.map((item) => {
              const subtotalWatts = item.unitWatts * item.quantity;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#09152b] border border-sky-800/50"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-white truncate">
                      {item.name}
                      {item.isCustom && (
                        <span className="ml-1.5 text-[10px] font-bold text-amber-300">
                          (Personalizada)
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1.5 tabular-nums">
                      <span>{item.unitWatts} W c/u</span>
                      <span>•</span>
                      <span>{item.voltage}</span>
                      {item.threePhase && (
                        <>
                          <span>•</span>
                          <span className="text-amber-400 font-semibold">Trifásico</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-1 shrink-0 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Disminuir ${item.name}`}
                      className="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (!isNaN(val)) handleUpdateQuantity(item.id, val);
                      }}
                      aria-label={`Cantidad de ${item.name}`}
                      className="w-10 text-center py-0.5 rounded-md bg-slate-900 border border-slate-700 text-xs font-bold text-white tabular-nums focus:border-sky-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Aumentar ${item.name}`}
                      className="w-6 h-6 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Subtotal + Remove */}
                  <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
                    <span className="text-xs font-bold text-sky-300 tabular-nums w-16 text-right">
                      {subtotalWatts.toLocaleString('es-EC')} W
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      aria-label={`Eliminar ${item.name}`}
                      className="p-1 rounded-md text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-sky-950/70 border border-sky-700/50 text-[11px]">
            <div className="flex items-center gap-1.5 text-slate-200">
              <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>
                Potencia instalada:{' '}
                <strong className="text-white tabular-nums">
                  {(totalConnectedWatts / 1000).toFixed(2)} kW
                </strong>
              </span>
            </div>
            <div className="text-sky-300 font-semibold whitespace-nowrap">
              Configuración: <strong className="text-white">{electricalSpec}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
