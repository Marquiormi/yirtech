/// <reference types="google.maps" />
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  useMapsLibrary,
  useMap,
  useApiLoadingStatus,
  APILoadingStatus,
  MapMouseEvent,
} from '@vis.gl/react-google-maps';
import { MapPin, Search, Crosshair, Sun, Loader2 } from 'lucide-react';

export interface SelectedLocationInfo {
  lat: number;
  lng: number;
  label: string;
  irradianceHsp: number; // kWh/m2/day (Horas Sol Pico)
  zoneName: string;
}

interface GoogleMapsLocationPickerProps {
  value: SelectedLocationInfo;
  onChange: (location: SelectedLocationInfo) => void;
}

/**
 * Estimates daily Peak Sun Hours (HSP / kWh/m²/día) for coordinates in Ecuador
 * based on regional solar irradiance profiles (Sierra/Andes, Costa, Amazonía, Insular).
 */
export function estimateEcuadorSolarIrradiance(lat: number, lng: number): {
  irradianceHsp: number;
  zoneName: string;
} {
  // Galápagos / Insular
  if (lng < -88) {
    return { irradianceHsp: 5.2, zoneName: 'Región Insular (Galápagos)' };
  }
  // Región Costa (oeste de los Andes)
  if (lng < -79.2 && lat >= -4.0 && lat <= 1.5) {
    // Norte de Esmeraldas ligeramente más nuboso; Guayas/Manabí/Santa Elena más alto
    if (lat > 0.3) {
      return { irradianceHsp: 4.1, zoneName: 'Costa Norte' };
    }
    if (lng < -80.2) {
      return { irradianceHsp: 4.7, zoneName: 'Perfil Costero' };
    }
    return { irradianceHsp: 4.4, zoneName: 'Región Costa' };
  }
  // Región Amazónica (este de los Andes)
  if (lng > -77.8) {
    return { irradianceHsp: 3.9, zoneName: 'Región Amazónica' };
  }
  // Región Interandina / Sierra (alta irradiancia por altitud y latitud ecuatorial)
  if (lat > -0.5) {
    return { irradianceHsp: 4.9, zoneName: 'Sierra Norte / Quito' };
  }
  if (lat < -2.3) {
    return { irradianceHsp: 4.8, zoneName: 'Sierra Sur / Austro' };
  }
  return { irradianceHsp: 4.7, zoneName: 'Sierra Centro' };
}

const DEFAULT_ECUADOR_CENTER = { lat: -0.180653, lng: -78.467834 }; // Quito, Ecuador

