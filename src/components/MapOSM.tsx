import { useEffect, useRef } from 'react'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import 'leaflet/dist/leaflet.css'

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

interface MapOSMProps {
  lat: number
  lon: number
  label: string
  zoom?: number
}

export function MapOSM({ lat, lon, label, zoom = 12 }: MapOSMProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markerRef = useRef<L.Marker | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (!mapRef.current) {
      mapRef.current = L.map(container, {
        scrollWheelZoom: false,
        zoomControl: true,
      }).setView([lat, lon], zoom)

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>',
      }).addTo(mapRef.current)
    } else {
      mapRef.current.setView([lat, lon], zoom)
    }

    markerRef.current?.remove()

    const popup = document.createElement('div')
    popup.textContent = label
    const marker = L.marker([lat, lon]).bindPopup(popup).addTo(mapRef.current)
    markerRef.current = marker

    return () => {
      marker.remove()
      if (markerRef.current === marker) markerRef.current = null
    }
  }, [lat, lon, label, zoom])

  useEffect(
    () => () => {
      mapRef.current?.remove()
      mapRef.current = null
      markerRef.current = null
    },
    [],
  )

  return <div ref={containerRef} className="map-osm" role="img" aria-label={label} />
}
