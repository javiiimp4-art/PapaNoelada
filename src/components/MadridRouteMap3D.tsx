import { useEffect, useRef, useState } from 'react';
import {
  AttributionControl,
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
  type GeoJSONSource,
} from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';

setWorkerUrl(maplibreWorkerUrl);
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { RouteStop } from '../data/eventData';
import { MADRID_ROUTE_GEO } from '../data/madridRouteGeo';

interface MadridRouteMap3DProps {
  routeStops: RouteStop[];
  selectedStopId: string;
  onSelectStop: (id: string) => void;
  progressPercent: number;
}

const MADRID_BOUNDS: [[number, number], [number, number]] = [
  [-3.776, 40.365],
  [-3.667, 40.449],
];

// Camera bearings per stage to frame each Madrid avenue corridor cleanly in 3D
const STAGE_CAMERA_META: Array<{ center: [number, number]; zoom: number; pitch: number; bearing: number }> = [
  { center: [-3.6718, 40.4238], zoom: 15.6, pitch: 58, bearing: -18 }, // Movistar Arena (C/ Lombia / Felipe II)
  { center: [-3.6945, 40.4458], zoom: 14.8, pitch: 56, bearing: -25 }, // Fco Silvela / R. Fdez. Villaverde / Cuatro Caminos
  { center: [-3.7178, 40.4295], zoom: 14.9, pitch: 58, bearing: 15 },  // Moncloa / Princesa / Pintor Rosales
  { center: [-3.7265, 40.3918], zoom: 14.4, pitch: 56, bearing: -35 }, // Puerta de Toledo / Madrid Río / General Ricardos
  { center: [-3.7715, 40.3672], zoom: 15.2, pitch: 56, bearing: -45 }, // Mirador de Cuatro Vientos
];

function buildLineFeature(coords: number[][]) {
  return {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'LineString' as const,
      coordinates: coords,
    },
  };
}

