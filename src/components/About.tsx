import { motion } from 'framer-motion'
import { Check, X, ArrowRight, ArrowDown } from 'lucide-react'
import { about, brand, hygiene } from '../data/content'
import { Reveal, SectionHead } from './Ui'

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHead title="Same taste. A cleaner, more organized way to serve it." lede={about.whyWeStarted} />

        {/* before / after comparison */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Reveal className="rounded-3xl border border-charcoal/10 bg-white p-7 sm:p-9">
            <h3 className="font-display text-2xl font-bold text-charcoal">What usually goes wrong</h3>
            <ul className="mt-5 space-y-3">
              {about.problems.map((p) => (
                <li key={p} className="flex gap-3 text-charcoal/80">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-forest p-7 text-ivory sm:p-9">
            <h3 className="font-display text-2xl font-bold">How ISCON PANIPURI does it</h3>
            <ul className="mt-5 space-y-3">
              {about.approach.map((p) => (
                <li key={p} className="flex gap-3 text-ivory/90">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* transformation journey: a real sequence, so it is numbered */}
        <ol className="mt-16 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {about.journey.map((j, i) => (
            <li key={j.title} className="contents">
              <Reveal delay={i * 0.12} className={`rounded-3xl p-7 ${i === 2 ? 'bg-saffron text-forest-deep' : 'bg-forest/[0.06]'}`}>
                <span className="font-display text-sm font-bold opacity-60">Stage {i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-bold">{j.title}</h3>
                <p className="mt-2 text-[0.95rem] opacity-80">{j.body}</p>
              </Reveal>
              {i < 2 && (
                <span className="grid place-items-center text-saffron-dark" aria-hidden="true">
                  <ArrowRight className="hidden h-7 w-7 lg:block" />
                  <ArrowDown className="h-7 w-7 lg:hidden" />
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          <div>
            <h3 className="font-display text-xl font-bold text-forest">Our mission</h3>
            <p className="mt-2 text-charcoal/75">{brand.mission}</p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-forest">Our vision</h3>
            <p className="mt-2 text-charcoal/75">{brand.vision}</p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-forest">Where we are going</h3>
            <p className="mt-2 text-charcoal/75">{about.franchiseVision}</p>
          </div>
        </div>
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Our values">
          {brand.values.map((v) => (
            <li key={v} className="rounded-full border border-forest/20 px-4 py-2 text-sm font-medium text-forest">
              {v}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Hygiene checklist: every standard is followed on every cart, so all are ticked. */
export function Hygiene() {
  const C = 2 * Math.PI * 52

  return (
    <section id="hygiene" className="section bg-forest text-ivory">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead light title="Our hygiene standards" lede="These are the routines every ISCON PANIPURI cart is built and trained around, followed every day." />
          <div className="mt-10 flex items-center gap-6">
            <svg viewBox="0 0 120 120" className="h-32 w-32 -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(251,245,233,.15)" strokeWidth="10" />
              <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#9bd3b4" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} whileInView={{ strokeDashoffset: 0 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }} />
            </svg>
            <div>
              <p className="font-display text-4xl font-extrabold">
                {hygiene.length}/{hygiene.length}
              </p>
              <p className="text-ivory/70">standards followed on every cart</p>
            </div>
          </div>
          <p className="mt-8 max-w-sm text-sm text-ivory/55">
            We describe our own practices here. ISCON PANIPURI does not claim third-party hygiene certification unless it is listed on this page.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {hygiene.map((h) => (
            <li key={h.title} className="flex h-full gap-4 rounded-2xl border border-mint bg-mint/15 p-5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mint text-forest-deep" aria-hidden="true">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <span>
                <span className="block font-semibold">{h.title}</span>
                <span className="mt-1 block text-sm text-ivory/70">{h.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
