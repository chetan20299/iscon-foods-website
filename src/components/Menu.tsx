import { useState } from 'react'
import { menu, type MenuItem } from '../data/content'
import { activeSorted } from '../lib'
import { PuriGlyph } from './Art'
import { Img, SectionHead } from './Ui'

const tint: Record<MenuItem['category'], string> = { Panipuri: '#9bd3b4', Pani: '#6fbf8e' }

export default function Menu() {
  const items = activeSorted(menu)
  const categories = ['All', ...new Set(items.map((i) => i.category))]
  const [cat, setCat] = useState('All')
  const shown = cat === 'All' ? items : items.filter((i) => i.category === cat)

  return (
    <section id="menu" className="section">
      <div className="container-x">
        <SectionHead title="Our menu" lede="Made fresh on every cart to the same recipe. Pick your puri, choose your pani." />

        <div role="group" aria-label="Filter menu by category" className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${cat === c ? 'bg-forest text-ivory' : 'bg-forest/[0.07] text-forest hover:bg-forest/15'}`}>
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((m) => (
            <li key={m.id} className={`flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-charcoal/[0.08] ${m.available ? '' : 'opacity-60'}`}>
              <div className="relative aspect-[16/9] bg-ivory sm:aspect-[4/3]">
                {m.image ? (
                  <Img src={m.image} alt={m.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full p-6 sm:p-10">
                    <PuriGlyph pani={tint[m.category]} />
                  </div>
                )}
                {m.featured && <span className="absolute top-4 left-4 rounded-full bg-saffron px-3 py-1 text-xs font-bold text-forest-deep">Featured</span>}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-medium text-saffron-dark">{m.category}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-forest">{m.name}</h3>
                <p className="mt-2 flex-1 text-charcoal/70">{m.description}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-charcoal/10 pt-4 text-sm">
                  <span className="font-semibold text-charcoal">{m.price ?? 'Price at the cart'}</span>
                  <span className={m.available ? 'text-forest' : 'text-red-700'}>{m.available ? 'Available' : 'Currently unavailable'}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
