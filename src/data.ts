// Every string, price and piece of seed data on the site lives here.
// The Worker imports the catalogue too, so prices it charges always match
// what the pages show.

export const SITE = {
  name: 'Ironvale Moto',
  brand: 'Ironvale',
  tagline: 'Motorcycles built to be ridden hard and kept for decades.',
  email: 'hi@ironvale.example',
  phone: '+1 (503) 555 0148',
  currency: 'USD',
}

// ---------------------------------------------------------------------------
// Colours a bike can be ordered in.

export type Paint = { id: string; name: string; hex: string; price: number }

export const PAINTS: Record<string, Paint> = {
  rosso: { id: 'rosso', name: 'Rosso red', hex: '#d81f26', price: 0 },
  giallo: { id: 'giallo', name: 'Solar yellow', hex: '#f2c40f', price: 390 },
  blu: { id: 'blu', name: 'Deep blue', hex: '#1c3f94', price: 390 },
  argento: { id: 'argento', name: 'Ice silver', hex: '#d9dadc', price: 290 },
  nero: { id: 'nero', name: 'Night black', hex: '#232323', price: 0 },
  verde: { id: 'verde', name: 'Moss green', hex: '#3f5a3a', price: 390 },
  sabbia: { id: 'sabbia', name: 'Desert sand', hex: '#c7a87a', price: 290 },
}

// ---------------------------------------------------------------------------
// Motorcycles

export type BikeShape = 'cruiser' | 'naked' | 'sport' | 'adventure' | 'cafe'
export type Category = 'Power cruiser' | 'Naked' | 'Sport' | 'Adventure' | 'Heritage'

export type Spec = { icon: SpecIcon; value: string; label: string }
export type SpecIcon = 'fuel' | 'year' | 'accel' | 'body' | 'engine' | 'range' | 'power' | 'weight' | 'seat'

export type Pack = { id: string; name: string; price: number; detail: string }

export type Bike = {
  slug: string
  name: string
  category: Category
  shape: BikeShape
  price: number
  tagline: string
  description: string
  paints: string[]
  defaultPaint: string
  a2: boolean
  badge?: string
  specs: Spec[]
  extended: { label: string; value: string }[]
  packs: Pack[]
  highlights: { title: string; body: string }[]
}

const COMMON_PACKS: Pack[] = [
  { id: 'comfort', name: 'Comfort pack', price: 890, detail: 'Heated grips, touring seat and cruise control.' },
  { id: 'travel', name: 'Travel pack', price: 1290, detail: 'Hard side cases, tank bag and a 12V socket.' },
  { id: 'track', name: 'Track pack', price: 1650, detail: 'Titanium slip-on, quickshifter tuning and carbon covers.' },
]

