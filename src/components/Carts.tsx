import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Ruler, Wrench, Sparkles, Workflow, IndianRupee, ChevronLeft, ChevronRight, FileImage, ClipboardList } from 'lucide-react'
import { cartModels, waMessages, type CartModel } from '../data/content'
import { activeSorted } from '../lib'
import { CartArt } from './Art'
import { Img, Placeholder, SectionHead, WhatsAppButton } from './Ui'

export const activeCarts = activeSorted(cartModels)

function Gallery({ model }: { model: CartModel }) {
  const [i, setI] = useState(0)
  const art = <CartArt className="h-full w-full p-6" />
  if (!model.images.length) return art
  const n = model.images.length
  return (
    <div className="relative h-full">
      <Img key={model.images[i]} src={model.images[i]} alt={`${model.name}, photo ${i + 1} of ${n}`} className="h-full w-full object-cover" fallback={art} />
      {n > 1 && (
        <>
          <button type="button" aria-label="Previous photo" onClick={() => setI((i - 1 + n) % n)} className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-forest">
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => setI((i + 1) % n)} className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-forest">
            <ChevronRight />
          </button>
        </>
      )}
    </div>
  )
}

function Detail({ model, onClose }: { model: CartModel; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [onClose])

  const block = (Icon: typeof Ruler, title: string, body: ReactNode) => (
    <div>
      <h4 className="flex items-center gap-2 font-display text-lg font-bold text-forest">
        <Icon className="h-5 w-5 text-saffron-dark" aria-hidden="true" /> {title}
      </h4>
      <div className="mt-2 text-charcoal/75">{body}</div>
    </div>
  )

  return (
    <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-charcoal/60 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-ivory sm:rounded-3xl"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-forest/[0.06]">
          <Gallery model={model} />
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-forest shadow">
            <X />
          </button>
        </div>
        <div className="space-y-7 p-6 sm:p-9">
          <div>
            <p className="font-display text-sm font-bold text-saffron-dark">{model.number}</p>
            <h3 id="cart-title" className="mt-1 font-display text-3xl font-extrabold text-forest">{model.name}</h3>
            <p className="mt-3 text-charcoal/75">{model.description}</p>
          </div>
          <div className="grid gap-7 sm:grid-cols-2">
            {block(Sparkles, 'Features', <ul className="list-disc space-y-1 pl-5">{model.features.map((f) => <li key={f}>{f}</li>)}</ul>)}
            {block(Wrench, 'Equipment', <ul className="list-disc space-y-1 pl-5">{model.equipment.map((f) => <li key={f}>{f}</li>)}</ul>)}
          </div>
          {model.specs.length > 0 &&
            block(
              ClipboardList,
              'Specifications',
              <dl className="divide-y divide-charcoal/10 rounded-2xl bg-white px-4 ring-1 ring-charcoal/[0.08]">
                {model.specs.map((s) => (
                  <div key={s.label} className="grid gap-1 py-2.5 sm:grid-cols-[10rem_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold text-charcoal">{s.label}</dt>
                    <dd className="text-sm">{s.value}</dd>
                  </div>
                ))}
              </dl>,
            )}
          {model.specSheet &&
            block(
              FileImage,
              'Spec sheet',
              <a href={model.specSheet} target="_blank" rel="noopener" className="group mt-1 block overflow-hidden rounded-2xl ring-1 ring-charcoal/[0.08]">
                <Img src={model.specSheet} alt={`${model.name} spec sheet with dimensions, materials and lighting details`} width={1600} height={1600} className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
                <span className="block bg-white px-4 py-3 text-sm font-semibold text-forest">Open the full spec sheet</span>
              </a>,
            )}
          {block(Workflow, 'Operating concept', <p>{model.operatingConcept}</p>)}
          <div className="grid gap-7 sm:grid-cols-2">
            {block(Ruler, 'Space requirement', <p>{model.spaceRequirement}</p>)}
            {block(IndianRupee, 'Investment', model.investment ? <p>{model.investment}</p> : <Placeholder />)}
          </div>
          <div className="flex flex-col gap-3 border-t border-charcoal/10 pt-6 sm:flex-row">
            <a href="#franchise-form" onClick={onClose} className="btn-dark">Enquire about this model</a>
            <WhatsAppButton message={`${waMessages.carts} (${model.number} – ${model.name})`} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Carts() {
  const [selected, setSelected] = useState<CartModel | null>(null)

  return (
    <section id="carts" className="section bg-white">
      <div className="container-x">
        <SectionHead title="Our cart models" lede="Each model is a complete, standardized setup for one street food. We are starting with panipuri and adding more." />

        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {activeCarts.map((m) => (
            <li key={m.id} className="flex flex-col overflow-hidden rounded-3xl bg-ivory ring-1 ring-charcoal/[0.08]">
              <button type="button" onClick={() => setSelected(m)} className="group aspect-[16/10] overflow-hidden bg-forest/[0.06]" aria-label={`View details of ${m.name}`}>
                <div className="h-full transition-transform duration-500 group-hover:scale-[1.03]">
                  <Gallery model={m} />
                </div>
              </button>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-sm font-bold text-saffron-dark">{m.number}</span>
                  {m.franchiseAvailable && <span className="rounded-full bg-forest px-3 py-1 text-xs font-semibold text-ivory">Franchise available</span>}
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-forest sm:text-3xl">{m.name}</h3>
                <p className="mt-3 flex-1 text-charcoal/75">{m.description}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button type="button" onClick={() => setSelected(m)} className="btn-dark">View full details</button>
                  <WhatsAppButton message={`${waMessages.carts} (${m.number} – ${m.name})`} label="Enquire on WhatsApp" />
                </div>
              </div>
            </li>
          ))}
          <li className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-forest/20 p-8 text-forest/80">
            <h3 className="font-display text-2xl font-bold text-forest">More models are on the way</h3>
            <p className="mt-2">Carts for vada pav, dabeli, puff, dal pakwan and other Indian street foods are being developed. Franchise partners will be the first to hear.</p>
          </li>
        </ul>
      </div>

      <AnimatePresence>{selected && <Detail model={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  )
}
