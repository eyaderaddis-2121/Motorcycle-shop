import { SearchX } from 'lucide-react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Select } from '../components/Field'
import { BikeCard } from '../components/ProductCards'
import { Chip, EmptyState, PageHeader } from '../components/Primitives'
import { BIKES, CATEGORIES, SITE, type Category } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
] as const

export function Models() {
  useDocumentTitle('Models')
  const [params, setParams] = useSearchParams()
  const category = params.get('category') as Category | null
  const a2 = params.get('a2') === '1'
  const sort = (params.get('sort') ?? 'featured') as (typeof SORTS)[number]['value']

  function update(patch: Record<string, string | null>) {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }

  let list = BIKES.filter((b) => (!category || b.category === category) && (!a2 || b.a2))
  if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)

  return (
    <>
      <PageHeader eyebrow={`${BIKES.length} motorcycles, five families`} title="Every" accent={SITE.brand} body="From an A2-friendly twin to a 215 hp superbike. Pick one to choose its colour, packs and finance." />
      <div className="container-page">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0" role="group" aria-label="Filter by family">
            <Chip selected={!category} onClick={() => update({ category: null })}>
              All
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c} selected={category === c} onClick={() => update({ category: category === c ? null : c })}>
                {c}
              </Chip>
            ))}
            <span className="mx-1 hidden w-px self-stretch bg-line-strong lg:block" aria-hidden />
            <Chip selected={a2} onClick={() => update({ a2: a2 ? null : '1' })}>
              A2 licence
            </Chip>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-[15px] text-muted">
              Sort
            </label>
            <div className="w-56">
              <Select id="sort" value={sort} onChange={(e) => update({ sort: e.target.value === 'featured' ? null : e.target.value })}>
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>
        <p className="mb-4 text-[15px] text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? 'model' : 'models'}
        </p>
        {list.length ? (
          <ul className="grid gap-[6px] sm:grid-cols-2 lg:grid-cols-3">
            {list.map((b) => (
              <li key={b.slug}>
                <BikeCard bike={b} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={SearchX}
            title="No bikes match"
            body={`There is no ${category?.toLowerCase()} model for the A2 licence yet. The Brava 660 and Corsa 800 are A2 ready.`}
            action={<Button onClick={() => update({ category: null, a2: null })}>Clear filters</Button>}
          />
        )}
      </div>
    </>
  )
}
