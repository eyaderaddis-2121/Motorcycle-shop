import { ArrowRight, Heart, Package, RotateCcw, ShoppingBasket } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { BikeFront } from '../components/art/BikeFront'
import { GearArt } from '../components/art/GearArt'
import { LogoMark } from '../components/art/Logo'
import { BikeImage, FrontImage, GearImage } from '../components/art/Media'
import { Motorcycle } from '../components/art/Motorcycle'
import { Button, ButtonLink, IconButton, type ButtonVariant, type Force } from '../components/Button'
import { Check, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { NavPill } from '../components/Header'
import { NewsletterForm } from '../components/NewsletterForm'
import { Drawer, Modal } from '../components/Overlay'
import { BikeCard, GearCard } from '../components/ProductCards'
import { Accordion, Badge, Card, Chip, EmptyState, Price, QuantityStepper, Segmented, Skeleton, SpecTile, Steps, SwatchPicker, type BadgeTone } from '../components/Primitives'
import { useToast } from '../components/Toast'
import { BIKES, FAQS, GEAR, PAINTS, type BikeShape, type GearKind } from '../data'
import { contrast } from '../lib/color'
import { SPEC_ICONS } from '../lib/specIcons'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Token tables mirror @theme in src/styles.css.
const COLORS = [
  { name: 'Canvas', token: 'canvas', hex: '#e8e8e8', use: 'Page background' },
  { name: 'Canvas 2', token: 'canvas-2', hex: '#dedede', use: 'Wells on the canvas' },
  { name: 'Surface', token: 'surface', hex: '#ffffff', use: 'Cards, pills, inputs' },
  { name: 'Line', token: 'line', hex: '#e1e1e1', use: 'Dividers' },
  { name: 'Line strong', token: 'line-strong', hex: '#c4c4c4', use: 'Input and option borders' },
  { name: 'Ink', token: 'ink', hex: '#1a1a1a', use: 'Text, solid buttons, footer' },
  { name: 'Ink 2', token: 'ink-2', hex: '#333333', use: 'Subtitles, solid hover' },
  { name: 'Muted', token: 'muted', hex: '#5c5c5c', use: 'Secondary text (AA on canvas and white)' },
  { name: 'Faint', token: 'faint', hex: '#8a8a8a', use: 'Placeholders, decoration' },
  { name: 'Red', token: 'red', hex: '#e4252f', use: 'Brand: display type, fills, the logo' },
  { name: 'Red ink', token: 'red-ink', hex: '#b3121b', use: 'Red at text sizes, focus ring, errors' },
  { name: 'Red soft', token: 'red-soft', hex: '#fde8e9', use: 'Red badge, error panel' },
  { name: 'Success', token: 'success', hex: '#23704a', use: 'Confirmations, A2 badge' },
  { name: 'Warning', token: 'warning', hex: '#8a5a00', use: 'Low stock, few seats left' },
  { name: 'Scrim', token: 'scrim', hex: '#0d0d0d', use: 'Behind dialogs (45%)' },
]

const TYPE = [
  { name: 'Display', cls: 'font-display text-display', spec: 'clamp(40–68px) / 600 / −3.5%' },
  { name: 'Heading 1', cls: 'font-display text-[clamp(2.4rem,1.6rem+2.6vw,4rem)]', spec: 'clamp(38–64px) / 600' },
  { name: 'Heading 2', cls: 'font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)]', spec: 'clamp(32–48px) / 600' },
  { name: 'Price', cls: 'text-[34px] leading-none font-semibold tracking-tight', spec: '34px / 600' },
  { name: 'Title', cls: 'text-2xl font-semibold tracking-tight', spec: '24px / 600' },
  { name: 'Lead', cls: 'text-lg text-muted', spec: '18px / 400' },
  { name: 'Body', cls: 'text-[17px]', spec: '17px / 400 (nav pills, buttons)' },
  { name: 'Small', cls: 'text-[15px] text-muted', spec: '15px / 400' },
  { name: 'Caption', cls: 'text-[13px] text-muted', spec: '13px / 400 (spec labels)' },
]

const SPACING = [2, 4, 6, 8, 12, 16, 24, 32, 40, 64]
const RADII = [
  { name: 'sm', px: 8, use: 'Inputs, image wells' },
  { name: 'md', px: 14, use: 'Cards, bento tiles' },
  { name: 'lg', px: 20, use: 'Drawer, dialogs' },
  { name: 'xl', px: 28, use: 'Large panels' },
  { name: 'full', px: 999, use: 'Pills and round buttons (.round)' },
]
const SHADOWS = [
  { name: 'pill', v: 'var(--shadow-pill)', use: 'White pills over the canvas' },
  { name: 'card', v: 'var(--shadow-card)', use: 'Raised cards' },
  { name: 'float', v: 'var(--shadow-float)', use: 'Drawer, dialogs, toasts' },
  { name: 'focus', v: 'var(--shadow-focus)', use: 'Focused inputs' },
]
const MOTION = [
  { name: '--duration-fast', v: '160ms', use: 'Hover, press' },
  { name: '--duration-base', v: '280ms', use: 'Accordion, small moves' },
  { name: '--duration-slow', v: '600ms', use: 'Card image lift, fade-up' },
  { name: '--duration-slide', v: '750ms', use: 'Hero bike change' },
  { name: '--ease-out-soft', v: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Everything that arrives' },
  { name: '--animate-wheel', v: 'wheel-spin 0.9s linear', use: 'SVG fallback wheels while the bike slides' },
]

const VARIANTS: ButtonVariant[] = ['solid', 'white', 'red', 'outline', 'ghost']
const STATES: { label: string; force?: Force; disabled?: boolean; loading?: boolean }[] = [
  { label: 'Default' },
  { label: 'Hover', force: 'hover' },
  { label: 'Focus', force: 'focus' },
  { label: 'Pressed', force: 'pressed' },
  { label: 'Disabled', disabled: true },
  { label: 'Loading', loading: true },
]
const SHAPES: BikeShape[] = ['cruiser', 'naked', 'sport', 'adventure', 'cafe']
const GEAR_KINDS: GearKind[] = ['helmet', 'jacket', 'gloves', 'boots', 'bag', 'exhaust']

function Section({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6">
      <div className="mb-5">
        <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        {note && <p className="mt-1 text-muted">{note}</p>}
      </div>
      {children}
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[13px] text-muted">{children}</p>
}

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [replay, setReplay] = useState(0)
  const [seg, setSeg] = useState('M')
  const [paint, setPaint] = useState('rosso')
  const [qty, setQty] = useState(1)
  const [chip, setChip] = useState(true)

  const nav = ['colour', 'type', 'spacing', 'motion', 'buttons', 'navigation', 'forms', 'selection', 'feedback', 'cards', 'overlays', 'art']
  const navLabel: Record<string, string> = { art: 'imagery' }

  return (
    <div className="container-page pt-4">
      <header className="mb-10">
        <p className="text-[15px] text-muted">Design system</p>
        <h1 className="font-display text-[clamp(2.4rem,1.6rem+2.6vw,4rem)]">
          Style <span className="text-red">guide</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">Every token and component on the site, drawn with the real components. States are pinned with a data-force attribute. Tokens live in src/styles.css.</p>
        <nav aria-label="Style guide sections" className="mt-6 flex flex-wrap gap-2">
          {nav.map((n) => (
            <a key={n} href={`#${n}`} className="round inline-flex h-10 items-center rounded-full bg-surface px-4 text-[15px] capitalize hover:bg-ink hover:text-white">
              {navLabel[n] ?? n}
            </a>
          ))}
        </nav>
      </header>

      <div className="flex flex-col gap-16">
        <Section id="colour" title="Colour" note="Contrast is measured against the canvas. Red is for display sizes and fills; red ink carries small red text.">
          <ul className="grid grid-cols-2 gap-[6px] sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map((c) => (
              <li key={c.token}>
                <Card className="overflow-hidden">
                  <div className="h-20 border-b border-line" style={{ background: c.hex }} />
                  <div className="p-4">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-sm text-muted tabular">
                      {c.hex}, {contrast(c.hex, '#e8e8e8').toFixed(1)}:1
                    </p>
                    <p className="mt-1 text-[13px] text-muted">{c.use}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="type" title="Type" note="Outfit throughout, from Google Fonts. Display type is set tight (−3.5%).">
          <Card className="divide-y divide-line">
            {TYPE.map((t) => (
              <div key={t.name} className="flex flex-col gap-1 p-5 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <p className={t.cls}>{t.name === 'Price' ? '$350.50' : t.name}</p>
                <p className="shrink-0 text-sm text-muted">{t.spec}</p>
              </div>
            ))}
          </Card>
        </Section>

        <Section id="spacing" title="Spacing, radii and shadows" note="Bento tiles sit 6px apart. Everything rounded is a squircle; pills opt out with .round.">
          <div className="grid gap-[6px] lg:grid-cols-3">
            <Card className="p-6">
              <Label>Spacing (px)</Label>
              <ul className="flex flex-col gap-2">
                {SPACING.map((s) => (
                  <li key={s} className="flex items-center gap-3">
                    <span className="w-8 text-sm text-muted tabular">{s}</span>
                    <span className="h-3 rounded-full bg-red" style={{ width: s * 3 }} />
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-6">
              <Label>Radii</Label>
              <ul className="grid grid-cols-2 gap-4">
                {RADII.map((r) => (
                  <li key={r.name}>
                    <div className={r.name === 'full' ? 'round h-14 w-24 bg-canvas-2' : 'h-14 w-24 bg-canvas-2'} style={{ borderRadius: r.px }} />
                    <p className="mt-1 text-sm">
                      {r.name} <span className="text-muted">{r.px === 999 ? 'full' : `${r.px}px`}</span>
                    </p>
                    <p className="text-[13px] text-muted">{r.use}</p>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="bg-canvas p-6">
              <Label>Shadows</Label>
              <ul className="grid grid-cols-2 gap-4">
                {SHADOWS.map((s) => (
                  <li key={s.name}>
                    <div className="h-14 rounded-[var(--radius-md)] bg-surface" style={{ boxShadow: s.v }} />
                    <p className="mt-2 text-sm">{s.name}</p>
                    <p className="text-[13px] text-muted">{s.use}</p>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Section>

        <Section id="motion" title="Motion" note="Reduced motion turns off the wheel spin, drag and slide; colour and fade changes stay.">
          <div className="grid gap-[6px] lg:grid-cols-[1fr_1.2fr]">
            <Card className="divide-y divide-line">
              {MOTION.map((m) => (
                <div key={m.name} className="flex flex-col gap-0.5 p-4 sm:flex-row sm:justify-between sm:gap-4">
                  <code className="text-sm">{m.name}</code>
                  <span className="text-sm text-muted">
                    {m.v}. {m.use}
                  </span>
                </div>
              ))}
            </Card>
            <Card className="flex flex-col gap-4 p-6">
              <div className="flex items-center justify-between">
                <Label>Hero slide and fade-up</Label>
                <Button size="sm" variant="outline" icon={<RotateCcw className="size-4" />} onClick={() => setReplay((r) => r + 1)}>
                  Replay
                </Button>
              </div>
              <div className="relative aspect-[10/5] overflow-hidden rounded-[var(--radius-sm)] bg-canvas">
                <motion.div key={replay} initial={{ x: '60%', opacity: 0, scale: 0.7 }} animate={{ x: 0, opacity: 1, scale: 1 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 flex items-center justify-center">
                  <BikeImage bike={BIKES[0]} paint="rosso" className="w-[80%]" />
                </motion.div>
              </div>
              <p key={`f${replay}`} className="animate-fade-up text-muted">
                This line runs the fade-up keyframe.
              </p>
            </Card>
          </div>
        </Section>

        <Section id="buttons" title="Buttons" note="Pills, 40/48/56px tall. Hover, focus and pressed are pinned for review.">
          <Card className="overflow-x-auto p-6">
            <table className="w-full min-w-[820px] border-separate border-spacing-y-3 text-left">
              <thead>
                <tr>
                  <th className="text-[13px] font-normal text-muted">Variant</th>
                  {STATES.map((s) => (
                    <th key={s.label} className="text-[13px] font-normal text-muted">
                      {s.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {VARIANTS.map((v) => (
                  <tr key={v}>
                    <td className="pr-4 text-sm capitalize">{v}</td>
                    {STATES.map((s) => (
                      <td key={s.label} className="pr-3">
                        <Button variant={v} force={s.force} disabled={s.disabled} loading={s.loading} size="sm">
                          Buy Now
                        </Button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <Label>Sizes and icons</Label>
              <Button size="sm">Small</Button>
              <Button>Medium</Button>
              <Button size="lg" iconRight={<ArrowRight className="size-4" />}>
                Large
              </Button>
              <ButtonLink to="/models" variant="white">
                Link button
              </ButtonLink>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <Label>Icon buttons: white, ink, bare; default, hover, focus, pressed, disabled, badge</Label>
              {(['white', 'ink', 'bare'] as const).map((tone) => (
                <div key={tone} className="flex gap-2">
                  {[undefined, 'hover', 'focus', 'pressed'].map((f) => (
                    <IconButton key={String(f)} tone={tone} force={f as Force | undefined} aria-label={`Example ${tone} ${f ?? 'default'}`}>
                      <Heart className="size-5" strokeWidth={1.6} />
                    </IconButton>
                  ))}
                  <IconButton tone={tone} disabled aria-label={`Example ${tone} disabled`}>
                    <Heart className="size-5" strokeWidth={1.6} />
                  </IconButton>
                </div>
              ))}
              <IconButton aria-label="Cart with 3 items" badge={3}>
                <ShoppingBasket className="size-5" strokeWidth={1.5} />
              </IconButton>
            </div>
          </Card>
        </Section>

        <Section id="navigation" title="Navigation" note="Header pills: active (current page), default, hover and focus.">
          <Card className="flex flex-wrap gap-2.5 bg-canvas p-6">
            <NavPill to="/styleguide" label="Active" />
            <NavPill to="/models" label="Default" />
            <NavPill to="/services" label="Hover" force="hover" />
            <NavPill to="/experience" label="Focus" force="focus" />
          </Card>
        </Section>

        <Section id="forms" title="Forms" note="Every form validates in the page and again in the Worker with the same rules (src/shared/validation.ts).">
          <Card className="grid gap-6 p-6 md:grid-cols-3">
            <Field label="Default" hint="Hint text sits under the control.">
              {(p) => <Input {...p} placeholder="you@example.com" />}
            </Field>
            <Field label="Focus">
              {(p) => <Input {...p} data-force="focus" defaultValue="Ana Duarte" />}
            </Field>
            <Field label="Error" error="Enter a valid email address.">
              {(p) => <Input {...p} defaultValue="ana@" />}
            </Field>
            <Field label="Disabled">
              {(p) => <Input {...p} disabled defaultValue="Ironvale Portland" />}
            </Field>
            <Field label="Select">
              {(p) => (
                <Select {...p} defaultValue="">
                  <option value="">Choose a dealer</option>
                  <option>Ironvale Portland</option>
                </Select>
              )}
            </Field>
            <Field label="Optional" optional>
              {(p) => <Textarea {...p} placeholder="Anything we should know?" />}
            </Field>
            <div>
              <Check label="Comfort pack" hint="Heated grips and cruise control." defaultChecked />
              <Check label="Disabled option" disabled />
            </div>
            <FormMessage tone="error">Please check the highlighted fields.</FormMessage>
            <FormMessage tone="success">Your ride is booked.</FormMessage>
          </Card>
        </Section>

        <Section id="selection" title="Selection" note="Chips filter, segmented pills pick one, swatches pick a paint, the stepper sets a quantity.">
          <Card className="grid gap-8 p-6 md:grid-cols-2">
            <div>
              <Label>Chip: selected, default, hover, focus, disabled</Label>
              <div className="flex flex-wrap gap-2">
                <Chip selected={chip} onClick={() => setChip((c) => !c)}>
                  Naked
                </Chip>
                <Chip>Sport</Chip>
                <Chip force="hover">Adventure</Chip>
                <Chip force="focus">Heritage</Chip>
                <Chip disabled>Electric</Chip>
              </div>
            </div>
            <div>
              <Label>Segmented, one option disabled (sold out)</Label>
              <Segmented label="Example size" options={['S', 'M', 'L', 'XL'].map((s) => ({ value: s, label: s }))} value={seg} onChange={setSeg} disabledOptions={['XL']} />
            </div>
            <div>
              <Label>Swatches (row and the compact column on the home page)</Label>
              <div className="flex items-start gap-8">
                <SwatchPicker paints={Object.values(PAINTS)} value={paint} onChange={setPaint} label="Example paint" />
                <SwatchPicker paints={Object.values(PAINTS).slice(0, 5)} value={paint} onChange={setPaint} label="Example paint, compact" direction="column" size="sm" />
              </div>
            </div>
            <div>
              <Label>Quantity stepper (at max it disables +)</Label>
              <div className="flex gap-3">
                <QuantityStepper label="Example quantity" value={qty} onChange={setQty} max={3} />
                <QuantityStepper label="Example quantity at max" value={3} onChange={() => {}} max={3} />
              </div>
            </div>
          </Card>
        </Section>

        <Section id="feedback" title="Feedback" note="Badges, progress, loading skeletons, empty states and toasts.">
          <div className="grid gap-[6px] lg:grid-cols-2">
            <Card className="flex flex-col gap-6 p-6">
              <div>
                <Label>Badges</Label>
                <div className="flex flex-wrap gap-2">
                  {(['neutral', 'ink', 'red', 'success', 'warning'] as BadgeTone[]).map((t) => (
                    <Badge key={t} tone={t}>
                      {t === 'warning' ? 'Only 3 left' : t === 'success' ? 'A2 licence' : t === 'red' ? 'New for 2027' : t === 'ink' ? 'Bestseller' : 'Sold out'}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label>Steps</Label>
                <Steps steps={['Details', 'Delivery', 'Payment']} current={1} />
              </div>
              <div>
                <Label>Loading</Label>
                <div className="flex gap-3">
                  <Skeleton className="size-24" />
                  <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-10 w-32 rounded-full" />
                  </div>
                </div>
              </div>
              <div>
                <Label>Toast</Label>
                <Button variant="outline" onClick={() => toast('Saved to your garage')}>
                  Show a toast
                </Button>
              </div>
              <div>
                <Label>Price</Label>
                <Price value={32000} className="text-[34px] font-semibold" prefixClass="mr-1 text-muted" />
              </div>
            </Card>
            <EmptyState icon={Package} title="No orders yet" body="When you reserve a bike or buy gear, the order appears here." action={<ButtonLink to="/models">Browse models</ButtonLink>} />
          </div>
        </Section>

        <Section id="cards" title="Cards" note="Bento tiles, product cards (in stock, low stock, sold out), spec tiles and the accordion.">
          <div className="grid gap-[6px] md:grid-cols-3">
            <BikeCard bike={BIKES[0]} />
            <GearCard gear={GEAR[0]} />
            <GearCard gear={GEAR.find((g) => g.stock <= 0)!} />
          </div>
          <div className="mt-[6px] grid grid-cols-2 gap-[6px] sm:grid-cols-3 lg:grid-cols-6">
            {BIKES[0].specs.map((s) => (
              <SpecTile key={s.label} icon={SPEC_ICONS[s.icon]} value={s.value} label={s.label} className="min-h-[115px]" />
            ))}
          </div>
          <div className="mt-[6px]">
            <Accordion items={FAQS.slice(0, 2)} />
          </div>
          <Card className="on-dark mt-[6px] bg-ink p-6 text-white">
            <Label>
              <span className="text-white/70">Newsletter on ink</span>
            </Label>
            <NewsletterForm id="sg-newsletter" />
          </Card>
        </Section>

        <Section id="overlays" title="Overlays" note="Tab stays inside, Esc closes, focus returns to the button that opened it.">
          <Card className="flex flex-wrap gap-3 p-6">
            <Button onClick={() => setModal(true)}>Open dialog</Button>
            <Button variant="outline" onClick={() => setDrawer(true)}>
              Open drawer
            </Button>
          </Card>
          <Modal open={modal} onClose={() => setModal(false)} title="Cancel this booking?" description="Vanta V4 test ride, Sat, Mar 13">
            <p className="mb-6 text-muted">The dealer is told straight away.</p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setModal(false)}>
                Keep it
              </Button>
              <Button variant="red" onClick={() => setModal(false)}>
                Cancel booking
              </Button>
            </div>
          </Modal>
          <Drawer open={drawer} onClose={() => setDrawer(false)} title="Drawer" description="Slides in from the right" footer={<Button onClick={() => setDrawer(false)}>Done</Button>}>
            <p className="text-muted">The cart uses this panel.</p>
          </Drawer>
        </Section>

        <Section id="art" title="Imagery" note="Generated studio shots behind the PHOTOS constant in src/data.ts. Bikes share one canvas and baseline; set an entry to null to fall back to the SVG drawing below it.">
          <div className="grid gap-[6px] sm:grid-cols-2 lg:grid-cols-4">
            {BIKES.map((b) => (
              <Card key={b.slug} className="p-4">
                <BikeImage bike={b} paint={b.defaultPaint} className="w-full" />
                <p className="text-center text-sm text-muted">
                  {b.name}, {b.paints.length} paints
                </p>
              </Card>
            ))}
          </div>
          <div className="mt-[6px] grid grid-cols-4 gap-[6px] lg:grid-cols-8">
            {GEAR.map((g) => (
              <Card key={g.slug} className="p-3">
                <GearImage gear={g} className="w-full" />
              </Card>
            ))}
          </div>
          <div className="mt-[6px] grid grid-cols-4 gap-[6px] sm:grid-cols-7">
            {Object.keys(PAINTS).map((p) => (
              <Card key={p} className="p-3">
                <FrontImage paint={p} className="w-full" />
              </Card>
            ))}
          </div>
          <Label>
            <span className="mt-6 block">SVG fallbacks</span>
          </Label>
          <div className="grid gap-[6px] sm:grid-cols-3 lg:grid-cols-6">
            {SHAPES.map((sh, i) => (
              <Card key={sh} className="p-3">
                <Motorcycle shape={sh} color={Object.values(PAINTS)[i].hex} className="w-full" />
                <p className="text-center text-sm text-muted capitalize">{sh}</p>
              </Card>
            ))}
            <Card className="flex items-center justify-around p-3">
              <BikeFront color={PAINTS.giallo.hex} className="h-24" />
              <LogoMark className="h-10 w-14" />
            </Card>
          </div>
          <div className="mt-[6px] grid grid-cols-3 gap-[6px] lg:grid-cols-6">
            {GEAR_KINDS.map((k) => (
              <Card key={k} className="p-3">
                <GearArt kind={k} color={GEAR.find((g) => g.kind === k)!.color} className="w-full" />
              </Card>
            ))}
          </div>
        </Section>
      </div>
    </div>
  )
}
