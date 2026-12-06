import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { brand, contact, locations, cartModels } from './data/content'
import { activeSorted } from './lib'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Hygiene } from './components/About'
import Menu from './components/Menu'
import Carts from './components/Carts'
import Franchise from './components/Franchise'
import Locations from './components/Locations'
import Reviews from './components/Reviews'
import { Contact, Instagram } from './components/Contact'
import Faq from './components/Faq'
import Footer from './components/Footer'
import { WhatsAppFloat } from './components/Ui'

/** FoodEstablishment schema, generated only from verified, active locations. */
function useLocationSchema() {
  useEffect(() => {
    const live = activeSorted(locations)
    if (!live.length) return
    const site = import.meta.env.VITE_SITE_URL || location.origin
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.text = JSON.stringify(
      live.map((l) => ({
        '@context': 'https://schema.org',
        '@type': 'FoodEstablishment',
        name: l.name,
        servesCuisine: 'Indian street food',
        url: `${site}/#locations`,
        telephone: l.phone || contact.phone,
        address: { '@type': 'PostalAddress', streetAddress: l.address, addressLocality: l.city, addressRegion: l.state, postalCode: l.pin, addressCountry: 'IN' },
        geo: { '@type': 'GeoCoordinates', latitude: l.lat, longitude: l.lng },
        brand: { '@type': 'Brand', name: brand.name },
        description: cartModels.find((c) => c.id === l.cartModelId)?.description,
      })),
    )
    document.head.append(s)
    return () => s.remove()
  }, [])
}

export default function App() {
  useLocationSchema()
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Hygiene />
        <Menu />
        <Carts />
        <Franchise />
        <Locations />
        <Reviews />
        <Instagram />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </MotionConfig>
  )
}