const MapPickerInner: React.FC<{
  value: SelectedLocationInfo;
  onChange: (location: SelectedLocationInfo) => void;
}> = ({ value, onChange }) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close autocomplete dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch autocomplete predictions using modern Places API (New)
  useEffect(() => {
    if (!placesLib || !searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
    if (!sessionTokenRef.current) {
      sessionTokenRef.current = new AutocompleteSessionToken();
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: searchQuery,
          sessionToken: sessionTokenRef.current!,
          includedRegionCodes: ['EC'],
          language: 'es',
        });
        if (!cancelled) {
          setSuggestions(res?.suggestions ?? []);
          setShowDropdown(true);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setSuggestions([]);
        }
      } finally {
        if (!cancelled) setIsSearching(false);
      }
    }, 280);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [placesLib, searchQuery]);

  const updateCoordinates = useCallback(
    (lat: number, lng: number, label?: string, zoomLevel?: number) => {
      const { irradianceHsp, zoneName } = estimateEcuadorSolarIrradiance(lat, lng);
      const formattedCoords = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
      onChange({
        lat,
        lng,
        label: label || `Punto en mapa (${formattedCoords})`,
        irradianceHsp,
        zoneName,
      });
      if (map) {
        map.panTo({ lat, lng });
        if (zoomLevel) {
          map.setZoom(zoomLevel);
        }
      }
    },
    [map, onChange]
  );

  const handleSelectSuggestion = async (suggestion: google.maps.places.AutocompleteSuggestion) => {
    if (!suggestion.placePrediction) return;
    try {
      const place = suggestion.placePrediction.toPlace();
      await place.fetchFields({
        fields: ['formattedAddress', 'location', 'viewport'],
      });
      sessionTokenRef.current = null;
      setSuggestions([]);
      setShowDropdown(false);

      const loc = place.location;
      if (loc) {
        const lat = loc.lat();
        const lng = loc.lng();
        const address = place.formattedAddress || suggestion.placePrediction.text.text;
        setSearchQuery(address);
        updateCoordinates(lat, lng, address, 16);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (
        msg.includes('RESOURCE_EXHAUSTED') ||
        msg.includes('OVER_QUERY_LIMIT') ||
        msg.includes('429')
      ) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
    }
  };

  const handleMapClick = (ev: MapMouseEvent) => {
    const latLng = ev.detail.latLng;
    if (!latLng) return;
    updateCoordinates(latLng.lat, latLng.lng);
  };

  const handleMarkerDragEnd = (ev: google.maps.MapMouseEvent) => {
    if (!ev.latLng) return;
    updateCoordinates(ev.latLng.lat(), ev.latLng.lng());
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const { latitude, longitude } = pos.coords;
        setSearchQuery('Mi ubicación actual');
        updateCoordinates(latitude, longitude, 'Ubicación GPS actual', 17);
      },
      () => {
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200 space-y-2">
        <div className="font-bold">No se pudo cargar el mapa interactivo de Google Maps.</div>
        <p className="text-slate-300">
          Verifica la conexión o la clave de Google Maps Platform. Mientras tanto, puedes usar las coordenadas predeterminadas de Ecuador.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-3">
      {/* Search Box + GPS button */}
      <div className="flex flex-col sm:flex-row gap-2 relative z-20">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.trim()) setShowDropdown(true);
            }}
            onFocus={() => {
              if (suggestions.length > 0) setShowDropdown(true);
            }}
            placeholder="Busca tu dirección, sector o ciudad en Ecuador..."
            className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#09152b] border border-slate-700 focus:border-sky-400 focus:outline-none text-xs sm:text-sm text-white placeholder-slate-400"
          />
          {isSearching && (
            <Loader2 className="w-4 h-4 text-sky-400 animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
          )}

          {/* Suggestions Dropdown */}
          {showDropdown && suggestions.length > 0 && (
            <ul className="absolute left-0 right-0 top-full mt-1.5 rounded-xl bg-[#0b1a36] border border-sky-700/70 shadow-2xl overflow-hidden max-h-52 overflow-y-auto z-30 divide-y divide-slate-800">
              {suggestions.map((suggestion, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => void handleSelectSuggestion(suggestion)}
                    className="w-full text-left px-3.5 py-2.5 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-white flex items-start gap-2 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                    <span>{suggestion.placePrediction?.text.text}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={isLocating}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-xs font-bold text-sky-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          title="Usar mi ubicación actual"
        >
          {isLocating ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Crosshair className="w-3.5 h-3.5" />
          )}
          <span>Mi ubicación</span>
        </button>
      </div>

      {/* Interactive Google Map */}
      <div className="w-full h-56 sm:h-60 rounded-2xl overflow-hidden border border-sky-700/60 shadow-inner bg-slate-900 relative">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={DEFAULT_ECUADOR_CENTER}
          defaultZoom={12}
          gestureHandling="greedy"
          streetViewControl={false}
          mapTypeControl={true}
          fullscreenControl={false}
          onClick={handleMapClick}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          <AdvancedMarker
            position={{ lat: value.lat, lng: value.lng }}
            draggable={true}
            onDragEnd={handleMarkerDragEnd}
            title="Ubicación del inmueble"
          >
            <Pin background="#0ea5e9" borderColor="#0369a1" glyphColor="#ffffff" />
          </AdvancedMarker>
        </GoogleMap>
      </div>

      {/* Selected Coordinates & Estimated Solar Irradiance */}
      <div className="p-3 rounded-xl bg-[#09152b]/90 border border-sky-800/50 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-start gap-2 min-w-0 flex-1">
          <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <div className="font-bold text-white truncate">{value.label}</div>
            <div className="text-[11px] text-slate-400 tabular-nums">
              {value.zoneName} · {value.lat.toFixed(4)}, {value.lng.toFixed(4)}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold shrink-0 tabular-nums">
          <Sun className="w-3.5 h-3.5 text-amber-400" />
          <span>{value.irradianceHsp.toFixed(1)} HSP (kWh/m²/día)</span>
        </div>
      </div>

      <p className="text-[11px] text-slate-400">
        Busca tu dirección o haz clic / arrastra el marcador en Google Maps sobre tu techo para calcular la irradiancia solar de la zona.
      </p>
    </div>
  );
};

export const GoogleMapsLocationPicker: React.FC<GoogleMapsLocationPickerProps> = ({
  value,
  onChange,
}) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200 space-y-2">
        <div className="font-bold">Google Maps pendiente de clave de API.</div>
        <p className="text-slate-300">
          Configura tu clave de Google Maps Platform para habilitar el mapa interactivo.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['places', 'marker']} language="es" region="EC">
      <MapPickerInner value={value} onChange={onChange} />
    </APIProvider>
  );
};