export const BIKES: Bike[] = [
  {
    slug: 'vanta-v4',
    name: 'Vanta V4',
    category: 'Power cruiser',
    shape: 'cruiser',
    price: 32000,
    tagline: 'Gasoline motorcycle dynamics.',
    description:
      'A long, low power cruiser with a 1,158 cc V4 that pulls from idle to the redline without a flat spot. A 240 mm rear tyre, cornering ABS and a seat that suits a full day in the saddle.',
    paints: ['rosso', 'giallo', 'blu', 'argento', 'nero'],
    defaultPaint: 'rosso',
    a2: false,
    badge: 'New for 2027',
    specs: [
      { icon: 'fuel', value: 'Petrol', label: 'Fuel type' },
      { icon: 'year', value: '2027', label: 'Year' },
      { icon: 'accel', value: '3.1s', label: '0–100 km/h' },
      { icon: 'body', value: 'Muscle bike', label: 'Body style' },
      { icon: 'engine', value: 'V4 1,158 cc', label: 'Engine' },
      { icon: 'range', value: '1,112 mi', label: 'Mileage' },
    ],
    extended: [
      { label: 'Power', value: '168 hp at 10,750 rpm' },
      { label: 'Torque', value: '126 Nm at 7,500 rpm' },
      { label: 'Dry weight', value: '211 kg' },
      { label: 'Seat height', value: '790 mm' },
      { label: 'Fuel tank', value: '20 L' },
      { label: 'Rear tyre', value: '240/45 ZR17' },
      { label: 'Electronics', value: 'Cornering ABS, traction, launch and wheelie control' },
      { label: 'Warranty', value: '4 years, unlimited miles' },
    ],
    packs: COMMON_PACKS,
    highlights: [
      { title: 'V4 that idles like a twin', body: 'The rear bank shuts down at a standstill, so it stays cool in traffic.' },
      { title: '240 mm of rubber', body: 'A wide rear tyre and long wheelbase keep it planted out of corners.' },
      { title: 'Ride modes that matter', body: 'Sport, Touring, Urban and Wet change power, ABS and traction together.' },
    ],
  },
  {
    slug: 'vanta-v4-s',
    name: 'Vanta V4 S',
    category: 'Power cruiser',
    shape: 'cruiser',
    price: 36400,
    tagline: 'Semi-active suspension, forged wheels.',
    description:
      'Everything in the Vanta V4 with semi-active Öhlins-style suspension, forged aluminium wheels and an up-and-down quickshifter.',
    paints: ['blu', 'rosso', 'nero'],
    defaultPaint: 'blu',
    a2: false,
    specs: [
      { icon: 'fuel', value: 'Petrol', label: 'Fuel type' },
      { icon: 'year', value: '2027', label: 'Year' },
      { icon: 'accel', value: '3.0s', label: '0–100 km/h' },
      { icon: 'body', value: 'Muscle bike', label: 'Body style' },
      { icon: 'engine', value: 'V4 1,158 cc', label: 'Engine' },
      { icon: 'range', value: '640 mi', label: 'Mileage' },
    ],
    extended: [
      { label: 'Power', value: '168 hp at 10,750 rpm' },
      { label: 'Torque', value: '126 Nm at 7,500 rpm' },
      { label: 'Dry weight', value: '208 kg' },
      { label: 'Seat height', value: '790 mm' },
      { label: 'Suspension', value: 'Semi-active, 43 mm fork' },
      { label: 'Wheels', value: 'Forged aluminium' },
      { label: 'Warranty', value: '4 years, unlimited miles' },
    ],
    packs: COMMON_PACKS,
    highlights: [
      { title: 'Suspension that reads the road', body: 'Damping adjusts every 10 ms to load, speed and lean.' },
      { title: 'Forged wheels', body: '1.4 kg lighter than cast, so it turns in sooner.' },
      { title: 'Quickshifter', body: 'Clutchless shifts up and down the box.' },
    ],
  },
  {
    slug: 'vanta-nero',
    name: 'Vanta Nero',
    category: 'Power cruiser',
    shape: 'cruiser',
    price: 34200,
    tagline: 'Limited run, numbered tank.',
    description: 'A numbered edition of 500 in ice silver with black running gear, a carbon front fender and an individually numbered tank plate.',
    paints: ['argento', 'nero'],
    defaultPaint: 'argento',
    a2: false,
    badge: 'Limited',
    specs: [
      { icon: 'fuel', value: 'Petrol', label: 'Fuel type' },
      { icon: 'year', value: '2027', label: 'Year' },
      { icon: 'accel', value: '3.1s', label: '0–100 km/h' },
      { icon: 'body', value: 'Muscle bike', label: 'Body style' },
      { icon: 'engine', value: 'V4 1,158 cc', label: 'Engine' },
      { icon: 'range', value: '12 mi', label: 'Mileage' },
    ],
    extended: [
      { label: 'Power', value: '168 hp at 10,750 rpm' },
      { label: 'Production', value: '500 numbered units' },
      { label: 'Dry weight', value: '210 kg' },
      { label: 'Seat height', value: '790 mm' },
      { label: 'Warranty', value: '4 years, unlimited miles' },
    ],
    packs: COMMON_PACKS.slice(0, 2),
    highlights: [
      { title: 'One of 500', body: 'Your number is engraved on the top clamp and the tank plate.' },
      { title: 'Carbon details', body: 'Front fender, tank covers and heel guards in dry carbon.' },
      { title: 'Delivered in person', body: 'Handed over at the factory with a tour of the line.' },
    ],
  },
  {
    slug: 'kestrel-900',
    name: 'Kestrel 900',
    category: 'Naked',
    shape: 'naked',
    price: 13900,
    tagline: 'Light, loud and honest.',
    description: 'A three-cylinder naked with a wide bar and a chassis that flatters. The everyday Ironvale, for the commute and the canyon.',
    paints: ['giallo', 'rosso', 'nero', 'argento'],
    defaultPaint: 'giallo',
    a2: false,
    specs: [
      { icon: 'fuel', value: 'Petrol', label: 'Fuel type' },
      { icon: 'year', value: '2027', label: 'Year' },
      { icon: 'accel', value: '3.4s', label: '0–100 km/h' },
      { icon: 'body', value: 'Naked', label: 'Body style' },
      { icon: 'engine', value: 'Triple 890 cc', label: 'Engine' },
      { icon: 'range', value: '0 mi', label: 'Mileage' },
    ],
    extended: [
      { label: 'Power', value: '117 hp at 10,000 rpm' },
      { label: 'Torque', value: '93 Nm at 7,000 rpm' },
      { label: 'Wet weight', value: '189 kg' },
      { label: 'Seat height', value: '810 mm' },
      { label: 'Fuel tank', value: '14 L' },
      { label: 'Warranty', value: '3 years, unlimited miles' },
    ],
    packs: COMMON_PACKS,
    highlights: [
      { title: 'Triple character', body: 'Twin-like grunt low down, a four-like top end.' },
      { title: 'Wide, flat bar', body: 'Upright, easy to place in traffic and on a tight road.' },
      { title: 'Rider aids', body: 'Lean-sensitive ABS and traction control as standard.' },
    ],
  },
  {
    slug: 'brava-660',
    name: 'Brava 660',
    category: 'Naked',
    shape: 'naked',
    price: 9450,
    tagline: 'The first Ironvale. A2 friendly.',
    description: 'A friendly parallel twin with a low seat, light clutch and an A2 restriction kit fitted at no cost. Grows with you once the full licence arrives.',
    paints: ['rosso', 'verde', 'nero'],
    defaultPaint: 'rosso',
    a2: true,
    badge: 'A2 licence',
    specs: [
      { icon: 'fuel', value: 'Petrol', label: 'Fuel type' },
      { icon: 'year', value: '2027', label: 'Year' },
      { icon: 'accel', value: '4.2s', label: '0–100 km/h' },
      { icon: 'body', value: 'Naked', label: 'Body style' },
      { icon: 'engine', value: 'Twin 659 cc', label: 'Engine' },
      { icon: 'range', value: '0 mi', label: 'Mileage' },
    ],
    extended: [
      { label: 'Power', value: '80 hp (47 hp A2 kit)' },
      { label: 'Wet weight', value: '177 kg' },
      { label: 'Seat height', value: '780 mm (760 mm low seat)' },
      { label: 'Fuel tank', value: '15 L' },
      { label: 'Warranty', value: '3 years, unlimited miles' },
    ],
    packs: COMMON_PACKS.slice(0, 2),
    highlights: [
      { title: 'A2 kit, free', body: 'Fitted at the dealer and removed free when you upgrade.' },
      { title: 'Low and light', body: 'Both feet down for most riders on the low seat.' },
      { title: 'Cheap to run', body: '4.1 L/100 km and 7,500 mile service intervals.' },
    ],
  },
  {
    slug: 'strega-1100',
    name: 'Strega 1100',
    category: 'Sport',
    shape: 'sport',
    price: 27900,
    tagline: 'Built on the track, legal on the road.',
    description: 'A full-fairing sports bike with winglets, a counter-rotating crank and a chassis tuned on the circuit. Road legal, barely tamed.',
    paints: ['rosso', 'argento', 'nero'],
    defaultPaint: 'rosso',
    a2: false,
    specs: [
      { icon: 'fuel', value: 'Petrol', label: 'Fuel type' },
      { icon: 'year', value: '2027', label: 'Year' },
      { icon: 'accel', value: '2.8s', label: '0–100 km/h' },
      { icon: 'body', value: 'Superbike', label: 'Body style' },
      { icon: 'engine', value: 'V4 1,103 cc', label: 'Engine' },
      { icon: 'range', value: '0 mi', label: 'Mileage' },
    ],
    extended: [
      { label: 'Power', value: '215 hp at 13,000 rpm' },
      { label: 'Torque', value: '124 Nm at 9,500 rpm' },
      { label: 'Wet weight', value: '195 kg' },
      { label: 'Seat height', value: '850 mm' },
      { label: 'Aero', value: 'Biplane winglets, 37 kg downforce at 270 km/h' },
      { label: 'Warranty', value: '3 years, unlimited miles' },
    ],
    packs: COMMON_PACKS,
    highlights: [
      { title: 'Winglets that work', body: 'Holds the front down on the gas so traction control intervenes less.' },
      { title: 'Track telemetry', body: 'Lap timer and data logging in the companion app.' },
      { title: 'Three-step launch', body: 'Launch, pit limiter and engine brake control.' },
    ],
  },
  {
    slug: 'talus-1200',
    name: 'Talus 1200',
    category: 'Adventure',
    shape: 'adventure',
    price: 21500,
    tagline: 'Pavement ends, Talus does not.',
    description: 'A tall-travel adventure bike with a 21 inch front, spoked tubeless wheels and a 30 litre tank. Radar cruise for the long roads in between.',
    paints: ['sabbia', 'argento', 'nero'],
    defaultPaint: 'sabbia',
    a2: false,
    specs: [
      { icon: 'fuel', value: 'Petrol', label: 'Fuel type' },
      { icon: 'year', value: '2027', label: 'Year' },
      { icon: 'accel', value: '3.6s', label: '0–100 km/h' },
      { icon: 'body', value: 'Adventure', label: 'Body style' },
      { icon: 'engine', value: 'V-twin 1,160 cc', label: 'Engine' },
      { icon: 'range', value: '0 mi', label: 'Mileage' },
    ],
    extended: [
      { label: 'Power', value: '152 hp at 9,000 rpm' },
      { label: 'Wet weight', value: '238 kg' },
      { label: 'Seat height', value: '850–870 mm' },
      { label: 'Fuel tank', value: '30 L' },
      { label: 'Range', value: 'About 450 km' },
      { label: 'Warranty', value: '4 years, unlimited miles' },
    ],
    packs: COMMON_PACKS.slice(0, 2),
    highlights: [
      { title: '21 inch front', body: 'Rolls over ruts and rocks that would stop a 19.' },
      { title: 'Radar cruise', body: 'Keeps the gap on the motorway and warns of blind-spot traffic.' },
      { title: '450 km range', body: 'A 30 litre tank between fills.' },
    ],
  },
  {
    slug: 'corsa-800',
    name: 'Corsa 800',
    category: 'Heritage',
    shape: 'cafe',
    price: 11800,
    tagline: 'A café racer with modern manners.',
    description: 'Clip-ons, a bump-stop seat and a round headlight over a modern air-cooled twin. Spoked wheels, ABS and a USB socket under the seat.',
    paints: ['verde', 'nero', 'argento'],
    defaultPaint: 'verde',
    a2: true,
    specs: [
      { icon: 'fuel', value: 'Petrol', label: 'Fuel type' },
      { icon: 'year', value: '2027', label: 'Year' },
      { icon: 'accel', value: '4.4s', label: '0–100 km/h' },
      { icon: 'body', value: 'Café racer', label: 'Body style' },
      { icon: 'engine', value: 'Twin 803 cc', label: 'Engine' },
      { icon: 'range', value: '0 mi', label: 'Mileage' },
    ],
    extended: [
      { label: 'Power', value: '73 hp at 8,250 rpm' },
      { label: 'Wet weight', value: '188 kg' },
      { label: 'Seat height', value: '805 mm' },
      { label: 'Fuel tank', value: '13.5 L' },
      { label: 'Warranty', value: '3 years, unlimited miles' },
    ],
    packs: COMMON_PACKS.slice(0, 1),
    highlights: [
      { title: 'Air-cooled twin', body: 'Simple to live with and easy to work on.' },
      { title: 'Spoked wheels', body: 'Tubeless rims, so a puncture is a plug, not a tube.' },
      { title: 'A2 ready', body: 'A dealer-fitted kit brings it inside the A2 limit.' },
    ],
  },
]

