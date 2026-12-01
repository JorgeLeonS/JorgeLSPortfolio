'use client';

import { useEffect, useRef, useState } from 'react';
import type { Map as LeafletMap, Marker as LeafletMarker } from 'leaflet';
import { motion } from 'framer-motion';

const metrics = [
  { value: '13,648', label: 'dispositivos plásticos identificados en inventario' },
  { value: '320', label: 'barreras separadoras para iniciar el piloto México-Puebla' },
  { value: '25%', label: 'merma estimada al retirar reflejantes y adhesivos' },
  { value: '10:1', label: 'equivalencia propuesta entre barreras recuperadas y nuevas' },
];

const processSteps = [
  {
    title: 'Limpiar',
    description: 'Retirar tierra y contaminantes visibles para preparar el flujo de material.',
  },
  {
    title: 'Seleccionar',
    description: 'Separar por tipo de resina, condición y familia de fabricación.',
  },
  {
    title: 'Cortar',
    description: 'Remover reflejantes, adhesivos y zonas que comprometen la calidad.',
  },
  {
    title: 'Moler',
    description: 'Reducir volumen en sitio y llevar el plástico a partícula usable.',
  },
  {
    title: 'Reincorporar',
    description: 'Usar el material recuperado en procesos iguales o compatibles.',
  },
];

const barrierFamilies = [
  {
    title: 'Moldeo por soplado',
    description: 'Barreras más ligeras y redondeadas, fabricadas con polietileno de alta densidad.',
  },
  {
    title: 'Rotomoldeo',
    description: 'Barreras más pesadas o gruesas, generalmente rectas, con polietileno de media densidad.',
  },
];

