import { useEffect, useRef, useState } from 'react';
import { LngLatBounds, Map as MapLibreMap, Marker } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { LocateFixed, Minus, Plus } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.jsx';

export function RouteDispatchMap({
  incidentCoords,
  ambulance,
  hospital,
  routes = [],
  selectedRouteId,
}) {
  const { resolvedTheme } = useTheme();
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const [mapReady, setMapReady] = useState(false);
  const [mapFallback, setMapFallback] = useState(false);

  const selectedRoute = routes.find((r) => r.id === selectedRouteId) || routes[0];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let map = null;
    try {
      const center = incidentCoords || [72.85, 19.06];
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
        zoom: 11.6,
        attributionControl: true,
      });

      mapRef.current = map;

      map.on('load', () => {
        map.addSource('alt-dispatch-routes', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] },
        });
        map.addLayer({
          id: 'alt-dispatch-routes-line',
          type: 'line',
          source: 'alt-dispatch-routes',
          paint: {
            'line-color': '#94A3B8',
            'line-width': 2.5,
            'line-dasharray': [2, 2],
          },
        });

        map.addSource('active-dispatch-route', {
          type: 'geojson',
          data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } },
        });
        map.addLayer({
          id: 'active-dispatch-route-line',
          type: 'line',
          source: 'active-dispatch-route',
          layout: { 'line-cap': 'round', 'line-join': 'round' },
          paint: {
            'line-color': '#16A34A',
            'line-width': 5,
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
  }, [incidentCoords, resolvedTheme]);

  const fitBounds = () => {
    const map = mapRef.current;
    if (!map || !incidentCoords) return;
    const bounds = new LngLatBounds(incidentCoords, incidentCoords);
    if (ambulance?.coordinates) bounds.extend(ambulance.coordinates);
    if (hospital?.coordinates) bounds.extend(hospital.coordinates);
    map.fitBounds(bounds, { padding: 48, maxZoom: 13.4, duration: 400 });
  };

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const altSource = map.getSource('alt-dispatch-routes');
    const selSource = map.getSource('active-dispatch-route');

    if (altSource) {
      altSource.setData({
        type: 'FeatureCollection',
        features: routes
          .filter((r) => r.id !== selectedRouteId)
          .map((r) => ({
            type: 'Feature',
            geometry: { type: 'LineString', coordinates: r.coordinates },
          })),
      });
    }

    if (selSource && selectedRoute) {
      const fullCoords = ambulance?.coordinates
        ? [ambulance.coordinates, ...selectedRoute.coordinates]
        : selectedRoute.coordinates;
      selSource.setData({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: fullCoords },
      });
    }

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    if (incidentCoords) {
      const incEl = document.createElement('div');
      incEl.style.cssText =
        'width:26px;height:26px;border-radius:9999px;background:#DC2626;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;border:2px solid #fff;box-shadow:0 0 0 5px rgba(220,38,38,0.22);';
      incEl.textContent = '!';
      markersRef.current.push(new Marker({ element: incEl }).setLngLat(incidentCoords).addTo(map));
    }

    if (ambulance?.coordinates) {
      const ambEl = document.createElement('div');
      ambEl.style.cssText =
        'width:26px;height:22px;border-radius:6px;background:#16A34A;color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;box-shadow:0 2px 6px rgba(15,23,42,0.25);';
      ambEl.textContent = 'A';
      markersRef.current.push(
        new Marker({ element: ambEl }).setLngLat(ambulance.coordinates).addTo(map)
      );
    }

    if (hospital?.coordinates) {
      const wrap = document.createElement('div');
      wrap.className = 'flex items-center gap-1';
      wrap.innerHTML = `<span style="width:24px;height:24px;border-radius:9999px;background:#0F766E;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;border:2px solid #fff">H</span><span style="background:#0F766E;color:#fff;font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px;white-space:nowrap">${hospital.name}</span>`;
      markersRef.current.push(
        new Marker({ element: wrap, anchor: 'left' }).setLngLat(hospital.coordinates).addTo(map)
      );
    }

    fitBounds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ambulance?.coordinates, hospital, incidentCoords, mapReady, routes, selectedRouteId]);

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
      {mapFallback ? (
        <div
          data-testid="dispatch-route-map-fallback"
          className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[length:var(--text-small)] text-[var(--color-text-secondary)]"
        >
          <p className="font-semibold text-[var(--color-text)]">
            Simulated Route &amp; Dispatch Map
          </p>
          <p className="mt-1 text-[length:var(--text-caption)]">
            {selectedRoute?.name} — {selectedRoute?.distanceKm} km ({selectedRoute?.travelMinutes}{' '}
            min)
          </p>
        </div>
      ) : (
        <div
          ref={containerRef}
          data-testid="dispatch-route-map"
          className="h-full w-full"
          aria-label="Simulated dispatch route plan map"
        />
      )}

      <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 px-2.5 py-1.5 text-[10px] shadow-xs space-y-1">
        <div className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-[#16A34A]" />
          <span className="font-semibold text-[var(--color-text)]">
            Selected ({selectedRoute?.distanceKm || '—'} km)
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 border-t-2 border-dashed border-slate-400" />
          <span className="text-[var(--color-text-secondary)]">Alternative Routes (Simulated)</span>
        </div>
      </div>

      <div className="absolute bottom-2.5 right-2.5 z-10 flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 shadow-xs">
        <button
          type="button"
          aria-label="Zoom in dispatch map"
          onClick={() => mapRef.current?.zoomIn({ duration: 200 })}
          className="flex h-7 w-7 items-center justify-center border-b border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
        >
          <Plus size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Zoom out dispatch map"
          onClick={() => mapRef.current?.zoomOut({ duration: 200 })}
          className="flex h-7 w-7 items-center justify-center border-b border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
        >
          <Minus size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Fit dispatch route on map"
          onClick={fitBounds}
          className="flex h-7 w-7 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
        >
          <LocateFixed size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