export const CATEGORIES: Category[] = ['Power cruiser', 'Naked', 'Sport', 'Adventure', 'Heritage']

export const findBike = (slug: string) => BIKES.find((b) => b.slug === slug)

// ---------------------------------------------------------------------------
// Gear and parts

export type GearKind = 'helmet' | 'jacket' | 'gloves' | 'boots' | 'bag' | 'exhaust'
export type GearCategory = 'Helmets' | 'Apparel' | 'Luggage' | 'Parts'

export type Gear = {
  slug: string
  name: string
  kind: GearKind
  category: GearCategory
  price: number
  blurb: string
  description: string
  color: string
  sizes?: string[]
  badge?: string
  stock: number
  details: string[]
}

export const GEAR: Gear[] = [
  {
    slug: 'apex-carbon-helmet',
    name: 'Apex carbon helmet',
    kind: 'helmet',
    category: 'Helmets',
    price: 350.5,
    blurb: 'Carbon full-face riding helmet.',
    description: 'A 1,290 g carbon shell in three sizes, a pinlock-ready visor and five intake vents. ECE 22.06 certified.',
    color: '#d81f26',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Bestseller',
    stock: 14,
    details: ['ECE 22.06', '1,290 g (size M)', 'Pinlock 120 insert included', 'Removable, washable liner'],
  },
  {
    slug: 'apex-helmet-stealth',
    name: 'Apex helmet, stealth',
    kind: 'helmet',
    category: 'Helmets',
    price: 365,
    blurb: 'Matte black with a smoke visor.',
    description: 'The Apex shell in matte black, with a dark smoke visor and a clear one in the box.',
    color: '#262626',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 6,
    details: ['ECE 22.06', 'Smoke and clear visors', 'Emergency release cheek pads'],
  },
  {
    slug: 'ridge-leather-jacket',
    name: 'Ridge leather jacket',
    kind: 'jacket',
    category: 'Apparel',
    price: 589,
    blurb: '1.1 mm cowhide with level 2 armour.',
    description: 'A short cut riding jacket in 1.1 mm cowhide, with level 2 shoulder and elbow armour and a pocket for a back protector.',
    color: '#1f1f1f',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 9,
    details: ['EN 17092 AA', 'Level 2 armour', 'Zip to trousers', 'Perforated panels'],
  },
  {
    slug: 'grip-gauntlet-gloves',
    name: 'Grip gauntlet gloves',
    kind: 'gloves',
    category: 'Apparel',
    price: 139,
    blurb: 'Goatskin palm, carbon knuckles.',
    description: 'Gauntlet gloves with a goatskin palm, carbon knuckles and touch-screen fingertips.',
    color: '#2b2b2b',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 22,
    details: ['EN 13594 level 1', 'Touch-screen fingertips', 'Wrist and cuff closures'],
  },
  {
    slug: 'tarmac-riding-boots',
    name: 'Tarmac riding boots',
    kind: 'boots',
    category: 'Apparel',
    price: 279,
    blurb: 'Waterproof, with ankle braces.',
    description: 'Mid-height waterproof boots with ankle braces, a toe slider and a grippy sole you can walk in.',
    color: '#1b1b1b',
    sizes: ['40', '41', '42', '43', '44', '45', '46'],
    stock: 0,
    details: ['EN 13634', 'Waterproof membrane', 'Replaceable toe slider'],
  },
  {
    slug: 'tail-bag-18',
    name: 'Tail bag 18 L',
    kind: 'bag',
    category: 'Luggage',
    price: 189,
    blurb: 'Quick-lock tail bag, waterproof.',
    description: 'An 18 litre tail bag on a quick-lock mount for every current Ironvale. Roll-top, welded seams.',
    color: '#2a2a2a',
    stock: 18,
    details: ['18 litres', 'Waterproof, welded seams', 'Quick-lock mount included'],
  },
  {
    slug: 'titanium-slip-on',
    name: 'Titanium slip-on',
    kind: 'exhaust',
    category: 'Parts',
    price: 1240,
    blurb: 'Saves 3.4 kg on the Vanta V4.',
    description: 'A titanium slip-on silencer with a carbon end cap. Road legal with the removable baffle fitted.',
    color: '#9aa0a6',
    badge: 'Fits Vanta',
    stock: 4,
    details: ['Titanium and carbon', '−3.4 kg', 'Road legal with baffle', 'Dealer fitting recommended'],
  },
  {
    slug: 'apex-helmet-solar',
    name: 'Apex helmet, solar',
    kind: 'helmet',
    category: 'Helmets',
    price: 350.5,
    blurb: 'High-visibility yellow.',
    description: 'The Apex carbon shell in high-visibility solar yellow, colour-matched to the Kestrel 900.',
    color: '#f2c40f',
    sizes: ['S', 'M', 'L'],
    stock: 3,
    details: ['ECE 22.06', 'Colour-matched to Solar yellow', 'Pinlock 120 insert included'],
  },
]

