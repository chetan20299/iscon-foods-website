import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, waMessages } from '../data/content'
import { waLink } from '../lib'
import { Logo, LogoMark } from './Art'
import { WhatsAppIcon } from './Ui'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${solid ? 'bg-forest-deep/95 shadow-lg shadow-black/10 backdrop-blur' : 'bg-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded focus:bg-saffron focus:px-4 focus:py-2 focus:text-forest-deep">
        Skip to content
      </a>
      <nav className="container-x flex h-[4.5rem] items-center justify-between gap-4" aria-label="Main">
        <a href="#home" aria-label="ISCON PANIPURI home" className="shrink-0">
          <Logo light className="h-14 w-auto" />
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {nav.slice(1).map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="rounded-full px-3 py-2 text-sm font-medium text-ivory/85 transition hover:bg-white/10 hover:text-ivory">
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us" className="grid h-11 w-11 place-items-center rounded-full text-ivory transition hover:bg-white/10">
            <WhatsAppIcon />
          </a>
          <a href="#franchise-form" className="btn-primary hidden min-h-11 px-5 sm:inline-flex">
            Apply for Franchise
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-ivory hover:bg-white/10 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-forest-deep xl:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="container-x flex flex-col py-6">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-display text-2xl font-bold text-ivory">
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x flex flex-col gap-3 pb-10">
              <a href="#franchise-form" onClick={() => setOpen(false)} className="btn-primary">
                Apply for Franchise
              </a>
              <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f9e55] text-white">
                <WhatsAppIcon /> WhatsApp +91 99980 50731
              </a>
              <div className="mt-6 flex items-center gap-3 text-ivory/60">
                <LogoMark className="h-8 w-8" /> <span className="text-sm">Street Food, Elevated to a Premium Experience.</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
