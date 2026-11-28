import { PackageSearch } from 'lucide-react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { GearCard } from '../components/ProductCards'
import { Chip, EmptyState, PageHeader } from '../components/Primitives'
import { GEAR, GEAR_CATEGORIES, type GearCategory } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function GearList() {
  useDocumentTitle('Gear and parts')
  const [params, setParams] = useSearchParams()
  const category = params.get('category') as GearCategory | null
  const inStock = params.get('stock') === '1'

  function update(patch: Record<string, string | null>) {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }

  const list = GEAR.filter((g) => (!category || g.category === category) && (!inStock || g.stock > 0))

  return (
    <>
      <PageHeader eyebrow="Helmets, apparel, luggage and parts" title="Gear for the" accent="ride" body="Certified kit we ride in ourselves. Free delivery over $200, free returns within 30 days." />
      <div className="container-page">
        <div className="scrollbar-none -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter gear">
          <Chip selected={!category} onClick={() => update({ category: null })}>
            All
          </Chip>
          {GEAR_CATEGORIES.map((c) => (
            <Chip key={c} selected={category === c} onClick={() => update({ category: category === c ? null : c })}>
              {c}
            </Chip>
          ))}
          <span className="mx-1 hidden w-px self-stretch bg-line-strong md:block" aria-hidden />
          <Chip selected={inStock} onClick={() => update({ stock: inStock ? null : '1' })}>
            In stock
          </Chip>
        </div>
        <p className="mb-4 text-[15px] text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? 'item' : 'items'}
        </p>
        {list.length ? (
          <ul className="grid grid-cols-2 gap-[6px] md:grid-cols-3 lg:grid-cols-4">
            {list.map((g) => (
              <li key={g.slug}>
                <GearCard gear={g} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon={PackageSearch} title="Nothing in stock here" body="Everything in this category is sold out. New stock arrives every two weeks." action={<Button onClick={() => update({ stock: null })}>Show sold out items</Button>} />
        )}
      </div>
    </>
  )
}
