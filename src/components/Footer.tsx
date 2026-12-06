import { brand, contact, legal, nav, social, waMessages } from '../data/content'
import { waLink } from '../lib'
import { activeCarts } from './Carts'
import { Logo } from './Art'

export default function Footer() {
  const h = 'font-display text-base font-bold text-ivory'
  const link = 'text-ivory/70 transition hover:text-saffron'
  return (
    <footer className="bg-forest-deep pt-16 pb-24 text-ivory sm:pb-10">
      <div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light className="h-16 w-auto" />
          <p className="mt-5 font-display text-lg font-semibold text-saffron">{brand.slogan}</p>
          <p className="mt-3 max-w-sm text-sm text-ivory/65">{brand.intro}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className={h}>Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={link}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={h}>Franchise</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#franchise-form" className={link}>Franchise enquiry</a></li>
            {activeCarts.map((c) => (
              <li key={c.id}><a href="#carts" className={link}>{c.name}</a></li>
            ))}
            <li><a href="#contact" className={link}>Location partnerships</a></li>
          </ul>
        </div>
        <div>
          <h2 className={h}>Contact</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp {contact.whatsappDisplay}</a></li>
            <li><a href={`tel:${contact.phone}`} className={link}>Call {contact.whatsappDisplay}</a></li>
            {contact.email && <li><a href={`mailto:${contact.email}`} className={link}>{contact.email}</a></li>}
            {social.instagram && <li><a href={social.instagram} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a></li>}
          </ul>
        </div>
      </div>
      <div className="container-x mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p className="flex gap-5">
          <a href={legal.privacyUrl} className={link}>Privacy Policy</a>
          <a href={legal.termsUrl} className={link}>Terms and Conditions</a>
        </p>
      </div>
    </footer>
  )
}