const mapLocations = [
  {
    id: 'tijuana-conservacion',
    region: 'UR Tijuana',
    route: 'Tijuana-Ensenada',
    place: 'Campamento conservación',
    device: 'Barrera plástica / trafitambo / valla antideslumbrante',
    quantity: 181,
    lat: 32.323503,
    lng: -117.049364,
  },
  {
    id: 'rumorosa-tecate',
    region: 'UR Tijuana',
    route: 'La Rumorosa-Tecate',
    place: 'Campamento conservación',
    device: 'Barrera plástica / valla antideslumbrante',
    quantity: 722,
    lat: 35.521099,
    lng: -116.318549,
  },
  {
    id: 'estacion-don-navojoa',
    region: 'UR Hermosillo',
    route: 'Estación Don-Navojoa',
    place: 'P.C. 148',
    device: 'Trafitambo',
    quantity: 75,
    lat: 26.84934,
    lng: -109.37303,
  },
  {
    id: 'obregon-guaymas',
    region: 'UR Hermosillo',
    route: 'Ciudad Obregón-Libramiento Guaymas',
    place: 'P.C. 150',
    device: 'Barrera plástica',
    quantity: 401,
    lat: 27.603942,
    lng: -109.938249,
  },
  {
    id: 'estacion-don',
    region: 'UR Hermosillo',
    route: 'Estación Don',
    place: 'Repartidos en todo el tramo',
    device: 'Conos / poste tipo vela',
    quantity: 81,
    lat: 26.84934,
    lng: -109.37303,
  },
  {
    id: 'tampico',
    region: 'UR Reynosa',
    route: 'Libramiento Poniente Tampico',
    place: 'P.C. 112',
    device: 'Barrera New Jersey / trafitambos / conos',
    quantity: 121,
    lat: 22.2218894,
    lng: -98.0942473,
  },
  {
    id: 'puente-panuco',
    region: 'UR Reynosa',
    route: 'Puente Pánuco',
    place: 'P.C. 14',
    device: 'Conos',
    quantity: 9,
    lat: 22.1488326,
    lng: -98.18308,
  },
  {
    id: 'matamoros',
    region: 'UR Reynosa',
    route: 'Puente Internacional Matamoros',
    place: 'P.C. 20',
    device: 'Barrera New Jersey / conos',
    quantity: 14,
    lat: 25.9017702,
    lng: -97.5256468,
  },
  {
    id: 'camargo',
    region: 'UR Reynosa',
    route: 'Puente Internacional Camargo',
    place: 'P.C. 30',
    device: 'Trafitambos / conos',
    quantity: 5,
    lat: 26.3624304,
    lng: -98.8442368,
  },
  {
    id: 'miguel-aleman',
    region: 'UR Reynosa',
    route: 'Puente Internacional Miguel Alemán',
    place: 'P.C. 31',
    device: 'Trafisits',
    quantity: 2,
    lat: 26.4120619,
    lng: -98.9596086,
  },
  {
    id: 'tuxpan-tampico',
    region: 'UR Reynosa',
    route: 'Tuxpan-Tampico',
    place: 'Campamento Puente Tampico',
    device: 'Trafitambos / conos',
    quantity: 13,
    lat: 22.232364,
    lng: -97.843522,
  },
  {
    id: 'gomez-corralitos',
    region: 'UR Saltillo',
    route: 'Gómez Palacio-Corralitos',
    place: 'Campamento conservación',
    device: 'Barrera plástica',
    quantity: 113,
    lat: 25.924554,
    lng: -103.62252,
  },
  {
    id: 'carbonera-ojo-caliente',
    region: 'UR Saltillo',
    route: 'Carbonera-Ojo Caliente',
    place: 'Superintendencia Carbonera',
    device: 'Barrera plástica / trafitambos',
    quantity: 14,
    lat: 25.436975,
    lng: -100.806231,
  },
  {
    id: 'puerto-carbonera',
    region: 'UR Saltillo',
    route: 'Puerto México-Carbonera',
    place: 'Bodega Chorros',
    device: 'Barrera plástica',
    quantity: 350,
    lat: 25.373547,
    lng: -100.800808,
  },
  {
    id: 'durango-baluarte',
    region: 'UR Mazatlán',
    route: 'Durango-Mazatlán',
    place: 'Campamento Baluarte',
    device: 'Barrera tipo New Jersey / trafitambos',
    quantity: 150,
    lat: 23.540062,
    lng: -105.7554293,
  },
  {
    id: 'durango-mesillas',
    region: 'UR Mazatlán',
    route: 'Durango-Mazatlán',
    place: 'Campamento Mesillas',
    device: 'Barrera tipo New Jersey',
    quantity: 500,
    lat: 23.2642647,
    lng: -106.0447082,
  },
  {
    id: 'acatzingo-mendoza',
    region: 'UR Puebla',
    route: 'Acatzingo-Cd. Mendoza',
    place: 'Almacén',
    device: 'Trafitambos / conos',
    quantity: 500,
    lat: 18.8709,
    lng: -97.38833,
  },
  {
    id: 'mexico-puebla-antideslumbrante',
    region: 'UR Puebla',
    route: 'México-Puebla',
    place: 'Almacén San Marcos',
    device: 'Valla antideslumbrante',
    quantity: 3000,
    lat: 19.297223,
    lng: -98.866492,
    pilot: true,
  },
  {
    id: 'mexico-puebla-banco-32550',
    region: 'UR Puebla',
    route: 'México-Puebla',
    place: 'Banco de materiales',
    device: 'Barrera separadora',
    quantity: 320,
    lat: 19.294609,
    lng: -98.87604,
    pilot: true,
  },
  {
    id: 'mexico-puebla-banco-41700',
    region: 'UR Puebla',
    route: 'México-Puebla',
    place: 'Banco de materiales',
    device: 'Barrera separadora',
    quantity: 150,
    lat: 19.316902,
    lng: -98.797042,
    pilot: true,
  },
  {
    id: 'mexico-puebla-bahia-46150',
    region: 'UR Puebla',
    route: 'México-Puebla',
    place: 'Banco de materiales bahía',
    device: 'Barrera separadora',
    quantity: 25,
    lat: 19.297862,
    lng: -98.7727,
    pilot: true,
  },
  {
    id: 'mexico-puebla-bahia-alt',
    region: 'UR Puebla',
    route: 'México-Puebla',
    place: 'Banco de materiales bahía',
    device: 'Barrera separadora',
    quantity: 25,
    lat: 19.301607,
    lng: -98.764545,
    pilot: true,
  },
  {
    id: 'mexico-puebla-san-martin',
    region: 'UR Puebla',
    route: 'México-Puebla',
    place: 'Campamento San Martín',
    device: 'Barrera New Jersey',
    quantity: 50,
    lat: 19.27273,
    lng: -98.43163,
    pilot: true,
  },
  {
    id: 'mexico-puebla-bahia-110600',
    region: 'UR Puebla',
    route: 'México-Puebla',
    place: 'Banco de materiales bahía',
    device: 'Barrera separadora',
    quantity: 80,
    lat: 19.15508,
    lng: -98.29128,
    pilot: true,
  },
  {
    id: 'cordoba-veracruz-plasticos',
    region: 'UR Veracruz',
    route: 'Córdoba-Veracruz',
    place: 'Sobre el D.V.',
    device: 'Barreras plásticas',
    quantity: 1700,
    lat: 19.084318,
    lng: -96.19684,
  },
  {
    id: 'cordoba-veracruz-plasticos-alt',
    region: 'UR Veracruz',
    route: 'Córdoba-Veracruz',
    place: 'Sobre el D.V.',
    device: 'Barreras plásticas',
    quantity: 160,
    lat: 18.839619,
    lng: -96.748053,
  },
  {
    id: 'mendoza-cordoba',
    region: 'UR Veracruz',
    route: 'Cd. Mendoza-Córdoba',
    place: 'Campamento conservación',
    device: 'Barreras plásticas',
    quantity: 1447,
    lat: 18.831814,
    lng: -97.129507,
  },
  {
    id: 'gutierrez-tihuatlan',
    region: 'UR Veracruz',
    route: 'Gutiérrez Zamora-Tihuatlán',
    place: 'Campamento conservación',
    device: 'Barreras plásticas / trafitambos / conos',
    quantity: 444,
    lat: 20.461111,
    lng: -97.246667,
  },
  {
    id: 'tinaja-isla-almacen',
    region: 'UR Coatzacoalcos',
    route: 'La Tinaja-Isla',
    place: 'Almacén',
    device: 'Barreras de plástico / conos',
    quantity: 2015,
    lat: 18.334959,
    lng: -95.822871,
  },
  {
    id: 'tinaja-isla-dv',
    region: 'UR Coatzacoalcos',
    route: 'La Tinaja-Isla',
    place: 'Sobre el D.V.',
    device: 'Barreras de plástico',
    quantity: 70,
    lat: 18.508783,
    lng: -96.061024,
  },
  {
    id: 'isla-acayucan',
    region: 'UR Coatzacoalcos',
    route: 'Isla-Acayucan',
    place: 'Almacén',
    device: 'Barreras de plástico / trafitambos / conos / valla',
    quantity: 73,
    lat: 17.910217,
    lng: -94.937894,
  },
  {
    id: 'acayucan-cosoleacaque',
    region: 'UR Coatzacoalcos',
    route: 'Acayucan-Cosoleacaque',
    place: 'Almacén',
    device: 'Barreras antideslumbrantes',
    quantity: 115,
    lat: 17.910351,
    lng: -94.936953,
  },
  {
    id: 'chamapa-lecheria',
    region: 'UR Estado de México',
    route: 'Chamapa-Lechería',
    place: 'Campamento conservación Madin',
    device: 'Trafitambos / barreras plásticas / conos',
    quantity: 332,
    lat: 19.546959,
    lng: -99.277631,
  },
  {
    id: 'agua-dulce-cardenas',
    region: 'UR Villahermosa',
    route: 'Agua Dulce-Cárdenas',
    place: 'Campamento Sánchez Magallanes',
    device: 'Barreras plásticas',
    quantity: 348,
    lat: 18.031449,
    lng: -93.814101,
  },
  {
    id: 'salina-cruz-ventosa',
    region: 'UR Oaxaca',
    route: 'Salina Cruz-La Ventosa',
    place: 'Campamento Tehuantepec',
    device: 'Barreras plásticas',
    quantity: 134,
    lat: 16.556197,
    lng: -95.139736,
  },
  {
    id: 'cuacnopalan-oaxaca',
    region: 'UR Oaxaca',
    route: 'Cuacnopalan-Oaxaca',
    place: 'Campamento Nochixtlán',
    device: 'Barreras plásticas',
    quantity: 477,
    lat: 17.4445169,
    lng: -97.22694371,
  },
  {
    id: 'barranca-ventanilla',
    region: 'UR Oaxaca',
    route: 'Barranca Larga-Ventanilla',
    place: 'Campamento Barranca Larga',
    device: 'Barreras plásticas',
    quantity: 32,
    lat: 16.4703819,
    lng: -96.74450797,
  },
];

