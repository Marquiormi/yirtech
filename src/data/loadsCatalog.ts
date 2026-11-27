export type LoadProfile = 'residencial' | 'pyme';

export interface CatalogLoadItem {
  id: string;
  profile: LoadProfile;
  category: string;
  name: string;
  unitWatts: number;
  voltage: '110 V' | '220 V';
  threePhase: boolean;
  defaultNightHours: number;
  defaultQty: number;
}

export interface SelectedLoadItem {
  id: string;
  name: string;
  quantity: number;
  unitWatts: number;
  voltage: '110 V' | '220 V';
  threePhase: boolean;
  nightHours: number;
  isCustom?: boolean;
}

export const RESIDENTIAL_LOADS: CatalogLoadItem[] = [
  // Iluminación
  { id: 'res-focos-int', profile: 'residencial', category: 'Iluminación', name: 'Focos LED interiores', unitWatts: 10, voltage: '110 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 10 },
  { id: 'res-focos-ext', profile: 'residencial', category: 'Iluminación', name: 'Focos LED exteriores', unitWatts: 15, voltage: '110 V', threePhase: false, defaultNightHours: 8.0, defaultQty: 4 },

  // Cocina y Electrodomésticos
  { id: 'res-refri', profile: 'residencial', category: 'Cocina', name: 'Refrigeradora', unitWatts: 250, voltage: '110 V', threePhase: false, defaultNightHours: 5.0, defaultQty: 1 },
  { id: 'res-cong', profile: 'residencial', category: 'Cocina', name: 'Congelador', unitWatts: 200, voltage: '110 V', threePhase: false, defaultNightHours: 5.0, defaultQty: 1 },
  { id: 'res-micro', profile: 'residencial', category: 'Cocina', name: 'Microondas', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 0.2, defaultQty: 1 },
  { id: 'res-cocina-ind', profile: 'residencial', category: 'Cocina', name: 'Cocina de inducción', unitWatts: 3500, voltage: '220 V', threePhase: false, defaultNightHours: 0.5, defaultQty: 1 },
  { id: 'res-horno', profile: 'residencial', category: 'Cocina', name: 'Horno eléctrico', unitWatts: 3000, voltage: '220 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-cafetera', profile: 'residencial', category: 'Cocina', name: 'Cafetera', unitWatts: 900, voltage: '110 V', threePhase: false, defaultNightHours: 0.1, defaultQty: 1 },
  { id: 'res-licuadora', profile: 'residencial', category: 'Cocina', name: 'Licuadora', unitWatts: 600, voltage: '110 V', threePhase: false, defaultNightHours: 0.1, defaultQty: 1 },
  { id: 'res-freidora', profile: 'residencial', category: 'Cocina', name: 'Freidora de aire', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 0.3, defaultQty: 1 },
  { id: 'res-tostadora', profile: 'residencial', category: 'Cocina', name: 'Tostadora', unitWatts: 800, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-lavavajillas', profile: 'residencial', category: 'Cocina', name: 'Lavavajillas', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-ext-olores', profile: 'residencial', category: 'Cocina', name: 'Extractor de olores', unitWatts: 150, voltage: '110 V', threePhase: false, defaultNightHours: 0.5, defaultQty: 1 },
  { id: 'res-tetera', profile: 'residencial', category: 'Cocina', name: 'Tetera eléctrica', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 0.2, defaultQty: 1 },

  // Lavandería y Limpieza
  { id: 'res-lavadora', profile: 'residencial', category: 'Lavandería', name: 'Lavadora', unitWatts: 700, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-secadora', profile: 'residencial', category: 'Lavandería', name: 'Secadora de ropa', unitWatts: 4500, voltage: '220 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-plancha', profile: 'residencial', category: 'Lavandería', name: 'Plancha', unitWatts: 1200, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-aspiradora', profile: 'residencial', category: 'Lavandería', name: 'Aspiradora', unitWatts: 1200, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-robot-asp', profile: 'residencial', category: 'Lavandería', name: 'Robot aspirador', unitWatts: 60, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },

  // Tecnología y Conectividad
  { id: 'res-smart-tv', profile: 'residencial', category: 'Tecnología', name: 'Smart TV', unitWatts: 120, voltage: '110 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 2 },
  { id: 'res-router', profile: 'residencial', category: 'Tecnología', name: 'Router y ONT', unitWatts: 25, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'res-laptop', profile: 'residencial', category: 'Tecnología', name: 'Computadora portátil', unitWatts: 65, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 2 },
  { id: 'res-pc-desk', profile: 'residencial', category: 'Tecnología', name: 'Computadora de escritorio', unitWatts: 300, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 1 },
  { id: 'res-monitor', profile: 'residencial', category: 'Tecnología', name: 'Monitor', unitWatts: 30, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 1 },
  { id: 'res-impresora', profile: 'residencial', category: 'Tecnología', name: 'Impresora', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-cargadores', profile: 'residencial', category: 'Tecnología', name: 'Cargadores de celulares', unitWatts: 20, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 4 },
  { id: 'res-consola', profile: 'residencial', category: 'Tecnología', name: 'Consola de videojuegos', unitWatts: 200, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 1 },
  { id: 'res-audio', profile: 'residencial', category: 'Tecnología', name: 'Equipo de sonido', unitWatts: 150, voltage: '110 V', threePhase: false, defaultNightHours: 1.0, defaultQty: 1 },

  // Seguridad y Accesos
  { id: 'res-camaras', profile: 'residencial', category: 'Seguridad', name: 'Cámaras de seguridad (fuente AC)', unitWatts: 10, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 4 },
  { id: 'res-dvr', profile: 'residencial', category: 'Seguridad', name: 'Grabador DVR/NVR', unitWatts: 30, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'res-alarma', profile: 'residencial', category: 'Seguridad', name: 'Alarma residencial', unitWatts: 20, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'res-cerca', profile: 'residencial', category: 'Seguridad', name: 'Cerca eléctrica', unitWatts: 15, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'res-garaje', profile: 'residencial', category: 'Seguridad', name: 'Motor de puerta de garaje', unitWatts: 500, voltage: '110 V', threePhase: false, defaultNightHours: 0.1, defaultQty: 1 },
  { id: 'res-videoportero', profile: 'residencial', category: 'Seguridad', name: 'Videoportero (fuente AC)', unitWatts: 15, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },

  // Climatización y Agua
  { id: 'res-calentador-term', profile: 'residencial', category: 'Climatización y Agua', name: 'Calentador de agua (Termostato)', unitWatts: 2000, voltage: '220 V', threePhase: false, defaultNightHours: 0.7, defaultQty: 1 },
  { id: 'res-ac-9k', profile: 'residencial', category: 'Climatización y Agua', name: 'Aire acondicionado convencional 9.000 BTU', unitWatts: 900, voltage: '110 V', threePhase: false, defaultNightHours: 8.0, defaultQty: 1 },
  { id: 'res-ac-12k', profile: 'residencial', category: 'Climatización y Agua', name: 'Aire acondicionado convencional 12.000 BTU', unitWatts: 1300, voltage: '220 V', threePhase: false, defaultNightHours: 8.0, defaultQty: 1 },
  { id: 'res-ac-18k', profile: 'residencial', category: 'Climatización y Agua', name: 'Aire acondicionado convencional 18.000 BTU', unitWatts: 1900, voltage: '220 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 1 },
  { id: 'res-ac-24k', profile: 'residencial', category: 'Climatización y Agua', name: 'Aire acondicionado convencional 24.000 BTU', unitWatts: 2600, voltage: '220 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 1 },
  { id: 'res-ac-36k', profile: 'residencial', category: 'Climatización y Agua', name: 'Aire acondicionado convencional 36.000 BTU', unitWatts: 3800, voltage: '220 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 1 },
  { id: 'res-ac-60k', profile: 'residencial', category: 'Climatización y Agua', name: 'Aire acondicionado central 60.000 BTU', unitWatts: 6000, voltage: '220 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 1 },
  { id: 'res-vent-techo', profile: 'residencial', category: 'Climatización y Agua', name: 'Ventilador de techo', unitWatts: 70, voltage: '110 V', threePhase: false, defaultNightHours: 8.0, defaultQty: 2 },
  { id: 'res-vent-ped', profile: 'residencial', category: 'Climatización y Agua', name: 'Ventilador de pedestal', unitWatts: 60, voltage: '110 V', threePhase: false, defaultNightHours: 8.0, defaultQty: 2 },
  { id: 'res-vent-torre', profile: 'residencial', category: 'Climatización y Agua', name: 'Ventilador de torre', unitWatts: 60, voltage: '110 V', threePhase: false, defaultNightHours: 8.0, defaultQty: 1 },
  { id: 'res-deshum', profile: 'residencial', category: 'Climatización y Agua', name: 'Deshumidificador', unitWatts: 350, voltage: '110 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 1 },
  { id: 'res-ext-aire', profile: 'residencial', category: 'Climatización y Agua', name: 'Extractor de aire', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 2 },
  { id: 'res-calefactor', profile: 'residencial', category: 'Climatización y Agua', name: 'Calefactor eléctrico', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 1 },
  { id: 'res-bomba-1hp', profile: 'residencial', category: 'Climatización y Agua', name: 'Bomba de agua 1 HP', unitWatts: 1100, voltage: '220 V', threePhase: false, defaultNightHours: 0.5, defaultQty: 1 },
  { id: 'res-calefon-gas', profile: 'residencial', category: 'Climatización y Agua', name: 'Calefón a gas (alimentación eléctrica)', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 0.5, defaultQty: 1 },
  { id: 'res-calent-elec', profile: 'residencial', category: 'Climatización y Agua', name: 'Calentador eléctrico de agua', unitWatts: 3000, voltage: '220 V', threePhase: false, defaultNightHours: 0.5, defaultQty: 1 },
  { id: 'res-ducha-elec', profile: 'residencial', category: 'Climatización y Agua', name: 'Ducha eléctrica', unitWatts: 5500, voltage: '220 V', threePhase: false, defaultNightHours: 0.5, defaultQty: 1 },

  // Cuidado Personal y Especiales
  { id: 'res-secador-pelo', profile: 'residencial', category: 'Otros', name: 'Secador de cabello', unitWatts: 1800, voltage: '110 V', threePhase: false, defaultNightHours: 0.2, defaultQty: 1 },
  { id: 'res-plancha-pelo', profile: 'residencial', category: 'Otros', name: 'Plancha de cabello', unitWatts: 100, voltage: '110 V', threePhase: false, defaultNightHours: 0.2, defaultQty: 1 },
  { id: 'res-bomba-piscina', profile: 'residencial', category: 'Otros', name: 'Bomba de piscina', unitWatts: 1500, voltage: '220 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-bomba-jacuzzi', profile: 'residencial', category: 'Otros', name: 'Bomba de jacuzzi', unitWatts: 1500, voltage: '220 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-cargador-ev', profile: 'residencial', category: 'Otros', name: 'Cargador de vehículo eléctrico', unitWatts: 7200, voltage: '220 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'res-ascensor', profile: 'residencial', category: 'Otros', name: 'Ascensor residencial (opcional)', unitWatts: 3000, voltage: '220 V', threePhase: true, defaultNightHours: 0.1, defaultQty: 1 },
];

export const PYME_LOADS: CatalogLoadItem[] = [
  // Iluminación
  { id: 'pyme-paneles-led', profile: 'pyme', category: 'Iluminación', name: 'Paneles LED', unitWatts: 36, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 10 },
  { id: 'pyme-focos-led', profile: 'pyme', category: 'Iluminación', name: 'Focos LED', unitWatts: 10, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 10 },
  { id: 'pyme-reflectores', profile: 'pyme', category: 'Iluminación', name: 'Reflectores exteriores', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 4 },
  { id: 'pyme-letrero', profile: 'pyme', category: 'Iluminación', name: 'Letrero luminoso', unitWatts: 100, voltage: '110 V', threePhase: false, defaultNightHours: 6.0, defaultQty: 1 },
  { id: 'pyme-luces-emerg', profile: 'pyme', category: 'Iluminación', name: 'Luces de emergencia', unitWatts: 5, voltage: '110 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 6 },

  // Cómputo y Oficina
  { id: 'pyme-pc-desk', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Computadoras escritorio', unitWatts: 200, voltage: '110 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 5 },
  { id: 'pyme-laptops', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Computadoras portátiles', unitWatts: 65, voltage: '110 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 5 },
  { id: 'pyme-monitores', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Monitores LED', unitWatts: 30, voltage: '110 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 5 },
  { id: 'pyme-imp-tinta', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Impresoras tinta', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 0.5, defaultQty: 2 },
  { id: 'pyme-imp-laser', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Impresora láser', unitWatts: 800, voltage: '110 V', threePhase: false, defaultNightHours: 0.2, defaultQty: 1 },
  { id: 'pyme-fotocopiadora', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Fotocopiadora', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 0.2, defaultQty: 1 },
  { id: 'pyme-escaner', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Escáner', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'pyme-trituradora', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Trituradora papel', unitWatts: 300, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'pyme-cargadores', profile: 'pyme', category: 'Oficina y Cómputo', name: 'Cargadores celulares', unitWatts: 20, voltage: '110 V', threePhase: false, defaultNightHours: 1.0, defaultQty: 5 },

  // Redes y Servidores IT
  { id: 'pyme-router', profile: 'pyme', category: 'Redes y Servidores IT', name: 'Router y ONT', unitWatts: 25, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-switch-24', profile: 'pyme', category: 'Redes y Servidores IT', name: 'Switch 24 puertos', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-switch-poe', profile: 'pyme', category: 'Redes y Servidores IT', name: 'Switch PoE (consumo propio)', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-firewall', profile: 'pyme', category: 'Redes y Servidores IT', name: 'Firewall', unitWatts: 60, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-ap-wifi', profile: 'pyme', category: 'Redes y Servidores IT', name: 'Access Point Wi-Fi', unitWatts: 15, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 2 },
  { id: 'pyme-servidor', profile: 'pyme', category: 'Redes y Servidores IT', name: 'Servidor físico', unitWatts: 500, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-nas', profile: 'pyme', category: 'Redes y Servidores IT', name: 'NAS', unitWatts: 100, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-central-ip', profile: 'pyme', category: 'Redes y Servidores IT', name: 'Central IP', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-tel-ip', profile: 'pyme', category: 'Redes y Servidores IT', name: 'Teléfonos IP', unitWatts: 7, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 10 },
  { id: 'pyme-ups', profile: 'pyme', category: 'Redes y Servidores IT', name: 'UPS (pérdidas propias)', unitWatts: 50, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },

  // Seguridad y Accesos
  { id: 'pyme-camaras', profile: 'pyme', category: 'Seguridad', name: 'Cámaras', unitWatts: 10, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 8 },
  { id: 'pyme-nvr', profile: 'pyme', category: 'Seguridad', name: 'NVR/DVR', unitWatts: 40, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-alarma', profile: 'pyme', category: 'Seguridad', name: 'Alarma', unitWatts: 25, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-cerca', profile: 'pyme', category: 'Seguridad', name: 'Cerca eléctrica', unitWatts: 15, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-biometrico', profile: 'pyme', category: 'Seguridad', name: 'Control biométrico', unitWatts: 15, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 2 },
  { id: 'pyme-cerraduras', profile: 'pyme', category: 'Seguridad', name: 'Cerraduras electromagnéticas', unitWatts: 12, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 2 },
  { id: 'pyme-videoportero', profile: 'pyme', category: 'Seguridad', name: 'Videoportero', unitWatts: 15, voltage: '110 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-garaje', profile: 'pyme', category: 'Seguridad', name: 'Motor garaje', unitWatts: 750, voltage: '110 V', threePhase: false, defaultNightHours: 0.1, defaultQty: 1 },

  // Climatización
  { id: 'pyme-ac-12k', profile: 'pyme', category: 'Climatización', name: 'Aire inverter 12000 BTU', unitWatts: 1000, voltage: '220 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 1 },
  { id: 'pyme-ac-24k', profile: 'pyme', category: 'Climatización', name: 'Aire inverter 24000 BTU', unitWatts: 2000, voltage: '220 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 1 },
  { id: 'pyme-ac-36k', profile: 'pyme', category: 'Climatización', name: 'Aire inverter 36000 BTU', unitWatts: 3200, voltage: '220 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 1 },
  { id: 'pyme-ac-servidores', profile: 'pyme', category: 'Climatización', name: 'Aire cuarto servidores', unitWatts: 1000, voltage: '220 V', threePhase: false, defaultNightHours: 12.0, defaultQty: 1 },
  { id: 'pyme-ventiladores', profile: 'pyme', category: 'Climatización', name: 'Ventiladores', unitWatts: 60, voltage: '110 V', threePhase: false, defaultNightHours: 4.0, defaultQty: 4 },
  { id: 'pyme-extractores', profile: 'pyme', category: 'Climatización', name: 'Extractores', unitWatts: 60, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 2 },
  { id: 'pyme-calefactores', profile: 'pyme', category: 'Climatización', name: 'Calefactores', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 1.0, defaultQty: 1 },

  // Audiovisual y Cafetería
  { id: 'pyme-tv-65', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Smart TV 65 pulgadas', unitWatts: 180, voltage: '110 V', threePhase: false, defaultNightHours: 1.0, defaultQty: 1 },
  { id: 'pyme-proyector', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Proyector', unitWatts: 350, voltage: '110 V', threePhase: false, defaultNightHours: 1.0, defaultQty: 1 },
  { id: 'pyme-videoconf', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Videoconferencia', unitWatts: 100, voltage: '110 V', threePhase: false, defaultNightHours: 1.0, defaultQty: 1 },
  { id: 'pyme-audio', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Sistema audio', unitWatts: 150, voltage: '110 V', threePhase: false, defaultNightHours: 1.0, defaultQty: 1 },
  { id: 'pyme-refri', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Refrigeradora', unitWatts: 250, voltage: '110 V', threePhase: false, defaultNightHours: 5.0, defaultQty: 1 },
  { id: 'pyme-micro', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Microondas', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 0.2, defaultQty: 1 },
  { id: 'pyme-cafetera', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Cafetera', unitWatts: 1200, voltage: '110 V', threePhase: false, defaultNightHours: 0.3, defaultQty: 1 },
  { id: 'pyme-dispensador', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Dispensador agua', unitWatts: 600, voltage: '110 V', threePhase: false, defaultNightHours: 2.0, defaultQty: 1 },
  { id: 'pyme-tetera', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Tetera', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 0.1, defaultQty: 1 },
  { id: 'pyme-cocina-ind', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Cocina inducción', unitWatts: 2000, voltage: '220 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'pyme-secadores-manos', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Secadores manos', unitWatts: 1500, voltage: '110 V', threePhase: false, defaultNightHours: 0.1, defaultQty: 2 },
  { id: 'pyme-aspiradora', profile: 'pyme', category: 'Audiovisual y Cafetería', name: 'Aspiradora', unitWatts: 1200, voltage: '110 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },

  // Fuerza y Especiales
  { id: 'pyme-bomba-1hp', profile: 'pyme', category: 'Fuerza y Especiales', name: 'Bomba 1 HP', unitWatts: 1100, voltage: '220 V', threePhase: false, defaultNightHours: 0.5, defaultQty: 1 },
  { id: 'pyme-bomba-3hp', profile: 'pyme', category: 'Fuerza y Especiales', name: 'Bomba 3 HP (opcional)', unitWatts: 2800, voltage: '220 V', threePhase: true, defaultNightHours: 0.5, defaultQty: 1 },
  { id: 'pyme-ascensor', profile: 'pyme', category: 'Fuerza y Especiales', name: 'Ascensor (opcional)', unitWatts: 9000, voltage: '220 V', threePhase: true, defaultNightHours: 0.5, defaultQty: 1 },
  { id: 'pyme-compresor', profile: 'pyme', category: 'Fuerza y Especiales', name: 'Compresor (opcional)', unitWatts: 2200, voltage: '220 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
  { id: 'pyme-cargador-ev', profile: 'pyme', category: 'Fuerza y Especiales', name: 'Cargador vehículo (opcional)', unitWatts: 7200, voltage: '220 V', threePhase: false, defaultNightHours: 0.0, defaultQty: 1 },
];
