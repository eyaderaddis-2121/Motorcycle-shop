import { PAINTS, PHOTOS, type Bike, type Gear } from '../../data'
import { cx } from '../../lib/cx'
import { BikeFront } from './BikeFront'
import { GearArt } from './GearArt'
import { Motorcycle } from './Motorcycle'

/** A bike picture in a paint: the photo from PHOTOS, or the SVG drawing when it is null. */
export function BikeImage({ bike, paint, spin, className, decorative = true, eager }: { bike: Bike; paint: string; spin?: boolean; className?: string; decorative?: boolean; eager?: boolean }) {
  const photo = PHOTOS.bikes[bike.slug]?.[paint] ?? null
  if (photo)
    return (
      <img
        src={photo.src}
        alt={decorative ? '' : photo.alt}
        width={1500}
        height={900}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cx('aspect-[5/3] object-contain drop-shadow-[0_14px_10px_rgb(0_0_0/0.14)] select-none', className)}
        draggable={false}
      />
    )
  return <Motorcycle shape={bike.shape} color={PAINTS[paint]?.hex ?? '#888888'} spin={spin} className={className} title={decorative ? undefined : `${bike.name}, side view`} />
}

/** Head-on view used by the colour card. */
export function FrontImage({ paint, className }: { paint: string; className?: string }) {
  const photo = PHOTOS.fronts[paint] ?? null
  if (photo) return <img src={photo.src} alt="" width={600} height={900} decoding="async" className={cx('aspect-[2/3] object-contain select-none', className)} draggable={false} />
  return <BikeFront color={PAINTS[paint]?.hex ?? '#888888'} className={className} />
}

export function GearImage({ gear, className }: { gear: Gear; className?: string }) {
  const photo = PHOTOS.gear[gear.slug] ?? null
  if (photo) return <img src={photo.src} alt="" width={900} height={900} loading="lazy" decoding="async" className={cx('aspect-square object-contain select-none', className)} draggable={false} />
  return <GearArt kind={gear.kind} color={gear.color} className={className} />
}
