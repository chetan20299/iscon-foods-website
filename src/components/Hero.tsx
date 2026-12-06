import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { MapPin, Store, Handshake } from 'lucide-react'
import { brand } from '../data/content'
import { PuriScene } from './Art'

const words = "India's Street Food Deserves a Better Experience.".split(' ')

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest-deep pt-24 pb-16 text-ivory">
      {/* slow drifting gradient + jali-style dot texture */}
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#fbf5e9_1px,transparent_1.5px)] [background-size:22px_22px]" />

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        <div>
          <h1 className="font-display text-[2.6rem] leading-[0.98] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[4.6rem]">
            {words.map((w, i) => (
              <motion.span
                key={i}
                className="mr-[0.22em] inline-block"
                initial={{ opacity: 0, y: reduce ? 0 : '0.4em' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80 sm:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.6 }}
          >
            We bring India's favourite street food to life through hygienic preparation, modern cart designs, standardized operations, and a premium customer experience.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.5 }}
          >
            <a href="#franchise" className="btn-primary">
              <Handshake className="h-5 w-5" /> Become a Franchise Partner
            </a>
            <a href="#carts" className="btn-ghost text-ivory">
              <Store className="h-5 w-5" /> Explore Our Cart Models
            </a>
            <a href="#locations" className="btn text-ivory/85 underline-offset-4 hover:underline">
              <MapPin className="h-5 w-5" /> Find Our Location
            </a>
          </motion.div>
          <p className="mt-10 max-w-md border-l-2 border-saffron pl-4 text-sm text-ivory/65">{brand.statement}</p>
        </div>

        <motion.div style={{ y: artY }} className="mx-auto w-full max-w-[26rem] lg:max-w-[30rem]">
          <PuriScene />
        </motion.div>
      </div>
    </section>
  )
}