export const GEAR_CATEGORIES: GearCategory[] = ['Helmets', 'Apparel', 'Luggage', 'Parts']

export const findGear = (slug: string) => GEAR.find((g) => g.slug === slug)

// ---------------------------------------------------------------------------
// Dealers, services and experiences

export type Dealer = { id: string; name: string; city: string; address: string; hours: string; phone: string }

export const DEALERS: Dealer[] = [
  { id: 'portland', name: 'Ironvale Portland', city: 'Portland, OR', address: '1180 SE Water Ave', hours: 'Tue–Sat 9:00–18:00', phone: '+1 (503) 555 0148' },
  { id: 'denver', name: 'Ironvale Denver', city: 'Denver, CO', address: '2401 Larimer St', hours: 'Tue–Sat 9:00–18:00', phone: '+1 (303) 555 0190' },
  { id: 'austin', name: 'Ironvale Austin', city: 'Austin, TX', address: '611 E 6th St', hours: 'Mon–Sat 10:00–19:00', phone: '+1 (512) 555 0123' },
]

export const TIME_SLOTS = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00'] as const

export type ServiceType = { id: string; name: string; price: number; duration: string; detail: string }

export const SERVICE_TYPES: ServiceType[] = [
  { id: 'first', name: 'First service (600 mi)', price: 0, duration: '1.5 h', detail: 'Oil, filter and a full check. Free on new bikes.' },
  { id: 'annual', name: 'Annual service', price: 340, duration: '3 h', detail: 'Oil, filters, brake fluid, chain and a road test.' },
  { id: 'major', name: 'Major service (desmo)', price: 960, duration: '1 day', detail: 'Valve clearances, belts, plugs and everything in the annual.' },
  { id: 'tyres', name: 'Tyre fitting', price: 75, duration: '1 h', detail: 'Per wheel, with balancing. Tyres priced separately.' },
  { id: 'diagnostic', name: 'Diagnostic check', price: 95, duration: '1 h', detail: 'Fault codes read, explained and quoted.' },
]

