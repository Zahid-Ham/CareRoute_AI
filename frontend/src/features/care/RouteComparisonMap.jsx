import { useEffect, useRef, useState } from 'react';
import { LngLatBounds, Map as MapLibreMap, Marker } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { LocateFixed, Minus, Plus } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.jsx';

export function RouteComparisonMap({
  incidentLocation,
  selectedAmbulance,
  eligible = [],
  selectedHospitalId,
  onSelectHospital,
}) {
  const { resolvedTheme } = useTheme();
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const [mapReady, setMapReady] = useState(false);
  const [mapFallback, setMapFallback] = useState(false);

  const selectedCandidate = eligible.find((c) => c.hospital.id === selectedHospitalId);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let map = null;
    try {
      const center = incidentLocation?.coordinates || [72.85, 19.06];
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
        center,
        zoom: 11.4,
        attributionControl: true,
      });

      mapRef.current = map;

      map.on('load', () => {
        map.addSource('alt-routes', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] },
        });
        map.addLayer({
          id: 'alt-routes-line',
          type: 'line',
          source: 'alt-routes',
          paint: {
            'line-color': '#94A3B8',
            'line-width': 2.2,
            'line-dasharray': [2, 2],
          },
        });

        map.addSource('selected-route', {
          type: 'geojson',
          data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } },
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

        setMapReady(true);
      });
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMapFallback(true);
    }

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      if (map) map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, [incidentLocation?.coordinates, resolvedTheme]);

  const fitBounds = () => {
    const map = mapRef.current;
    if (!map || !incidentLocation?.coordinates) return;
    const bounds = new LngLatBounds(incidentLocation.coordinates, incidentLocation.coordinates);
    if (selectedAmbulance?.coordinates) bounds.extend(selectedAmbulance.coordinates);
    eligible.slice(0, 4).forEach((c) => bounds.extend(c.hospital.coordinates));
    map.fitBounds(bounds, { padding: 48, maxZoom: 13.2, duration: 400 });
  };

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const incCoords = incidentLocation?.coordinates;
    const altSource = map.getSource('alt-routes');
    const selSource = map.getSource('selected-route');

    if (altSource && incCoords) {
      const altFeatures = eligible
        .filter((c) => c.hospital.id !== selectedHospitalId)
        .map((c) => ({
          type: 'Feature',
          geometry: { type: 'LineString', coordinates: [incCoords, c.hospital.coordinates] },
        }));
      altSource.setData({ type: 'FeatureCollection', features: altFeatures });
    }

    if (selSource && incCoords && selectedCandidate) {
      const routePts = selectedAmbulance?.coordinates
        ? [selectedAmbulance.coordinates, incCoords, selectedCandidate.hospital.coordinates]
        : [incCoords, selectedCandidate.hospital.coordinates];
      selSource.setData({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: routePts },
      });
    } else if (selSource) {
      selSource.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: [] } });
    }

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    if (incCoords) {
      const incEl = document.createElement('div');
      incEl.style.cssText =
        'width:26px;height:26px;border-radius:9999px;background:#DC2626;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;border:2px solid #fff;box-shadow:0 0 0 5px rgba(220,38,38,0.22);';
      incEl.textContent = '!';
      markersRef.current.push(new Marker({ element: incEl }).setLngLat(incCoords).addTo(map));
    }

    if (selectedAmbulance?.coordinates) {
      const ambEl = document.createElement('div');
      ambEl.style.cssText =
        'width:24px;height:20px;border-radius:5px;background:#16A34A;color:#fff;border:1.5px solid #fff;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;box-shadow:0 2px 6px rgba(15,23,42,0.25);';
      ambEl.textContent = 'A';
      markersRef.current.push(
        new Marker({ element: ambEl }).setLngLat(selectedAmbulance.coordinates).addTo(map)
      );
    }

    eligible.forEach((c) => {
      const isSel = c.hospital.id === selectedHospitalId;
      const wrap = document.createElement('button');
      wrap.type = 'button';
      wrap.className = 'flex items-center gap-1 cursor-pointer';
      wrap.setAttribute('aria-label', `Select ${c.hospital.name}`);
      wrap.addEventListener('click', () => onSelectHospital?.(c.hospital.id));

      const pin = document.createElement('span');
      pin.style.cssText = `width:24px;height:24px;border-radius:9999px;background:${
        isSel ? '#0F766E' : '#2563EB'
      };color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;border:2px solid #fff;box-shadow:0 2px 6px rgba(15,23,42,0.25);`;
      pin.textContent = 'H';

      const tag = document.createElement('span');
      tag.style.cssText = `background:${
        isSel ? '#0F766E' : '#ffffff'
      };color:${isSel ? '#ffffff' : '#0f172a'};font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px;border:1px solid ${
        isSel ? '#0F766E' : '#cbd5e1'
      };white-space:nowrap;box-shadow:0 2px 6px rgba(15,23,42,0.12);`;
      tag.textContent = isSel
        ? `${c.hospital.name} · ${c.timeBreakdown.incidentToHospitalMin}m`
        : c.hospital.name;

      wrap.appendChild(pin);
      wrap.appendChild(tag);
      markersRef.current.push(
        new Marker({ element: wrap, anchor: 'left' }).setLngLat(c.hospital.coordinates).addTo(map)
      );
    });

    fitBounds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    eligible,
    incidentLocation?.coordinates,
    mapReady,
    selectedAmbulance?.coordinates,
    selectedHospitalId,
  ]);

  return (
    <section
      aria-label="Route comparison map"
      className="relative h-64 sm:h-72 w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
    >
      {mapFallback ? (
        <div
          data-testid="care-route-map-fallback"
          className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[length:var(--text-small)] text-[var(--color-text-secondary)]"
        >
          <p className="font-semibold text-[var(--color-text)]">Simulated Route Comparison Map</p>
          <p className="mt-1 text-[length:var(--text-caption)]">
            {selectedCandidate
              ? `Selected: ${selectedCandidate.hospital.name} (${selectedCandidate.timeBreakdown.incidentToHospitalMin} min simulated travel)`
              : 'No eligible hospital route available'}
          </p>
        </div>
      ) : (
        <div
          ref={containerRef}
          data-testid="care-route-map"
          className="h-full w-full"
          aria-label="Simulated Mumbai hospital route comparison map"
        />
      )}

      {/* Legend */}
      <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 px-2.5 py-2 text-[10px] shadow-xs space-y-1">
        <div className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-[#16A34A]" />
          <span className="font-semibold text-[var(--color-text)]">
            Selected Route {selectedCandidate ? `(${selectedCandidate.hospital.name})` : ''}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 border-t-2 border-dashed border-slate-400" />
          <span className="text-[var(--color-text-secondary)]">Alternative Routes (Simulated)</span>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-3 right-3 z-10 flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 shadow-xs">
        <button
          type="button"
          aria-label="Zoom in route map"
          onClick={() => mapRef.current?.zoomIn({ duration: 200 })}
          className="flex h-7 w-7 items-center justify-center border-b border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
        >
          <Plus size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Zoom out route map"
          onClick={() => mapRef.current?.zoomOut({ duration: 200 })}
          className="flex h-7 w-7 items-center justify-center border-b border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
        >
          <Minus size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Fit all candidate hospitals on map"
          onClick={fitBounds}
          className="flex h-7 w-7 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
        >
          <LocateFixed size={14} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
