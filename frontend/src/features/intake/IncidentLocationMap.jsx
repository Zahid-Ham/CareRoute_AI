import { useEffect, useMemo, useRef, useState } from 'react';
import { Map as MapLibreMap, Marker } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { LocateFixed, MapPin, Minus, Plus, Search } from 'lucide-react';
import { MUMBAI_LOCATIONS } from '../simulation/mockData.js';
import { useTheme } from '../../hooks/useTheme.jsx';
import { IconButton } from '../../components/ui/IconButton.jsx';

export function IncidentLocationMap({
  location,
  onLocationChange,
  interactiveSelection = false,
  ambulanceCoords = null,
}) {
  const { resolvedTheme } = useTheme();
  const [searchText, setSearchText] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mapFallback, setMapFallback] = useState(false);

  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const incidentMarkerRef = useRef(null);
  const ambulanceMarkerRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);

  const query = searchText !== null ? searchText : location?.label || '';

  const filteredLocations = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MUMBAI_LOCATIONS;
    return MUMBAI_LOCATIONS.filter(
      (loc) => loc.label.toLowerCase().includes(q) || loc.area.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let map = null;
    try {
      const center = location?.coordinates || [72.8335, 19.0585];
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
        zoom: 12.2,
        attributionControl: true,
      });

      mapRef.current = map;

      map.on('load', () => {
        map.addSource('dispatch-route', {
          type: 'geojson',
          data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } },
        });
        map.addLayer({
          id: 'dispatch-route-line',
          type: 'line',
          source: 'dispatch-route',
          layout: { 'line-cap': 'round', 'line-join': 'round' },
          paint: { 'line-color': '#0F766E', 'line-width': 4 },
        });

        const markerEl = document.createElement('div');
        markerEl.style.cssText =
          'width:28px;height:28px;border-radius:9999px;background:#DC2626;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;border:2.5px solid #fff;box-shadow:0 0 0 6px rgba(220,38,38,0.22);cursor:grab;';
        markerEl.textContent = '!';

        const marker = new Marker({
          element: markerEl,
          draggable: interactiveSelection,
          anchor: 'center',
        })
          .setLngLat(center)
          .addTo(map);

        marker.on('dragend', () => {
          const lngLat = marker.getLngLat();
          onLocationChange?.({
            label: `Custom Mumbai Pin (${lngLat.lat.toFixed(4)}, ${lngLat.lng.toFixed(4)})`,
            area: 'Custom Pin',
            coordinates: [lngLat.lng, lngLat.lat],
          });
        });

        incidentMarkerRef.current = marker;
        setMapReady(true);
      });

      if (interactiveSelection) {
        map.on('click', (e) => {
          onLocationChange?.({
            label: `Selected Mumbai Pin (${e.lngLat.lat.toFixed(4)}, ${e.lngLat.lng.toFixed(4)})`,
            area: 'Selected Pin',
            coordinates: [e.lngLat.lng, e.lngLat.lat],
          });
        });
      }
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMapFallback(true);
    }

    return () => {
      incidentMarkerRef.current?.remove();
      ambulanceMarkerRef.current?.remove();
      incidentMarkerRef.current = null;
      ambulanceMarkerRef.current = null;
      if (map) map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedTheme, interactiveSelection]);

  // Sync marker position and dispatch route preview
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !location?.coordinates) return;

    incidentMarkerRef.current?.setLngLat(location.coordinates);
    map.easeTo({ center: location.coordinates, duration: 350 });

    const routeSource = map.getSource('dispatch-route');
    if (routeSource) {
      if (ambulanceCoords) {
        routeSource.setData({
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [ambulanceCoords, location.coordinates],
          },
        });
        if (!ambulanceMarkerRef.current) {
          const ambEl = document.createElement('div');
          ambEl.style.cssText =
            'width:26px;height:22px;border-radius:6px;background:#16A34A;color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;box-shadow:0 2px 6px rgba(15,23,42,0.28);';
          ambEl.textContent = 'A';
          ambulanceMarkerRef.current = new Marker({ element: ambEl, anchor: 'center' })
            .setLngLat(ambulanceCoords)
            .addTo(map);
        } else {
          ambulanceMarkerRef.current.setLngLat(ambulanceCoords);
        }
      } else {
        routeSource.setData({
          type: 'Feature',
          geometry: { type: 'LineString', coordinates: [] },
        });
        ambulanceMarkerRef.current?.remove();
        ambulanceMarkerRef.current = null;
      }
    }
  }, [ambulanceCoords, location?.coordinates, mapReady]);

  const handleSelectPreset = (preset) => {
    setSearchText(null);
    setShowDropdown(false);
    onLocationChange?.({
      label: preset.label,
      area: preset.area,
      coordinates: [...preset.coordinates],
    });
  };

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] space-y-3">
      <div className="flex items-start gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
          <MapPin size={16} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-[length:var(--text-component-title)] font-semibold text-[var(--color-text)]">
            Incident Location
          </h3>
          <p className="text-[length:var(--text-caption)] text-[var(--color-text-secondary)]">
            {interactiveSelection
              ? 'Search a Mumbai/MMR location, click map, or drag the red pin.'
              : 'Select or confirm the simulated emergency location.'}
          </p>
        </div>
      </div>

      {/* Searchable Mumbai/MMR Location Input */}
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Search
            size={15}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
          />
          <input
            type="text"
            aria-label="Search Mumbai incident location"
            value={query}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setSearchText(null)}
            onChange={(e) => {
              setSearchText(e.target.value);
              setShowDropdown(true);
            }}
            placeholder="Search Bandra, Andheri, Dadar..."
            className="min-h-[var(--touch-target-min)] w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-9 pr-3 text-[length:var(--text-small)] text-[var(--color-text)]"
          />
          {showDropdown && filteredLocations.length > 0 && (
            <ul
              role="listbox"
              aria-label="Mumbai predefined locations"
              className="absolute left-0 right-0 top-full z-20 mt-1 max-h-48 overflow-y-auto rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] py-1 shadow-[var(--shadow-md)]"
            >
              {filteredLocations.map((loc) => (
                <li key={loc.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectPreset(loc)}
                    className="w-full px-3 py-2 text-left text-[length:var(--text-small)] text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
                  >
                    {loc.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <IconButton
          label="Recenter on incident location"
          onClick={() => {
            if (location?.coordinates) {
              mapRef.current?.flyTo({ center: location.coordinates, zoom: 12.6, duration: 350 });
            }
          }}
          icon={<LocateFixed size={17} aria-hidden="true" />}
        />
      </div>

      {/* Map Container */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
        {mapFallback ? (
          <div
            data-testid="intake-map-fallback"
            className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[length:var(--text-small)] text-[var(--color-text-secondary)]"
          >
            <p className="font-semibold text-[var(--color-text)]">{location?.area || 'Mumbai'}</p>
            <p className="mt-1 text-[length:var(--text-caption)]">
              Coordinates: {location?.coordinates?.[1]?.toFixed(4)},{' '}
              {location?.coordinates?.[0]?.toFixed(4)}
            </p>
          </div>
        ) : (
          <div
            ref={containerRef}
            data-testid="intake-location-map"
            className="h-full w-full"
            aria-label="Incident location map"
          />
        )}

        <div className="absolute bottom-2.5 right-2.5 z-10 flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 shadow-xs">
          <button
            type="button"
            aria-label="Zoom in incident map"
            onClick={() => mapRef.current?.zoomIn({ duration: 200 })}
            className="flex h-7 w-7 items-center justify-center border-b border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
          >
            <Plus size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Zoom out incident map"
            onClick={() => mapRef.current?.zoomOut({ duration: 200 })}
            className="flex h-7 w-7 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface-secondary)] cursor-pointer"
          >
            <Minus size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