export type Experience = {
  slug: string
  name: string
  kind: 'Academy' | 'Tour' | 'Track day'
  date: string
  length: string
  price: number
  seats: number
  place: string
  body: string
}

export const EXPERIENCES: Experience[] = [
  { slug: 'riding-academy-one', name: 'Riding Academy, level one', kind: 'Academy', date: '2027-03-13', length: '1 day', price: 290, seats: 8, place: 'Portland', body: 'Body position, braking and lines with an Ironvale instructor, on our bikes or yours.' },
  { slug: 'cascades-loop', name: 'Cascades loop', kind: 'Tour', date: '2027-04-24', length: '3 days', price: 1450, seats: 2, place: 'Portland', body: '620 miles of mountain roads, two lodges and a support van for your bags.' },
  { slug: 'high-plains-track', name: 'High Plains track day', kind: 'Track day', date: '2027-05-15', length: '1 day', price: 380, seats: 0, place: 'Denver', body: 'Four groups by pace, coaching in every session and a Strega 1100 to borrow.' },
  { slug: 'hill-country-run', name: 'Hill Country run', kind: 'Tour', date: '2027-06-19', length: '2 days', price: 890, seats: 11, place: 'Austin', body: 'Ranch roads, river crossings and barbecue. Talus 1200 hire included.' },
]

