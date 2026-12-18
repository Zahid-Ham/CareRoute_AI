import { useEffect, useRef, useState } from 'react';
import { Map as MapLibreMap, Marker, Popup } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Flame, LocateFixed, Map as MapIcon, Minus, Plus } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.jsx';
import { useSimulation } from '../simulation/SimulationContext.jsx';

const MUMBAI_CENTER = [72.865, 19.075];
const MUMBAI_ZOOM = 11.2;

function createHospitalEl(hospital, isSelected) {
  const wrap = document.createElement('div');
  wrap.className = 'flex items-center gap-1.5 cursor-pointer select-none';
  const pin = document.createElement('div');
  pin.style.cssText = `width:26px;height:26px;border-radius:9999px;background:${
    isSelected ? '#0F766E' : '#2563EB'
  };color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;border:2px solid #fff;box-shadow:0 2px 6px rgba(15,23,42,0.28);`;
  pin.textContent = 'H';

  const card = document.createElement('div');
  card.style.cssText =
    'background:#fff;color:#0f172a;padding:2px 7px;border-radius:6px;border:1px solid #e2e8f0;box-shadow:0 2px 6px rgba(15,23,42,0.12);line-height:1.2;';
  card.innerHTML = `<div style="font-size:11px;font-weight:700;white-space:nowrap">${hospital.name}</div><div style="font-size:10px;color:#0F766E;font-weight:600">ED: ${hospital.readinessScore}%</div>`;

  wrap.appendChild(pin);
  wrap.appendChild(card);
  return wrap;
}

function createIncidentEl(incident, isSelected) {
  const wrap = document.createElement('div');
  wrap.className = 'flex items-center gap-1.5 cursor-pointer select-none';
  const color = incident.severity === 'Critical' ? '#DC2626' : '#D97706';

  const pin = document.createElement('div');
  pin.style.cssText = `width:28px;height:28px;border-radius:9999px;background:${color};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;border:2px solid #fff;box-shadow:0 0 0 ${
    isSelected ? '5px rgba(220,38,38,0.28)' : '2px rgba(15,23,42,0.2)'
  };`;
  pin.textContent = '!';

  const card = document.createElement('div');
  card.style.cssText = `background:#fff;color:#0f172a;padding:3px 8px;border-radius:6px;border:1.5px solid ${
    isSelected ? color : '#e2e8f0'
  };box-shadow:0 2px 8px rgba(15,23,42,0.14);line-height:1.2;`;
  card.innerHTML = `<div style="font-size:11px;font-weight:700;white-space:nowrap">${incident.title}</div><div style="font-size:10px;color:#475569">${incident.locationLabel}</div>`;

  wrap.appendChild(pin);
  wrap.appendChild(card);
  return wrap;
}

function createAmbulanceEl(ambulance) {
  const el = document.createElement('div');
  el.className = 'cursor-pointer select-none';
  el.setAttribute('aria-label', ambulance.label);
  const bg = ambulance.assignedCaseId ? '#16A34A' : '#0F766E';
  el.style.cssText = `width:24px;height:20px;border-radius:5px;background:${bg};color:#fff;border:1.5px solid #fff;box-shadow:0 2px 5px rgba(15,23,42,0.25);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;`;
  el.textContent = 'A';
  return el;
}

