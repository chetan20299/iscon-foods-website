import { useState } from 'react'
import { Instagram as InstagramIcon, Mail, MapPin } from 'lucide-react'
import { brand, contact, locations, social, waMessages } from '../data/content'
import { activeSorted, waLink } from '../lib'
import type { FormType } from '../lib'
import { EnquiryForm, formConfigs } from './Forms'
import { LogoMark } from './Art'
import { SectionHead, WhatsAppButton, WhatsAppIcon } from './Ui'

export function Instagram() {
  return (
    <section id="instagram" className="bg-saffron py-16 text-forest-deep sm:py-20">
      <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex items-center gap-5">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-forest-deep text-saffron">
            <InstagramIcon className="h-8 w-8" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Follow the carts on Instagram</h2>
            <p className="mt-1 max-w-xl text-forest-deep/80">Launch updates, behind-the-scenes preparation, new carts and moments from our customers.</p>
          </div>
        </div>
        {social.instagram ? (
          <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="btn-dark shrink-0">
            <InstagramIcon className="h-5 w-5" /> {social.instagramHandle ?? 'Follow us'}
          </a>
        ) : (
          <span className="shrink-0 rounded-full border-2 border-dashed border-forest-deep/40 px-6 py-3 font-semibold">Instagram page coming soon</span>
        )}
      </div>
    </section>
  )
}

const tabs: FormType[] = ['general', 'location', 'franchise']

export function Contact() {
  const [tab, setTab] = useState<FormType>('general')
  const live = activeSorted(locations)

  return (
    <section id="contact" className="section bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHead title="Talk to us" lede={brand.intro} />
          <ul className="mt-10 space-y-5">
            <li>
              <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 font-semibold text-forest">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1f9e55] text-white">
                  <WhatsAppIcon />
                </span>
                {contact.whatsappDisplay}
              </a>
            </li>
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-4 font-semibold text-forest">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-ivory">
                    <Mail className="h-5 w-5" />
                  </span>
                  {contact.email}
                </a>
              </li>
            )}
            {social.instagram && (
              <li>
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 font-semibold text-forest">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-saffron text-forest-deep">
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  {social.instagramHandle ?? 'Instagram'}
                </a>
              </li>
            )}
            <li className="flex items-start gap-4 text-charcoal/80">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="pt-3">{live.length ? live.map((l) => `${l.name}, ${l.city}`).join('; ') : 'Locations will be listed as carts open.'}</span>
            </li>
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#franchise-form" className="btn-primary">Apply for Franchise</a>
            <WhatsAppButton message={waMessages.franchise} label="Franchise on WhatsApp" />
          </div>
          <div className="mt-12 hidden items-center gap-3 text-charcoal/50 lg:flex">
            <LogoMark className="h-8 w-8" /> <span className="text-sm">{brand.slogan}</span>
          </div>
        </div>

        <div className="rounded-3xl bg-ivory p-6 ring-1 ring-charcoal/[0.08] sm:p-10">
          <div role="tablist" aria-label="Enquiry type" className="mb-8 flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button key={t} role="tab" id={`tab-${t}`} aria-selected={tab === t} aria-controls={`panel-${t}`} type="button" onClick={() => setTab(t)} className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${tab === t ? 'bg-forest text-ivory' : 'bg-forest/[0.07] text-forest hover:bg-forest/15'}`}>
                {formConfigs[t].title}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
            <EnquiryForm key={tab} type={tab} />
          </div>
        </div>
      </div>
    </section>
  )
}