export const FAQS = [
  { q: 'Can I wait while the bike is serviced?', a: 'For anything under two hours, yes: the lounge has coffee and Wi-Fi. For longer work we lend you a bike or drop you home.' },
  { q: 'Do you service bikes from other makers?', a: 'We service any Ironvale and most European bikes for tyres, diagnostics and annual services.' },
  { q: 'Will a dealer service keep my warranty?', a: 'Yes. Every service is stamped in the digital service book, which the warranty reads.' },
  { q: 'What do I need for a test ride?', a: 'A full licence for the bike you ride (A2 is fine for A2 models), your own helmet or one of ours, and boots.' },
]

export const HOME = {
  gearPick: 'apex-carbon-helmet',
  styleTitle: 'Your bike, your style',
  styleBody: 'choose the colours that define your ride and make it stand out from the crowd.',
  priceCaption: 'Explore bikes by price.',
}

export const STORAGE_KEYS = {
  cart: 'ironvale:cart:v1',
  orders: 'ironvale:orders:v1',
  garage: 'ironvale:garage:v1',
  bookings: 'ironvale:bookings:v1',
}

// Demo checkout: shipping for gear-only orders, dealer delivery for bikes.
export const SHIPPING = { freeOver: 200, gear: 15, bikeDelivery: 0, taxRate: 0.08 }