export function EmergencyMap() {
  const { resolvedTheme } = useTheme();
  const { hospitals, ambulances, cases, selectedCase, selectedCaseId, setSelectedCaseId } =
    useSimulation();

  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({ hospitals: [], incidents: [], ambulances: new Map() });
  const [mapReady, setMapReady] = useState(false);
  const [mapFallback, setMapFallback] = useState(false);
  const [viewMode, setViewMode] = useState('live'); // 'live' | 'heatmap'
  const [layers, setLayers] = useState({
    ambulances: true,
    incidents: true,
    hospitals: true,
  });

  // Initialize MapLibre once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let map = null;
    try {
      map = new MapLibreMap({
        container,
        style: {
          version: 8,
          sources: {
            osm: {
              type: 'raster',
              tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
              tileSize: 256,
              attribution: '&copy; OpenStreetMap contributors',
            },
          },
          layers: [
            {
              id: 'osm-tiles',
              type: 'raster',
              source: 'osm',
              paint: {
                'raster-opacity': resolvedTheme === 'dark' ? 0.6 : 0.92,
                'raster-saturation': -0.25,
              },
            },
          ],
        },
        center: MUMBAI_CENTER,
        zoom: MUMBAI_ZOOM,
        attributionControl: true,
      });

      mapRef.current = map;

      map.on('load', () => {
        map.addSource('selected-route', {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: { type: 'LineString', coordinates: [] },
          },
        });

        map.addLayer({
          id: 'selected-route-line',
          type: 'line',
          source: 'selected-route',
          layout: { 'line-cap': 'round', 'line-join': 'round' },
          paint: {
            'line-color': '#16A34A',
            'line-width': 4.5,
          },
        });

        map.addSource('incident-heat', {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: [],
          },
        });

        map.addLayer({
          id: 'incident-heat-layer',
          type: 'heatmap',
          source: 'incident-heat',
          layout: { visibility: 'none' },
          paint: {
            'heatmap-weight': ['get', 'weight'],
            'heatmap-intensity': 1.4,
            'heatmap-radius': 48,
            'heatmap-opacity': 0.78,
            'heatmap-color': [
              'interpolate',
              ['linear'],
              ['heatmap-density'],
              0,
              'rgba(15, 118, 110, 0)',
              0.3,
              'rgba(217, 119, 6, 0.55)',
              0.7,
              'rgba(220, 38, 38, 0.85)',
              1,
              'rgba(153, 27, 27, 0.95)',
            ],
          },
        });

        setMapReady(true);
      });
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMapFallback(true);
    }

    const currentMarkers = markersRef.current;
    return () => {
      currentMarkers.hospitals.forEach((m) => m.remove());
      currentMarkers.incidents.forEach((m) => m.remove());
      currentMarkers.ambulances.forEach((m) => m.remove());
      currentMarkers.hospitals = [];
      currentMarkers.incidents = [];
      currentMarkers.ambulances.clear();
      if (map) map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, [resolvedTheme]);

  // Sync route, heatmap, and static hospital/incident markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const routeSource = map.getSource('selected-route');
    if (routeSource && selectedCase) {
      routeSource.setData({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: selectedCase.routeCoords },
      });
    }

    const heatSource = map.getSource('incident-heat');
    if (heatSource) {
      heatSource.setData({
        type: 'FeatureCollection',
        features: cases.map((c) => ({
          type: 'Feature',
          properties: { weight: c.severity === 'Critical' ? 1 : 0.7 },
          geometry: { type: 'Point', coordinates: c.coordinates },
        })),
      });
    }

    if (map.getLayer('incident-heat-layer')) {
      map.setLayoutProperty(
        'incident-heat-layer',
        'visibility',
        viewMode === 'heatmap' ? 'visible' : 'none'
      );
    }
    if (map.getLayer('selected-route-line')) {
      map.setLayoutProperty(
        'selected-route-line',
        'visibility',
        viewMode === 'live' ? 'visible' : 'none'
      );
    }

    // Clear & rebuild hospital + incident markers
    markersRef.current.hospitals.forEach((m) => m.remove());
    markersRef.current.incidents.forEach((m) => m.remove());
    markersRef.current.hospitals = [];
    markersRef.current.incidents = [];

    if (viewMode === 'live' && layers.hospitals) {
      hospitals.forEach((h) => {
        const isSel = selectedCase?.selectedHospitalId === h.id;
        const popup = new Popup({ offset: 16 }).setHTML(
          `<div style="font-size:12px;color:#0f172a"><strong>${h.name}</strong><br/>Simulated ED Readiness: <strong>${h.readinessScore}%</strong><br/>${h.capabilities.join(' · ')}</div>`
        );
        const marker = new Marker({ element: createHospitalEl(h, isSel), anchor: 'left' })
          .setLngLat(h.coordinates)
          .setPopup(popup)
          .addTo(map);
        markersRef.current.hospitals.push(marker);
      });
    }

    if (viewMode === 'live' && layers.incidents) {
      cases.forEach((c) => {
        const isSel = c.id === selectedCaseId;
        const el = createIncidentEl(c, isSel);
        el.addEventListener('click', () => setSelectedCaseId(c.id));
        const popup = new Popup({ offset: 16 }).setHTML(
          `<div style="font-size:12px;color:#0f172a"><strong>${c.title} (${c.id})</strong><br/>${c.locationLabel} · ${c.severity}<br/>${c.summary}</div>`
        );
        const marker = new Marker({ element: el, anchor: 'left' })
          .setLngLat(c.coordinates)
          .setPopup(popup)
          .addTo(map);
        markersRef.current.incidents.push(marker);
      });
    }
  }, [
    cases,
    hospitals,
    layers,
    mapReady,
    selectedCase,
    selectedCaseId,
    setSelectedCaseId,
    viewMode,
  ]);

  // Update ambulance markers smoothly on simulation tick
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const ambMap = markersRef.current.ambulances;
    if (viewMode !== 'live' || !layers.ambulances) {
      ambMap.forEach((m) => m.remove());
      ambMap.clear();
      return;
    }

    ambulances.forEach((amb) => {
      const existing = ambMap.get(amb.id);
      if (existing) {
        existing.setLngLat(amb.coordinates);
      } else {
        const popup = new Popup({ offset: 12 }).setHTML(
          `<div style="font-size:12px;color:#0f172a"><strong>${amb.label}</strong><br/>Status: ${amb.status}${
            amb.assignedCaseId ? ` (${amb.assignedCaseId})` : ''
          }</div>`
        );
        const marker = new Marker({ element: createAmbulanceEl(amb), anchor: 'center' })
          .setLngLat(amb.coordinates)
          .setPopup(popup)
          .addTo(map);
        ambMap.set(amb.id, marker);
      }
    });
  }, [ambulances, layers.ambulances, mapReady, viewMode]);

  const handleZoomIn = () => mapRef.current?.zoomIn({ duration: 200 });
  const handleZoomOut = () => mapRef.current?.zoomOut({ duration: 200 });
  const handleRecenter = () =>
    mapRef.current?.flyTo({ center: MUMBAI_CENTER, zoom: MUMBAI_ZOOM, duration: 450 });

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      aria-label="Mumbai emergency operations map"
      className="relative h-[420px] sm:h-[480px] xl:h-[520px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
    >
      {mapFallback ? (
        <div
          data-testid="dispatcher-map-fallback"
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[length:var(--text-small)] text-[var(--color-text-secondary)]"
        >
          <p className="font-semibold text-[var(--color-text)]">
            Mumbai / MMR Interactive Map (Simulation)
          </p>
          <p className="mt-1 text-[length:var(--text-caption)]">
            Active Case: {selectedCase?.title} ({selectedCase?.id}) → {selectedCase?.etaMinutes} min
          </p>
        </div>
      ) : (
        <div
          ref={containerRef}
          data-testid="dispatcher-map"
          className="h-full w-full"
          aria-label="Interactive Mumbai emergency map"
        />
      )}

      {/* Top-Left View Mode Switch & Layer Toggles */}
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-2">
        <div
          role="group"
          aria-label="Map view mode"
          className="inline-flex rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 p-1 shadow-[var(--shadow-sm)]"
        >
          <button
            type="button"
            onClick={() => setViewMode('live')}
            aria-pressed={viewMode === 'live'}
            className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 text-[length:var(--text-caption)] font-semibold transition-colors cursor-pointer ${
              viewMode === 'live'
                ? 'bg-[#0F766E] text-white'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
          >
            <MapIcon size={13} aria-hidden="true" />
            <span>Live Map</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('heatmap')}
            aria-pressed={viewMode === 'heatmap'}
            className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 text-[length:var(--text-caption)] font-semibold transition-colors cursor-pointer ${
              viewMode === 'heatmap'
                ? 'bg-[#0F766E] text-white'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            }`}
          >
            <Flame size={13} aria-hidden="true" />
            <span>Heatmap</span>
          </button>
        </div>

        {/* Layer Visibility Legend */}
        <div className="flex flex-col gap-1 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 p-2 shadow-[var(--shadow-sm)] text-[11px]">
          <button
            type="button"
            onClick={() => toggleLayer('ambulances')}
            aria-pressed={layers.ambulances}
            className={`flex items-center gap-2 rounded px-1.5 py-1 text-left cursor-pointer transition-opacity ${
              layers.ambulances ? 'opacity-100' : 'opacity-45'
            }`}
          >
            <span className="h-3 w-3 rounded-xs bg-[#16A34A]" aria-hidden="true" />
            <span className="font-medium text-[var(--color-text)]">
              Ambulances ({ambulances.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => toggleLayer('incidents')}
            aria-pressed={layers.incidents}
            className={`flex items-center gap-2 rounded px-1.5 py-1 text-left cursor-pointer transition-opacity ${
              layers.incidents ? 'opacity-100' : 'opacity-45'
            }`}
          >
            <span className="h-3 w-3 rounded-xs bg-[#DC2626]" aria-hidden="true" />
            <span className="font-medium text-[var(--color-text)]">Incidents ({cases.length})</span>
          </button>
          <button
            type="button"
            onClick={() => toggleLayer('hospitals')}
            aria-pressed={layers.hospitals}
            className={`flex items-center gap-2 rounded px-1.5 py-1 text-left cursor-pointer transition-opacity ${
              layers.hospitals ? 'opacity-100' : 'opacity-45'
            }`}
          >
            <span className="h-3 w-3 rounded-xs bg-[#2563EB]" aria-hidden="true" />
            <span className="font-medium text-[var(--color-text)]">
              Hospitals ({hospitals.length})
            </span>
          </button>
        </div>
      </div>

      {/* Bottom-Left Zoom, Recenter & Scale Bar */}
      <div className="absolute bottom-3 left-3 z-10 flex items-end gap-2">
        <div className="flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 shadow-[var(--shadow-sm)]">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in map"
            className="flex h-8 w-8 items-center justify-center border-b border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
          >
            <Plus size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out map"
            className="flex h-8 w-8 items-center justify-center border-b border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
          >
            <Minus size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Recenter map on Mumbai"
            className="flex h-8 w-8 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
          >
            <LocateFixed size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="hidden sm:flex flex-col items-center rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-2.5 py-1 text-[10px] font-medium text-[var(--color-text-secondary)]">
          <span>5 km (approx.)</span>
          <span className="mt-0.5 h-1 w-14 border-x border-b border-[var(--color-text)]" />
        </div>
      </div>
    </section>
  );
}
