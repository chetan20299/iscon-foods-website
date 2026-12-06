import { motion } from 'framer-motion'
import { franchise, waMessages } from '../data/content'
import { EnquiryForm } from './Forms'
import { Placeholder, Reveal, SectionHead, WhatsAppButton } from './Ui'

const termLabels: Record<keyof typeof franchise.terms, string> = {
  cartCost: 'Cart price',
  productRates: 'Product supply rates',
  totalInvestment: 'Estimated starting investment',
  agreementTerm: 'Agreement term',
}

export default function Franchise() {
  return (
    <section id="franchise" className="section bg-ivory">
      <div className="container-x">
        <SectionHead title={franchise.heading} lede={franchise.intro} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {franchise.topics.map((t) => (
              <div key={t.title} className="border-t-2 border-forest/15 pt-5">
                <dt className="font-display text-lg font-bold text-forest">{t.title}</dt>
                <dd className="mt-2 text-charcoal/75">{t.body}</dd>
              </div>
            ))}
          </dl>

          <aside className="self-start rounded-3xl bg-white p-7 ring-1 ring-charcoal/[0.08] lg:sticky lg:top-28">
            <h3 className="font-display text-xl font-bold text-forest">Investment at a glance</h3>
            <p className="mt-2 text-sm text-charcoal/65">Final figures are shared in writing during your first discussion.</p>
            <dl className="mt-5 divide-y divide-charcoal/10">
              {(Object.keys(termLabels) as (keyof typeof termLabels)[]).map((k) => (
                <div key={k} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <dt className="text-charcoal/80">{termLabels[k]}</dt>
                  <dd className="font-semibold">{franchise.terms[k] ?? <Placeholder />}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 rounded-xl bg-forest/[0.06] p-4 text-sm text-charcoal/75">
              ISCON PANIPURI does not guarantee profits, earnings or return on investment. Results depend on location, operations and market conditions.
            </p>
          </aside>
        </div>

        {/* process: a real sequence, numbered */}
        <div className="mt-24">
          <Reveal>
            <h3 className="font-display text-3xl font-extrabold text-forest sm:text-4xl">From enquiry to launch</h3>
          </Reveal>
          <ol className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {franchise.steps.map((s, i) => (
              <motion.li
                key={s.title}
                className={`relative rounded-2xl p-5 ${i === franchise.steps.length - 1 ? 'bg-saffron text-forest-deep' : 'bg-forest text-ivory'}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
              >
                <span className="font-display text-4xl font-extrabold opacity-40">{i + 1}</span>
                <h4 className="mt-3 font-display text-lg leading-tight font-bold">{s.title}</h4>
                <p className="mt-2 text-sm opacity-80">{s.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* conversion block */}
        <div id="franchise-form" className="mt-24 grid scroll-mt-24 gap-10 rounded-[2rem] bg-white p-6 ring-1 ring-charcoal/[0.08] sm:p-10 lg:grid-cols-[0.7fr_1.3fr] lg:p-14">
          <div>
            <h3 className="font-display text-3xl font-extrabold text-forest sm:text-4xl">Start your franchise journey.</h3>
            <p className="mt-4 text-charcoal/75">Tell us a little about yourself and where you would like to open. Our team will call you to talk it through. There is no obligation.</p>
            <p className="mt-6 text-charcoal/75">Prefer to chat first?</p>
            <div className="mt-3">
              <WhatsAppButton message={waMessages.franchise} />
            </div>
          </div>
          <EnquiryForm type="franchise" />
        </div>
      </div>
    </section>
  )
}
