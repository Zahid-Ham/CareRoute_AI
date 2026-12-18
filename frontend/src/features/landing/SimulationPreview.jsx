import { useEffect, useRef, useState } from 'react';
import { Map as MapLibreMap, Marker } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Building2, CheckCircle2, FlaskConical } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.jsx';

const AMBULANCE_ORIGIN = [72.832, 19.042];
const HOSPITAL_A_COORDS = [72.898, 19.104];
const HOSPITAL_B_COORDS = [72.904, 19.064];

// Illustrative Mumbai road-style coordinates (synthetic demonstration only)
const ROUTE_TO_A = [
  AMBULANCE_ORIGIN,
  [72.852, 19.054],
  [72.866, 19.066],
  [72.874, 19.086],
  [72.888, 19.097],
  HOSPITAL_A_COORDS,
];

const ROUTE_TO_B = [
  AMBULANCE_ORIGIN,
  [72.852, 19.054],
  [72.866, 19.066],
  [72.883, 19.061],
  [72.895, 19.062],
  HOSPITAL_B_COORDS,
];

function interpolateRoute(coords, progress) {
  if (progress <= 0) return { point: coords[0], line: [coords[0]] };
  if (progress >= 1) return { point: coords[coords.length - 1], line: coords };

  const totalSegments = coords.length - 1;
  const scaled = progress * totalSegments;
  const index = Math.min(Math.floor(scaled), totalSegments - 1);
  const localT = scaled - index;

  const start = coords[index];
  const end = coords[index + 1];
  const currentPoint = [
    start[0] + (end[0] - start[0]) * localT,
    start[1] + (end[1] - start[1]) * localT,
  ];

  return {
    point: currentPoint,
    line: [...coords.slice(0, index + 1), currentPoint],
  };
}

function createHospitalMarkerElement(label, variant) {
  const wrapper = document.createElement('div');
  wrapper.className = 'flex flex-col items-center pointer-events-none select-none';

  const pill = document.createElement('span');
  pill.textContent = label;
  pill.style.cssText =
    'background:#ffffff;color:#0f172a;font-size:11px;font-weight:600;padding:2px 8px;border-radius:6px;border:1px solid #e2e8f0;box-shadow:0 2px 6px rgba(15,23,42,0.12);margin-bottom:4px;white-space:nowrap;';

  const pinColor = variant === 'critical' ? '#DC2626' : '#0F766E';
  const pin = document.createElement('div');
  pin.style.cssText = `width:26px;height:26px;border-radius:9999px;background:${pinColor};color:#ffffff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;border:2px solid #ffffff;box-shadow:0 2px 6px rgba(15,23,42,0.25);`;
  pin.textContent = 'H';

  wrapper.appendChild(pill);
  wrapper.appendChild(pin);
  return wrapper;
}

function createAmbulanceMarkerElement() {
  const el = document.createElement('div');
  el.setAttribute('aria-label', 'Simulated ambulance location');
  el.style.cssText =
    'width:36px;height:26px;border-radius:8px;background:#ffffff;border:1.5px solid #0f766e;box-shadow:0 3px 8px rgba(15,23,42,0.2);display:flex;align-items:center;justify-content:center;';
  el.innerHTML = `<svg width="24" height="16" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="1" y="3" width="14" height="9" rx="2" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.4"/>
    <path d="M15 6h4.2l2.8 3.2V12h-7V6Z" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M6.5 5.2v4.6M4.2 7.5h4.6" stroke="#DC2626" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="5.5" cy="13" r="1.8" fill="#0F172A"/>
    <circle cx="17.5" cy="13" r="1.8" fill="#0F172A"/>
  </svg>`;
  return el;
}

