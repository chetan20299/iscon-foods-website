import { motion } from 'framer-motion'
import { useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from 'react'
import { ImageOff } from 'lucide-react'
import { waLink } from '../lib'
import { waMessages } from '../data/content'

/** One subtle reveal used for section headings only (kept sparse on purpose). */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ title, lede, light = false }: { title: string; lede?: string; light?: boolean }) {
  return (
    <Reveal>
      <h2 className={`h2 max-w-3xl ${light ? 'text-ivory' : 'text-forest'}`}>{title}</h2>
      {lede && <p className={`lede ${light ? 'text-ivory/75' : ''}`}>{lede}</p>}
    </Reveal>
  )
}

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1a8.2 8.2 0 0 1-4.1-3.6c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.7-.4ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
    </svg>
  )
}

export function WhatsAppButton({ message, label = 'Chat on WhatsApp', className = 'btn bg-[#1f9e55] text-white hover:bg-[#178748]' }: { message: string; label?: string; className?: string }) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={className}>
      <WhatsAppIcon /> {label}
    </a>
  )
}

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(waMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ISCON PANIPURI on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f9e55] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}

/** Shown wherever a value is intentionally not yet supplied by the business. */
export function Placeholder({ children = 'Shared on enquiry' }: { children?: ReactNode }) {
  return <span className="rounded-md border border-dashed border-saffron-dark/50 bg-saffron/10 px-2 py-0.5 text-sm font-medium text-saffron-dark">{children}</span>
}

/** Brand loading indicator: a puri with a saffron arc circling it. */
export function Spinner({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth="2.5" />
      <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" fill="none" stroke="#f2951b" strokeWidth="2.5" strokeLinecap="round" className="origin-center animate-spin" />
      <circle cx="12" cy="12" r="4" fill="#f2951b" className="spinner-dot" />
    </svg>
  )
}

/**
 * Image with a shimmer skeleton while loading, a soft fade-in when ready,
 * and a quiet fallback if the file is missing. Lazy-loads by default.
 */
export function Img({ className = '', fallback, ...props }: ImgHTMLAttributes<HTMLImageElement> & { fallback?: ReactNode }) {
  const ref = useRef<HTMLImageElement>(null)
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading')
  // Cached images can finish before React attaches onLoad.
  useEffect(() => {
    const img = ref.current
    if (img?.complete) setState(img.naturalWidth ? 'loaded' : 'error')
  }, [props.src])

  if (state === 'error')
    return (
      fallback ?? (
        <span className={`${className} grid place-items-center bg-forest/[0.06] text-forest/40`} role="img" aria-label={props.alt || undefined}>
          <ImageOff className="h-6 w-6" aria-hidden="true" />
        </span>
      )
    )
  return (
    <img
      ref={ref}
      loading="lazy"
      decoding="async"
      {...props}
      onLoad={() => setState('loaded')}
      onError={() => setState('error')}
      className={`${className} ${state === 'loading' ? 'skeleton' : 'img-in'}`}
    />
  )
}