// ---------------------------------------------------------------------------
// Photos. Every image on the site resolves through PHOTOS. The defaults are
// generated studio shots in public/images/ (see README). To use your own
// photography, point an entry at another file or URL; set one to null to fall
// back to the built-in SVG drawing. Bike shots are side-on, facing right, on a
// transparent 1500x900 canvas with the tyres 40px above the bottom edge, so
// every bike sits on the same line in the carousel.

export type Photo = { src: string; alt: string } | null

const bikePhotos = () =>
  Object.fromEntries(
    BIKES.map((b) => [
      b.slug,
      Object.fromEntries(b.paints.map((p) => [p, { src: `/images/bike-${b.slug}-${p}.webp`, alt: `${b.name} in ${PAINTS[p].name}, side view` } as Photo])),
    ]),
  ) as Record<string, Record<string, Photo>>

export const PHOTOS = {
  /** bikes[slug][paint]: one shot per paint a bike is offered in */
  bikes: bikePhotos(),
  /** head-on shots for the colour card on the home page, by paint */
  fronts: Object.fromEntries(
    ['rosso', 'giallo', 'blu', 'argento', 'nero', 'verde', 'sabbia'].map((p) => [p, { src: `/images/front-${p}.webp`, alt: '' } as Photo]),
  ) as Record<string, Photo>,
  /** gear[slug] */
  gear: Object.fromEntries(GEAR.map((g) => [g.slug, { src: `/images/gear-${g.slug}.webp`, alt: g.name } as Photo])) as Record<string, Photo>,
  scenes: {
    experience: { src: '/images/scene-experience.webp', alt: 'An adventure bike parked on a mountain road at sunset' } as Photo,
    testRide: { src: '/images/scene-test-ride.webp', alt: '' } as Photo,
  },
}