export function SimulationPreview() {
  const { resolvedTheme } = useTheme();
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const [mapFallback, setMapFallback] = useState(false);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return undefined;

    let animationFrameId = null;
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
                'raster-opacity': resolvedTheme === 'dark' ? 0.55 : 0.88,
                'raster-saturation': -0.35,
              },
            },
          ],
        },
        center: [72.872, 19.074],
        zoom: 11.4,
        interactive: false,
        attributionControl: true,
      });

      mapRef.current = map;

      map.on('load', () => {
        if (!map.getSource('route-a')) {
          map.addSource('route-a', {
            type: 'geojson',
            data: {
              type: 'Feature',
              geometry: { type: 'LineString', coordinates: ROUTE_TO_A },
            },
          });

          map.addLayer({
            id: 'route-a-line',
            type: 'line',
            source: 'route-a',
            paint: {
              'line-color': '#94A3B8',
              'line-width': 2.5,
              'line-dasharray': [2, 2],
            },
          });
        }

        const primaryRouteColor = resolvedTheme === 'dark' ? '#2DD4BF' : '#0F766E';
        if (!map.getSource('route-b')) {
          map.addSource('route-b', {
            type: 'geojson',
            data: {
              type: 'Feature',
              geometry: { type: 'LineString', coordinates: ROUTE_TO_B },
            },
          });

          map.addLayer({
            id: 'route-b-line',
            type: 'line',
            source: 'route-b',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: {
              'line-color': primaryRouteColor,
              'line-width': 4,
            },
          });
        }

        new Marker({
          element: createHospitalMarkerElement('Hospital A', 'critical'),
          anchor: 'bottom',
        })
          .setLngLat(HOSPITAL_A_COORDS)
          .addTo(map);

        new Marker({
          element: createHospitalMarkerElement('Hospital B', 'primary'),
          anchor: 'bottom',
        })
          .setLngLat(HOSPITAL_B_COORDS)
          .addTo(map);

        const ambulanceMarker = new Marker({
          element: createAmbulanceMarkerElement(),
          anchor: 'center',
        })
          .setLngLat(AMBULANCE_ORIGIN)
          .addTo(map);

        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
          const mid = interpolateRoute(ROUTE_TO_B, 0.25);
          ambulanceMarker.setLngLat(mid.point);
          return;
        }

        const startTime = performance.now();
        const cycleMs = 7000;

        const animate = (now) => {
          const elapsed = (now - startTime) % cycleMs;
          // Draw route from 0 -> 1 in first 1.8s, move ambulance smoothly along route
          const routeProgress = Math.min(1, elapsed / 1800);
          const ambulanceProgress = Math.min(0.88, (elapsed / cycleMs) * 0.92);

          const routeState = interpolateRoute(ROUTE_TO_B, routeProgress);
          const ambState = interpolateRoute(ROUTE_TO_B, ambulanceProgress);

          const routeSource = map.getSource('route-b');
          if (routeSource) {
            routeSource.setData({
              type: 'Feature',
              geometry: { type: 'LineString', coordinates: routeState.line },
            });
          }

          ambulanceMarker.setLngLat(ambState.point);
          animationFrameId = window.requestAnimationFrame(animate);
        };

        animationFrameId = window.requestAnimationFrame(animate);
      });
    } catch {
      // Graceful fallback for non-WebGL test environments (e.g., jsdom).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMapFallback(true);
    }

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      if (map) {
        map.remove();
      }
      mapRef.current = null;
    };
  }, [resolvedTheme]);

  return (
    <section
      id="simulation-preview"
      aria-label="Emergency simulation preview"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 shadow-[var(--shadow-md)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-primary-soft)] px-2.5 py-1 text-[length:var(--text-caption)] font-medium text-[var(--color-primary)]">
          <FlaskConical size={14} aria-hidden="true" />
          <span>Simulation preview</span>
        </span>
        <span className="text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
          Not live data
          <span className="hidden sm:inline"> · For demonstration only</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
        {/* MapLibre Map Container */}
        <div className="relative sm:col-span-7 h-56 sm:h-72 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
          {mapFallback ? (
            <div
              data-testid="simulation-map-fallback"
              className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[length:var(--text-small)] text-[var(--color-text-secondary)]"
            >
              <span className="font-semibold text-[var(--color-text)]">Mumbai Simulation Map</span>
              <span className="mt-1 text-[length:var(--text-caption)]">
                Illustrative comparison: Hospital A (33 min) vs Hospital B (20 min)
              </span>
            </div>
          ) : (
            <div
              ref={mapContainerRef}
              data-testid="simulation-map"
              className="h-full w-full"
              aria-label="Illustrative Mumbai route map comparing Hospital A and Hospital B"
            />
          )}
          <div className="pointer-events-none absolute left-3 top-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)]/90 px-2 py-0.5 text-[length:var(--text-caption)] font-semibold text-[var(--color-text)] shadow-xs">
            Mumbai
          </div>
        </div>

        {/* Synthetic Hospital Comparison Cards */}
        <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3">
          <article className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-critical)]/20 bg-[var(--color-critical-soft)] p-3.5">
            <div className="flex items-center gap-2">
              <Building2
                size={16}
                aria-hidden="true"
                className="shrink-0 text-[var(--color-critical)]"
              />
              <h3 className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                Hospital A
              </h3>
            </div>
            <div className="mt-2">
              <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                <span className="sm:hidden">Est. treatment time</span>
                <span className="hidden sm:inline">Estimated treatment time</span>
              </p>
              <p className="mt-0.5 text-[length:var(--text-metric)] font-bold tracking-tight text-[var(--color-text)]">
                33 min
              </p>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)] p-3.5">
            <div className="flex items-center gap-2">
              <Building2
                size={16}
                aria-hidden="true"
                className="shrink-0 text-[var(--color-primary)]"
              />
              <h3 className="text-[length:var(--text-small)] font-semibold text-[var(--color-text)]">
                Hospital B
              </h3>
            </div>
            <div className="mt-2">
              <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
                <span className="sm:hidden">Est. treatment time</span>
                <span className="hidden sm:inline">Estimated treatment time</span>
              </p>
              <p className="mt-0.5 text-[length:var(--text-metric)] font-bold tracking-tight text-[var(--color-text)]">
                20 min
              </p>
            </div>
            <div className="mt-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-success-soft)] border border-[var(--color-success)]/25 px-2.5 py-0.5 text-[length:var(--text-caption)] font-semibold text-[var(--color-success)]">
                <CheckCircle2 size={13} aria-hidden="true" />
                <span>Recommended</span>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
