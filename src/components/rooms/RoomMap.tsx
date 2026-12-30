import { useEffect, useRef } from 'react'
import L from 'leaflet'

interface RoomMapProps {
  center: [number, number]
  zoom: number
}

export default function RoomMap({ center, zoom }: RoomMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const circleRef = useRef<L.Circle | null>(null)
  const markerRef = useRef<L.Marker | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || mapRef.current) return

    const map = L.map(el, {
      center,
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map)

    const circle = L.circle(center, {
      radius: 1400,
      color: '#222222',
      weight: 1.5,
      opacity: 0.35,
      fillColor: '#222222',
      fillOpacity: 0.14,
    }).addTo(map)

    const pinIcon = L.divIcon({
      className: 'airbnb-home-pin',
      html: `<div style="width:44px;height:44px;border-radius:9999px;background:#222222;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,0.25);border:2px solid #fff;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5Z" />
        </svg>
      </div>`,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    })

    const marker = L.marker(center, { icon: pinIcon }).addTo(map)

    mapRef.current = map
    circleRef.current = circle
    markerRef.current = marker

    return () => {
      map.remove()
      mapRef.current = null
      circleRef.current = null
      markerRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const targetZoom = Math.max(
      11,
      Math.min(16, Math.round(13 + (zoom - 1) * 6)),
    )
    map.setView(center, targetZoom, { animate: true })
    circleRef.current?.setLatLng(center)
    markerRef.current?.setLatLng(center)
  }, [center, zoom])

  return <div ref={containerRef} className="h-full w-full" />
}