export function MadridRouteMap3D({
  routeStops,
  selectedStopId,
  onSelectStop,
  progressPercent,
}: MadridRouteMap3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Array<{ id: string; button: HTMLButtonElement; marker: Marker }>>([]);
  const hasMountedStageRef = useRef(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  const onSelectStopRef = useRef(onSelectStop);
  onSelectStopRef.current = onSelectStop;

  const activeIndex = Math.max(
    0,
    routeStops.findIndex((s) => s.id === selectedStopId)
  );
  const activeStop = routeStops[activeIndex] ?? routeStops[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const map = new MapLibreMap({
      container,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      bounds: MADRID_BOUNDS,
      fitBoundsOptions: {
        padding: { top: 68, bottom: 84, left: 48, right: 48 },
        pitch: 52,
        bearing: -14,
      },
      pitch: 52,
      bearing: -14,
      maxPitch: 72,
      minZoom: 11,
      maxZoom: 18,
      attributionControl: false,
    });

    map.addControl(new AttributionControl({ compact: true }), 'top-right');
    mapRef.current = map;

    let animFrame = 0;
    let disposed = false;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const coords = MADRID_ROUTE_GEO.coordinates as unknown as number[][];
    const stopCoordsMap = MADRID_ROUTE_GEO.stopCoordinates as Record<string, readonly [number, number]>;
    const stageEndIndices = MADRID_ROUTE_GEO.stageEndIndices as readonly number[];

    map.on('load', () => {
      if (disposed) return;

      // Enable 3D extruded real Madrid buildings from city overview zoom onward
      if (map.getLayer('building-3d')) {
        map.setLayerZoomRange('building-3d', 12, 24);
        map.setPaintProperty('building-3d', 'fill-extrusion-color', [
          'interpolate',
          ['linear'],
          ['coalesce', ['get', 'render_height'], 12],
          0,
          '#e3ddd3',
          20,
          '#cfc7bb',
          55,
          '#b4becb',
        ]);
        map.setPaintProperty('building-3d', 'fill-extrusion-opacity', 0.9);
      }

      // Place route lines below map street/neighborhood symbol labels so Madrid street names stay readable
      const layers = map.getStyle().layers ?? [];
      const firstSymbolLayer = layers.find((l: { type?: string; id: string }) => l.type === 'symbol')?.id;

      map.addSource('madrid-route-full', {
        type: 'geojson',
        data: buildLineFeature(coords),
      });

      const initialEnd = Math.max(2, (stageEndIndices[activeIndex] ?? 2) + 1);
      map.addSource('madrid-route-active', {
        type: 'geojson',
        data: buildLineFeature(coords.slice(0, initialEnd)),
      });

      // Keep compact attribution button collapsed initially so it stays a clean corner (i) icon on mobile
      const collapseAttrib = () => {
        const compactAttrib = container.querySelector('.maplibregl-ctrl-attrib.maplibregl-compact');
        if (compactAttrib) {
          compactAttrib.classList.remove('maplibregl-compact-show');
          compactAttrib.removeAttribute('open');
        }
      };
      collapseAttrib();
      map.once('idle', collapseAttrib);

      map.addLayer(
        {
          id: 'route-full-casing',
          type: 'line',
          source: 'madrid-route-full',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': '#0b0b0d',
            'line-width': 7.5,
            'line-opacity': 0.8,
          },
        },
        firstSymbolLayer
      );

      map.addLayer(
        {
          id: 'route-full-line',
          type: 'line',
          source: 'madrid-route-full',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': '#C81E2B',
            'line-width': 4,
            'line-opacity': 0.92,
          },
        },
        firstSymbolLayer
      );

      map.addLayer(
        {
          id: 'route-active-glow',
          type: 'line',
          source: 'madrid-route-active',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': '#D4A24C',
            'line-width': 11,
            'line-blur': 3,
            'line-opacity': 0.55,
          },
        },
        firstSymbolLayer
      );

      map.addLayer(
        {
          id: 'route-active-line',
          type: 'line',
          source: 'madrid-route-active',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': '#FF3846',
            'line-width': 5.5,
            'line-opacity': 1,
          },
        },
        firstSymbolLayer
      );

      // 5 Exact Geo-Anchored Interactive Stage Markers
      const createdMarkers: Array<{ id: string; button: HTMLButtonElement; marker: Marker }> = [];
      routeStops.forEach((stop, idx) => {
        const lngLat = stopCoordsMap[stop.id];
        if (!lngLat) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', `${idx + 1}. ${stop.name} (${stop.approxTime})`);
        btn.className =
          'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-lg transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white';
        const isCurrent = stop.id === selectedStopId;
        btn.style.backgroundColor = isCurrent ? '#C81E2B' : '#11131B';
        btn.style.borderColor = isCurrent ? '#FFFFFF' : 'rgba(212, 162, 76, 0.75)';
        btn.style.color = '#F7F5F2';
        btn.innerHTML = `<span class="font-mono-tabular">${idx + 1}</span><span class="hidden sm:inline whitespace-nowrap">${stop.approxTime}</span>`;

        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          onSelectStopRef.current(stop.id);
        });

        const marker = new Marker({ element: btn, anchor: 'bottom' })
          .setLngLat([lngLat[0], lngLat[1]])
          .addTo(map);

        createdMarkers.push({ id: stop.id, button: btn, marker });
      });
      markersRef.current = createdMarkers;

      // Animated Santa Rider Marker gliding smoothly along the real Madrid street polyline
      const motoEl = document.createElement('div');
      motoEl.setAttribute('aria-hidden', 'true');
      motoEl.style.width = '18px';
      motoEl.style.height = '18px';
      motoEl.style.borderRadius = '9999px';
      motoEl.style.backgroundColor = '#E12D39';
      motoEl.style.border = '2.5px solid #F7F5F2';
      motoEl.style.boxShadow = '0 0 0 4px rgba(200,30,43,0.32)';

      const motoMarker = new Marker({ element: motoEl, anchor: 'center' })
        .setLngLat([coords[0][0], coords[0][1]])
        .addTo(map);

      setMapReady(true);

      if (!prefersReducedMotion && coords.length > 1) {
        let progress = 0;
        let lastTime = performance.now();
        const animateRider = (now: number) => {
          if (disposed) return;
          const dt = Math.min((now - lastTime) / 1000, 0.1);
          lastTime = now;
          progress = (progress + dt * 0.032) % 1;
          const exactIdx = progress * (coords.length - 1);
          const i0 = Math.floor(exactIdx);
          const i1 = Math.min(coords.length - 1, i0 + 1);
          const t = exactIdx - i0;
          const lng = coords[i0][0] + (coords[i1][0] - coords[i0][0]) * t;
          const lat = coords[i0][1] + (coords[i1][1] - coords[i0][1]) * t;
          motoMarker.setLngLat([lng, lat]);
          animFrame = requestAnimationFrame(animateRider);
        };
        animFrame = requestAnimationFrame(animateRider);
      }
    });

    const resizeObserver = new ResizeObserver(() => {
      map.resize();
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
      markersRef.current.forEach((m) => m.marker.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, [routeStops]);

  // Update active route segment & marker styling + smoothly fly camera when user clicks a stage
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const coords = MADRID_ROUTE_GEO.coordinates as unknown as number[][];
    const stageEndIndices = MADRID_ROUTE_GEO.stageEndIndices as readonly number[];
    const activeEnd = Math.max(2, (stageEndIndices[activeIndex] ?? 2) + 1);
    const activeSource = map.getSource('madrid-route-active') as GeoJSONSource | undefined;
    if (activeSource) {
      activeSource.setData(buildLineFeature(coords.slice(0, activeEnd)));
    }

    markersRef.current.forEach((entry) => {
      const isCurrent = entry.id === activeStop?.id;
      entry.button.style.backgroundColor = isCurrent ? '#C81E2B' : '#11131B';
      entry.button.style.borderColor = isCurrent ? '#FFFFFF' : 'rgba(212, 162, 76, 0.75)';
      entry.button.style.zIndex = isCurrent ? '20' : '10';
    });

    if (!hasMountedStageRef.current) {
      hasMountedStageRef.current = true;
      return;
    }

    const cam = STAGE_CAMERA_META[activeIndex];
    if (cam) {
      map.flyTo({
        center: cam.center,
        zoom: cam.zoom,
        pitch: cam.pitch,
        bearing: cam.bearing,
        speed: 1.2,
        essential: true,
      });
    }
  }, [activeIndex, activeStop?.id, mapReady]);

  const handleResetOverview = () => {
    mapRef.current?.fitBounds(MADRID_BOUNDS, {
      padding: { top: 68, bottom: 84, left: 48, right: 48 },
      pitch: 52,
      bearing: -14,
      duration: 950,
    });
  };

  const handlePrev = () => {
    const prevIdx = Math.max(0, activeIndex - 1);
    if (routeStops[prevIdx]) onSelectStop(routeStops[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = Math.min(routeStops.length - 1, activeIndex + 1);
    if (routeStops[nextIdx]) onSelectStop(routeStops[nextIdx].id);
  };

  return (
    <div className="relative h-[450px] sm:h-[540px] w-full rounded-xl overflow-hidden border border-white/10 bg-[#181A20] select-none">
      {/* Real Madrid 3D Vector & Building Extrusion Map Container */}
      <div
        ref={mountRef}
        aria-label="Mapa 3D real de Madrid con las calles exactas y edificios del recorrido oficial"
        className="w-full h-full"
      />

      {/* Minimal Top-Left Route Info Badge */}
      <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-3 py-2 rounded-lg bg-[#0B0B0D]/92 border border-white/15 max-w-[calc(100%-64px)] shadow-lg">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4A24C] truncate">
          Madrid Real 3D · ~21 km
          <span className="hidden sm:inline"> · Arrastra o pulsa Ctrl+arrastrar para inclinar</span>
        </p>
        <p className="text-xs sm:text-sm font-semibold text-[#F7F5F2] truncate">
          {activeStop?.name} ({progressPercent}%)
        </p>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Viewport Center Occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center max-w-[calc(100%-16px)]">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          aria-expanded={!dockCollapsed}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#11131B]/95 border border-b-0 border-white/15 text-[11px] font-semibold text-[#D4D4D8] hover:text-white"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-[#D4A24C]" />
              <span>Mostrar controles 3D</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-[#D4A24C]" />
              <span>Ocultar controles</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="flex flex-nowrap items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#0E1017]/95 border border-white/15 shadow-2xl whitespace-nowrap">
            <button
              type="button"
              onClick={handleResetOverview}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#191D28] hover:bg-[#232838] text-xs font-semibold text-[#F7F5F2] border border-white/10"
            >
              <Compass className="w-3.5 h-3.5 text-[#D4A24C]" aria-hidden="true" />
              <span className="hidden sm:inline">Vista Madrid</span>
              <span className="sm:hidden">Madrid</span>
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIndex === 0}
                aria-label="Tramo anterior en mapa 3D"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#191D28] hover:bg-[#232838] disabled:opacity-40 text-[#F7F5F2] border border-white/10"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono-tabular text-xs font-semibold text-[#D4A24C] px-1">
                {activeIndex + 1}/{routeStops.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeIndex === routeStops.length - 1}
                aria-label="Siguiente tramo en mapa 3D"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#191D28] hover:bg-[#232838] disabled:opacity-40 text-[#F7F5F2] border border-white/10"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => mapRef.current?.zoomIn({ duration: 300 })}
                aria-label="Acercar vista 3D"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#191D28] hover:bg-[#232838] text-[#F7F5F2] border border-white/10"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => mapRef.current?.zoomOut({ duration: 300 })}
                aria-label="Alejar vista 3D"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#191D28] hover:bg-[#232838] text-[#F7F5F2] border border-white/10"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
