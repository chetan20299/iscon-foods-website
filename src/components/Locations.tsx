import { useEffect, useMemo, useRef, useState } from 'react'
import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { cartModels, locations, waMessages, type Location } from '../data/content'
import { activeSorted, waLink } from '../lib'
import { Img, SectionHead, Spinner, WhatsAppButton, WhatsAppIcon } from './Ui'

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    google?: any
    __gmInit?: () => void
  }
}

const KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined
const active = activeSorted(locations)
const modelName = (id: string) => cartModels.find((c) => c.id === id)?.name ?? id
const directions = (l: Location) => `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

let mapsPromise: Promise<void> | null = null
function loadMaps(key: string) {
  if (window.google?.maps) return Promise.resolve()
  mapsPromise ??= new Promise<void>((resolve, reject) => {
    window.__gmInit = resolve
    const s = document.createElement('script')
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=__gmInit`
    s.async = true
    s.onerror = () => reject(new Error('Google Maps failed to load'))
    document.head.append(s)
  })
  return mapsPromise
}

function MapView({ list }: { list: Location[] }) {
  const el = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)
  const markers = useRef<any[]>([])
  const [failed, setFailed] = useState(false)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)

  // Load the Maps script only once the map scrolls near the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { rootMargin: '300px' })
    if (el.current) io.observe(el.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || !KEY) return
    let cancelled = false
    loadMaps(KEY)
      .then(() => {
        if (cancelled || !el.current) return
        const g = window.google.maps
        map.current ??= new g.Map(el.current, { center: { lat: 22.5, lng: 78.9 }, zoom: 5, mapTypeControl: false, streetViewControl: false })
        const info = new g.InfoWindow()
        markers.current.forEach((m) => m.setMap(null))
        const bounds = new g.LatLngBounds()
        markers.current = list.map((l) => {
          const m = new g.Marker({ position: { lat: l.lat, lng: l.lng }, map: map.current, title: l.name })
          bounds.extend(m.getPosition())
          m.addListener('click', () => {
            info.setContent(
              `<div style="font-family:Figtree,sans-serif;max-width:240px;line-height:1.4">
                <strong style="font-size:15px">${esc(l.name)}</strong>
                <p style="margin:6px 0">${esc(`${l.address}, ${l.city}, ${l.state} ${l.pin}`)}</p>
                <p style="margin:6px 0">${esc(l.hours)}</p>
                <a href="${directions(l)}" target="_blank" rel="noopener" style="color:#0e3b2c;font-weight:600">Get directions</a> ·
                <a href="${waLink(`${waMessages.locations} (${l.name})`)}" target="_blank" rel="noopener" style="color:#1f9e55;font-weight:600">WhatsApp</a>
              </div>`,
            )
            info.open({ map: map.current, anchor: m })
          })
          return m
        })
        if (list.length === 1) {
          map.current.setCenter(bounds.getCenter())
          map.current.setZoom(15)
        } else if (list.length) map.current.fitBounds(bounds, 60)
        g.event.addListenerOnce(map.current, 'tilesloaded', () => setReady(true))
      })
      .catch(() => setFailed(true))
    return () => {
      cancelled = true
    }
  }, [visible, list])

  if (!KEY || failed) return null
  return (
    <div className="relative h-[22rem] overflow-hidden rounded-3xl sm:h-[30rem]">
      <div ref={el} className="h-full w-full bg-forest/10" role="region" aria-label="Map of ISCON PANIPURI locations" />
      {!ready && (
        <div className="skeleton absolute inset-0 grid place-items-center" role="status">
          <span className="flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-forest shadow">
            <Spinner /> Loading map…
          </span>
        </div>
      )}
    </div>
  )
}

export default function Locations() {
  const [f, setF] = useState({ state: '', city: '', model: '' })
  const list = useMemo(() => active.filter((l) => (!f.state || l.state === f.state) && (!f.city || l.city === f.city) && (!f.model || l.cartModelId === f.model)), [f])
  const uniq = (xs: string[]) => [...new Set(xs)].sort()

  return (
    <section id="locations" className="section bg-white">
      <div className="container-x">
        <SectionHead title="Find an ISCON PANIPURI cart" lede="Every location listed here is a verified, operating ISCON PANIPURI cart." />

        {active.length === 0 ? (
          <div className="mt-12 grid gap-8 rounded-3xl bg-forest p-8 text-ivory sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <MapPin className="h-10 w-10 text-saffron" aria-hidden="true" />
              <h3 className="mt-4 font-display text-3xl font-extrabold">Our first locations are being set up.</h3>
              <p className="mt-3 max-w-xl text-ivory/75">Verified cart addresses, hours and directions will appear here on a live map as each outlet opens. Message us to find the nearest cart today.</p>
            </div>
            <div className="flex flex-col gap-3">
              <WhatsAppButton message={waMessages.locations} label="Ask for the nearest cart" />
              <a href="#contact" className="btn-ghost text-ivory">Suggest a location for a cart</a>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {(
                [
                  ['state', 'State', uniq(active.map((l) => l.state))],
                  ['city', 'City', uniq(active.filter((l) => !f.state || l.state === f.state).map((l) => l.city))],
                  ['model', 'Cart model', uniq(active.map((l) => l.cartModelId))],
                ] as const
              ).map(([k, label, opts]) => (
                <label key={k} className="label">
                  {label}
                  <select className="field" value={f[k]} onChange={(e) => setF((p) => ({ ...p, [k]: e.target.value, ...(k === 'state' ? { city: '' } : {}) }))}>
                    <option value="">All</option>
                    {opts.map((o) => (
                      <option key={o} value={o}>
                        {k === 'model' ? modelName(o) : o}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
              <MapView list={list} />
              <ul className="space-y-4 lg:max-h-[30rem] lg:overflow-y-auto lg:pr-2">
                {list.length === 0 && <li className="text-charcoal/70">No locations match these filters.</li>}
                {list.map((l) => (
                  <li key={l.id} className="rounded-2xl bg-ivory p-5 ring-1 ring-charcoal/[0.08]">
                    {l.photos[0] && <Img src={l.photos[0]} alt={`${l.name} cart`} className="mb-4 aspect-video w-full rounded-xl object-cover" />}
                    <h3 className="font-display text-lg font-bold text-forest">{l.name}</h3>
                    <p className="mt-1 text-sm text-charcoal/75">
                      {l.address}, {l.city}, {l.state} {l.pin}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-saffron-dark" aria-hidden="true" /> {l.hours}
                    </p>
                    <p className="mt-1 text-sm text-charcoal/70">{modelName(l.cartModelId)}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a href={directions(l)} target="_blank" rel="noopener noreferrer" className="btn-dark min-h-10 px-4 py-2 text-sm">
                        <Navigation className="h-4 w-4" /> Get directions
                      </a>
                      <a href={waLink(`${waMessages.locations} (${l.name})`)} target="_blank" rel="noopener noreferrer" className="btn min-h-10 bg-[#1f9e55] px-4 py-2 text-sm text-white">
                        <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                      </a>
                      <a href={`tel:${l.phone}`} className="btn min-h-10 px-4 py-2 text-sm text-forest ring-1 ring-forest/30">
                        <Phone className="h-4 w-4" /> Call
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
