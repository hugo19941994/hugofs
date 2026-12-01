import { useEffect, useRef, useState } from 'react'
import { LngLatBounds, Map as MapLibreMap, setWorkerUrl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

// MapLibre locates its worker next to its own module file, which no longer exists
// once Vite bundles it. Emit the worker as an asset and point MapLibre at it.
setWorkerUrl(workerUrl)

type Point = { lat: number; lon: number }

// Free CARTO dark basemap (no API key), close to the old custom Google Maps style
const STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'

/** Static (non-interactive) map with a heatmap of where an album's photos were taken. */
export function PhotoMap({ points, center }: { points: Point[]; center: Point }) {
  const container = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!container.current) return

    const map = new MapLibreMap({
      container: container.current,
      style: STYLE,
      center: [center.lon, center.lat],
      zoom: 4,
      interactive: false,
      // OpenStreetMap/CARTO attribution is shown once at the bottom of the photos page
      attributionControl: false,
    })

    map.on('load', () => {
      map.addSource('photos', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: points.map(p => ({
            type: 'Feature',
            properties: {},
            geometry: { type: 'Point', coordinates: [p.lon, p.lat] },
          })),
        },
      })
      map.addLayer({
        id: 'photos-heat',
        type: 'heatmap',
        source: 'photos',
        paint: { 'heatmap-radius': 18, 'heatmap-opacity': 0.85 },
      })

      if (points.length > 1) {
        const bounds = new LngLatBounds()
        points.forEach(p => bounds.extend([p.lon, p.lat]))
        map.fitBounds(bounds, { padding: 40, maxZoom: 9, animate: false })
      }

      // Fade in once every tile and the heatmap have rendered
      map.once('idle', () => setReady(true))
    })

    return () => map.remove()
  }, [points, center])

  // The fade lives on a wrapper: MapLibre adds its own classes to the container
  // (position: relative, overflow: hidden), and a re-render that changed the
  // container's className would wipe them and fling the canvas to the page corner.
  return (
    <div
      className={`relative h-full w-full overflow-hidden transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
    >
      <div ref={container} className="h-full w-full" aria-label="Map of where these photos were taken" role="img" />
    </div>
  )
}
