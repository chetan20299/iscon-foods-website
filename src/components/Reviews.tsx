import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, ChevronLeft, ChevronRight, MessageSquareHeart, Star } from 'lucide-react'
import { locations, reviews } from '../data/content'
import { EnquiryForm } from './Forms'
import { Img, SectionHead } from './Ui'

// Only reviews an admin has approved are ever shown.
const published = reviews.filter((r) => r.approved).sort((a, b) => a.order - b.order)
const locName = (id: string | null) => locations.find((l) => l.id === id)?.name

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`h-5 w-5 ${i <= n ? 'fill-saffron text-saffron' : 'text-charcoal/20'}`} aria-hidden="true" />
      ))}
    </span>
  )
}

function Carousel() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = published.length
  useEffect(() => {
    if (paused || n < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((x) => (x + 1) % n), 7000)
    return () => clearInterval(t)
  }, [paused, n])
  const r = published[i]

  return (
    <div className="mt-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="relative min-h-[18rem] overflow-hidden rounded-3xl bg-white p-8 ring-1 ring-charcoal/[0.08] sm:p-12" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure key={r.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
            <Stars n={r.rating} />
            <blockquote className="mt-5 max-w-3xl font-display text-xl leading-snug font-semibold text-forest sm:text-2xl">“{r.text}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              {r.photo && <Img src={r.photo} alt="" className="h-12 w-12 rounded-full object-cover" />}
              <span>
                <span className="flex items-center gap-1.5 font-semibold">
                  {r.name} {r.verified && <BadgeCheck className="h-5 w-5 text-forest" aria-label="Verified customer" />}
                </span>
                <span className="text-sm text-charcoal/60">
                  {new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  {locName(r.locationId) && `, ${locName(r.locationId)}`}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {n > 1 && (
        <div className="mt-5 flex items-center gap-3">
          <button type="button" aria-label="Previous review" onClick={() => setI((i - 1 + n) % n)} className="grid h-11 w-11 place-items-center rounded-full bg-forest text-ivory">
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Next review" onClick={() => setI((i + 1) % n)} className="grid h-11 w-11 place-items-center rounded-full bg-forest text-ivory">
            <ChevronRight />
          </button>
          <span className="text-sm text-charcoal/60">
            {i + 1} of {n}
          </span>
        </div>
      )}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="section">
      <div className="container-x">
        <SectionHead title="What our customers say" lede="Every review shown here comes from a real customer and is published only with their permission." />
        {published.length ? (
          <Carousel />
        ) : (
          <div className="mt-12 flex items-start gap-4 rounded-3xl bg-forest/[0.06] p-7">
            <MessageSquareHeart className="h-8 w-8 shrink-0 text-saffron-dark" aria-hidden="true" />
            <p className="text-charcoal/80">We are collecting our first customer reviews. Tried ISCON PANIPURI? Your feedback below helps us improve, and with your permission it may appear here.</p>
          </div>
        )}

        <div id="feedback" className="mt-16 grid scroll-mt-24 gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <div>
            <h3 className="font-display text-3xl font-extrabold text-forest">Tell us how we did.</h3>
            <p className="mt-3 text-charcoal/75">Your feedback goes straight to our team. We read every response.</p>
          </div>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-charcoal/[0.08] sm:p-10">
            <EnquiryForm type="feedback" />
          </div>
        </div>
      </div>
    </section>
  )
}
