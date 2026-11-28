import { Bike, CalendarDays, Engine, Fuel, Gauge, Milestone, Ruler, Weight, Zap, type LucideIcon } from 'lucide-react'

import type { SpecIcon } from '../data'

export const SPEC_ICONS: Record<SpecIcon, LucideIcon> = {
  fuel: Fuel,
  year: CalendarDays,
  accel: Gauge,
  body: Bike,
  engine: Engine,
  range: Milestone,
  power: Zap,
  weight: Weight,
  seat: Ruler,
}