const latitudes = mapLocations.map((location) => location.lat);
const longitudes = mapLocations.map((location) => location.lng);
const mapCenter: [number, number] = [
  latitudes.reduce((total, latitude) => total + latitude, 0) / latitudes.length,
  longitudes.reduce((total, longitude) => total + longitude, 0) / longitudes.length,
];

const getMarkerClassName = (isActive: boolean, isPilot?: boolean) => {
  if (isActive) {
    return 'economia-map-marker economia-map-marker-active';
  }

  if (isPilot) {
    return 'economia-map-marker economia-map-marker-pilot';
  }

  return 'economia-map-marker';
};

const getMarkerSize = (quantity: number) => Math.min(30, Math.max(12, Math.sqrt(quantity) / 2 + 8));

const navItems = [
  { label: 'Inventario', href: '#inventario' },
  { label: 'Problema', href: '#problema' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Piloto', href: '#piloto' },
  { label: 'Marco circular', href: '#marco-circular' },
  { label: 'Anexos técnicos', href: '#anexos-tecnicos' },
];

const heroMetrics = metrics.slice(0, 3);

const problemCards = [
  {
    title: 'Residuo vial sin destino',
    description:
      'Barreras y dispositivos abandonados ocupan espacio, pierden valor y generan costos si se trasladan completos.',
  },
  {
    title: 'Contaminantes críticos',
    description:
      'Reflejantes, adhesivos, tierra, metales y otros componentes deben separarse antes de moler el plástico.',
  },
  {
    title: 'Material recuperable',
    description:
      'La recuperación viable empieza con clasificación por resina, condición y familia de fabricación.',
  },
  {
    title: 'Riesgo operativo',
    description:
      'Sol, lluvia y exposición degradan propiedades; para nuevos productos pueden requerirse aditivos UV.',
  },
];

const regionalSummary = Object.entries(
  mapLocations.reduce<Record<string, number>>((summary, location) => {
    summary[location.region] = (summary[location.region] ?? 0) + location.quantity;
    return summary;
  }, {}),
)
  .map(([region, quantity]) => ({ region, quantity }))
  .sort((a, b) => b.quantity - a.quantity);

const topConcentrations = [...mapLocations].sort((a, b) => b.quantity - a.quantity).slice(0, 5);
const pilotLocations = mapLocations.filter((location) => location.pilot);

const barrierSpecs = [
  {
    model: 'Barrera S-81',
    code: 'B-S81',
    details: ['153 cm largo funcional', '165.6 cm largo total', '38 cm ancho', '81 cm alto'],
  },
  {
    model: 'Barrera Baby S',
    code: 'BBS-100',
    details: ['100 cm largo útil', '50 cm ancho', '75 cm alto', 'sistema macho-hembra'],
  },
  {
    model: 'Barrera Baby Rotomoldeo',
    code: 'BB-100',
    details: ['113 cm largo total', '100 cm largo útil', '85 cm alto total', '6.60 kg vacía'],
  },
  {
    model: 'Barrera Diamante S',
    code: 'BDS-174',
    details: ['157 cm largo útil', '173 cm largo total', '48 cm ancho', '250 kg agua / 350 kg arena'],
  },
];

const pilotModel = [
  { label: 'Tramo', value: 'México-Puebla' },
  { label: 'Lugar', value: 'Banco de Materiales' },
  { label: 'Dispositivo', value: 'Barrera separadora' },
  { label: 'Inventario base', value: '320 piezas' },
];

const compliancePillars = [
  {
    title: 'Plan de economía circular',
    description: 'Preparar el modelo para demostrar recuperación, valorización y reincorporación de materiales.',
  },
  {
    title: 'Plan de manejo',
    description: 'Documentar retiro, separación, reducción de volumen y trazabilidad del flujo recuperado.',
  },
  {
    title: 'Responsabilidad compartida',
    description: 'Alinear a generadores, procesadores y compradores bajo un flujo verificable.',
  },
  {
    title: 'Análisis de ciclo de vida',
    description: 'Medir impactos desde retiro y proceso en sitio hasta reincorporación en nuevos productos.',
  },
  {
    title: 'Ecodiseño',
    description: 'Considerar resinas, aditivos y durabilidad para que el material tenga una segunda vida útil.',
  },
  {
    title: 'Indicadores',
    description: 'PCR, huella de carbono, huella hídrica y aprovechamiento energético como métricas de madurez.',
  },
];

const nextSteps = [
  'Validar lote piloto',
  'Separar y cortar contaminantes',
  'Moler en sitio',
  'Medir merma y calidad',
  'Reincorporar material',
  'Escalar a otros puntos del inventario',
];

export default function EconomiaCircularPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeLocationId, setActiveLocationId] = useState('mexico-puebla-banco-32550');
  const activeLocation = mapLocations.find((location) => location.id === activeLocationId) ?? mapLocations[0];
  const mapElementRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Record<string, LeafletMarker>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((currentStep) => (currentStep + 1) % processSteps.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initializeMap = async () => {
      if (!mapElementRef.current || mapRef.current) {
        return;
      }

      const leaflet = await import('leaflet');

      if (!isMounted || !mapElementRef.current) {
        return;
      }

      const map = leaflet.map(mapElementRef.current, {
        center: mapCenter,
        zoom: 5,
        minZoom: 4,
        maxZoom: 11,
        scrollWheelZoom: false,
        zoomControl: false,
      });

      leaflet.control.zoom({ position: 'bottomleft' }).addTo(map);

      leaflet
        .tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
          maxZoom: 20,
        })
        .addTo(map);

      const bounds = leaflet.latLngBounds(mapLocations.map((location) => [location.lat, location.lng]));
      map.fitBounds(bounds, { padding: [36, 36] });

      mapLocations.forEach((location) => {
        const isActive = location.id === activeLocationId;
        const markerSize = getMarkerSize(location.quantity);
        const icon = leaflet.divIcon({
          className: getMarkerClassName(isActive, location.pilot),
          html: `<span style="width:${markerSize}px;height:${markerSize}px"></span>`,
          iconSize: [markerSize, markerSize],
          iconAnchor: [markerSize / 2, markerSize / 2],
        });

        const marker = leaflet
          .marker([location.lat, location.lng], { icon, keyboard: true, title: location.route })
          .addTo(map)
          .on('click', () => setActiveLocationId(location.id));

        markersRef.current[location.id] = marker;
      });

      mapRef.current = map;
    };

    initializeMap();

    return () => {
      isMounted = false;
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) {
      return;
    }

    mapRef.current.flyTo([activeLocation.lat, activeLocation.lng], 7, {
      animate: true,
      duration: 0.75,
    });
  }, [activeLocation.lat, activeLocation.lng]);

  useEffect(() => {
    const updateMarkerIcons = async () => {
      if (!mapRef.current) {
        return;
      }

      const leaflet = await import('leaflet');

      mapLocations.forEach((location) => {
        const marker = markersRef.current[location.id];

        if (!marker) {
          return;
        }

        const isActive = location.id === activeLocationId;
        const markerSize = getMarkerSize(location.quantity);

        marker.setIcon(
          leaflet.divIcon({
            className: getMarkerClassName(isActive, location.pilot),
            html: `<span style="width:${markerSize}px;height:${markerSize}px"></span>`,
            iconSize: [markerSize, markerSize],
            iconAnchor: [markerSize / 2, markerSize / 2],
          }),
        );
      });
    };

    updateMarkerIcons();
  }, [activeLocationId]);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-neutral-950">
      <section className="relative px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.045)_1px,transparent_1px)] bg-[length:44px_44px]" />
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-neutral-200/80 to-transparent"
          animate={{ y: ['-40%', '260%'], opacity: [0, 0.7, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="inline-flex rounded-full border border-neutral-300 bg-white/85 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-neutral-600 shadow-sm">
                CAPUFE | Abril 2026
              </p>
              <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl">
                Circularidad para infraestructura carretera
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
                Recuperación de barreras plásticas usadas para convertir residuo vial en materia prima
                trazable, procesable y lista para reincorporarse a nuevos productos.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {heroMetrics.map((metric) => (
                  <div key={metric.value} className="rounded-2xl border border-neutral-200 bg-white/90 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.07)]">
                    <strong className="block text-3xl text-neutral-950">{metric.value}</strong>
                    <span className="mt-2 block text-xs leading-5 text-neutral-500">{metric.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="rounded-[2rem] border border-neutral-200 bg-white/90 p-5 shadow-[0_28px_90px_rgba(15,23,42,0.12)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">Modelo base</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {['CAPUFE entrega barreras usadas', 'Se separa, corta y procesa', 'Se compensa con barreras nuevas'].map((item, index) => (
                  <div key={item} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                    <span className="text-2xl font-semibold text-neutral-950">{index + 1}</span>
                    <p className="mt-3 text-sm leading-6 text-neutral-600">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-3xl bg-neutral-950 p-6 text-white">
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-400">Equivalencia comercial</p>
                <p className="mt-3 text-5xl font-semibold">10:1</p>
                <p className="mt-3 text-sm leading-6 text-neutral-300">Por cada 10 barreras recuperadas se compensa con 1 barrera nueva.</p>
              </div>
            </motion.div>
          </div>

          <nav className="mt-10 flex flex-wrap gap-2 rounded-full border border-neutral-200 bg-white/80 p-2 shadow-sm backdrop-blur">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600 transition hover:bg-neutral-950 hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section id="inventario" className="px-4 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">Inventario nacional</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
                La geografía define la estrategia de recuperación.
              </h2>
            </div>
            <p className="text-sm leading-7 text-neutral-600 sm:text-base">
              El inventario identifica ubicaciones, dispositivos y volúmenes. Visualizar esos puntos
              permite priorizar pilotos, reducir traslado de piezas completas y planear molienda o
              reducción de volumen cerca del origen.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {[
              ['13,648', 'piezas plásticas inventariadas'],
              [mapLocations.length.toString(), 'puntos georreferenciados'],
              [pilotLocations.length.toString(), 'puntos México-Puebla destacados'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-5">
                <strong className="block text-4xl text-neutral-950">{value}</strong>
                <span className="mt-2 block text-xs uppercase tracking-[0.2em] text-neutral-500">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_360px]">
            <div className="relative min-h-[72vh] overflow-hidden rounded-[2rem] border border-neutral-200 bg-neutral-50 shadow-[0_30px_100px_rgba(15,23,42,0.12)]">
              <div ref={mapElementRef} className="absolute inset-0 z-0" aria-label="Mapa geográfico de México con ubicaciones de dispositivos plásticos" />
              <div className="pointer-events-none absolute inset-0 z-[400] bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[length:40px_40px]" />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-[450] h-20 bg-gradient-to-b from-white/70 via-white/25 to-transparent"
                animate={{ y: ['-100%', '520%'], opacity: [0, 0.8, 0] }}
                transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
              />
              <div className="absolute left-4 top-4 z-[500] rounded-full border border-neutral-200 bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 shadow-sm backdrop-blur">
                {mapLocations.length} puntos
              </div>
              <button
                type="button"
                onClick={() => setActiveLocationId('mexico-puebla-banco-32550')}
                className="absolute bottom-4 right-4 z-[500] rounded-full border border-neutral-300 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700 shadow-sm backdrop-blur transition hover:border-neutral-950 hover:text-neutral-950"
              >
                Reiniciar vista
              </button>
            </div>

            <div className="grid gap-4">
              <motion.aside
                key={activeLocation.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                className="rounded-[1.75rem] border border-neutral-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
                  {activeLocation.pilot ? 'Piloto destacado' : activeLocation.region}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-neutral-950">{activeLocation.route}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">{activeLocation.place}</p>
                <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                  <strong className="block text-4xl text-neutral-950">{activeLocation.quantity.toLocaleString('es-MX')}</strong>
                  <span className="mt-2 block text-xs uppercase tracking-[0.2em] text-neutral-500">piezas</span>
                </div>
                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-neutral-950">Dispositivo</dt>
                    <dd className="mt-1 text-neutral-600">{activeLocation.device}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-neutral-950">Coordenadas</dt>
                    <dd className="mt-1 text-neutral-600">{activeLocation.lat.toFixed(5)}, {activeLocation.lng.toFixed(5)}</dd>
                  </div>
                </dl>
              </motion.aside>

              <div className="rounded-[1.75rem] border border-neutral-200 bg-neutral-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">Top concentraciones</p>
                <div className="mt-4 space-y-3">
                  {topConcentrations.map((location) => (
                    <button
                      key={location.id}
                      type="button"
                      onClick={() => setActiveLocationId(location.id)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-3 text-left transition hover:border-neutral-950"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-neutral-950">{location.route}</span>
                        <span className="block text-xs text-neutral-500">{location.region}</span>
                      </span>
                      <strong className="text-sm text-neutral-950">{location.quantity.toLocaleString('es-MX')}</strong>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="problema" className="bg-neutral-50 px-4 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">Problema y oportunidad</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <h2 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
              No todo plástico vial se recicla igual.
            </h2>
            <p className="text-sm leading-7 text-neutral-600 sm:text-base">
              La apariencia puede ser similar, pero la composición, los aditivos y la contaminación
              cambian el proceso. La separación correcta es la condición base para un reciclaje limpio
              y aprovechable.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {problemCards.map((card, index) => (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)]"
              >
                <span className="text-3xl font-semibold text-neutral-950">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-semibold text-neutral-950">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{card.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">Distribución</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
                Regiones que ayudan a priorizar recuperación.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {regionalSummary.slice(0, 8).map((item) => (
                <div key={item.region} className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <strong className="block text-2xl text-neutral-950">{item.quantity.toLocaleString('es-MX')}</strong>
                  <span className="mt-1 block text-xs uppercase tracking-[0.18em] text-neutral-500">{item.region}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="proceso" className="bg-neutral-950 px-4 py-16 text-white sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">Proceso recomendado</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Recuperación en sitio para reducir volumen antes del traslado.</h2>
            <p className="text-sm leading-7 text-neutral-300 sm:text-base">
              El traslado de barreras completas es costoso. Procesar donde se encuentran permite
              limpiar el flujo, retirar contaminantes y mover material con mayor densidad y valor.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {processSteps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`rounded-3xl border p-5 text-left transition ${index === activeStep ? 'border-white bg-white text-neutral-950' : 'border-white/10 bg-white/10 text-white hover:bg-white/15'}`}
              >
                <span className="text-3xl font-semibold">{index + 1}</span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className={`mt-3 text-sm leading-6 ${index === activeStep ? 'text-neutral-600' : 'text-neutral-300'}`}>{step.description}</p>
              </button>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/10 p-6 text-sm leading-7 text-neutral-300">
            Considerar una merma estimada de 25% por barrera al retirar reflejantes y adhesivos contaminantes.
          </div>
        </div>
      </section>

      <section id="anexos-tecnicos" className="px-4 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">Material y anexos técnicos</p>
          <h2 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            El proceso de origen define peso, geometría, resina y recuperación.
          </h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {barrierFamilies.map((family) => (
              <article key={family.title} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
                <h3 className="text-2xl font-semibold text-neutral-950">{family.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{family.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {barrierSpecs.map((spec) => (
              <article key={spec.code} className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">{spec.code}</p>
                <h3 className="mt-3 text-xl font-semibold text-neutral-950">{spec.model}</h3>
                <ul className="mt-4 space-y-2 text-sm text-neutral-600">
                  {spec.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="piloto" className="bg-neutral-50 px-4 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">Piloto México-Puebla</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
              Un punto de partida medible para validar separación, corte y molienda.
            </h2>
            <p className="mt-5 text-sm leading-7 text-neutral-600">
              El lote inicial se ubica en Banco de Materiales y permite validar el modelo antes de escalarlo a otros puntos del inventario.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {pilotModel.map((item) => (
                <div key={item.label} className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">{item.label}</span>
                  <strong className="mt-2 block text-xl text-neutral-950">{item.value}</strong>
                </div>
              ))}
            </div>
            <div className="rounded-[2rem] bg-neutral-950 p-6 text-white">
              <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">Modelo de compensación</p>
              <p className="mt-4 text-4xl font-semibold">10 recuperadas = 1 nueva</p>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                320 barreras usadas / 10 = 32 barreras nuevas aprox. Valor comercial estimado: $44,768 MXN.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="marco-circular" className="px-4 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">Marco circular</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <h2 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
              Preparación operativa alineada a economía circular.
            </h2>
            <p className="text-sm leading-7 text-neutral-600 sm:text-base">
              La página no presenta obligaciones legales como definitivas; organiza los puntos como
              preparación de negocio: trazabilidad, planes de manejo, ecodiseño e indicadores para
              mantener materiales en uso productivo por más tiempo.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {compliancePillars.map((pillar) => (
              <article key={pillar.title} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
                <h3 className="text-xl font-semibold text-neutral-950">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-[0_28px_90px_rgba(15,23,42,0.10)] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">Ruta de ejecución</p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {nextSteps.map((step, index) => (
              <div key={step} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                <span className="text-2xl font-semibold text-neutral-950">{index + 1}</span>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
