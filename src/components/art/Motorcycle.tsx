import { useId } from 'react'

import type { BikeShape } from '../../data'
import { shade } from '../../lib/color'

// A side-on motorcycle drawn in SVG, facing right. The body panels take the
// paint colour; everything else (engine, wheels, fork) is fixed. Five shapes
// share the running gear and differ in tank, tail, fairing and wheels.
// Swap for photography through PHOTOS in src/data.ts (see BikeImage).

type WheelSpec = { cx: number; cy: number; r: number; tyre: number; style: 'alloy' | 'wire' }

type ShapeSpec = {
  rear: WheelSpec
  front: WheelSpec
  tank: string
  tail: string
  seat: string
  side?: string
  fender: string
  headlight: string
  fork: [number, number, number, number]
  bar: string
  mirror: [number, number, number, number]
  exhaust: 'side' | 'under' | 'low' | 'high'
  gloss: string
  drl?: string
  taillight: [number, number]
  extras?: 'fairing' | 'adventure' | 'cafe'
}

const SHAPES: Record<BikeShape, ShapeSpec> = {
  cruiser: {
    gloss: 'M 500 236 C 540 206 610 194 668 196',
    drl: 'M 724 214 C 744 226 748 252 736 272',
    taillight: [244, 232],
    rear: { cx: 255, cy: 440, r: 128, tyre: 36, style: 'alloy' },
    front: { cx: 772, cy: 446, r: 121, tyre: 26, style: 'alloy' },
    tank: 'M468 262 C 486 214 572 184 662 186 C 690 187 706 198 712 214 C 716 246 690 276 650 290 L 520 304 C 488 304 466 288 468 262 Z',
    tail: 'M240 228 C 262 226 300 240 340 252 L 476 268 L 470 304 L 336 310 C 300 300 268 276 246 248 Z',
    seat: 'M306 252 C 330 236 372 236 404 246 C 430 254 456 256 482 258 L 476 288 L 334 292 C 318 280 308 266 306 252 Z',
    side: 'M592 292 L 694 266 C 712 270 722 290 716 314 L 692 356 L 628 352 L 598 326 Z',
    fender: 'M688 380 C 714 332 790 318 846 352 L 852 366 C 798 338 734 346 704 390 Z',
    headlight: 'M704 204 C 734 200 756 220 756 248 C 754 274 734 290 714 284 C 700 266 698 226 704 204 Z',
    fork: [694, 188, 772, 446],
    bar: 'M630 172 C 650 160 676 158 704 166',
    mirror: [676, 162, 664, 96],
    exhaust: 'side',
  },
  naked: {
    gloss: 'M 508 228 C 548 202 614 192 668 198',
    drl: 'M 724 224 C 740 236 742 256 732 270',
    taillight: [218, 200],
    rear: { cx: 262, cy: 444, r: 122, tyre: 28, style: 'alloy' },
    front: { cx: 768, cy: 446, r: 121, tyre: 24, style: 'alloy' },
    tank: 'M478 254 C 500 206 588 182 664 190 C 690 194 704 208 706 226 C 700 258 676 280 636 288 L 522 294 C 494 292 476 278 478 254 Z',
    tail: 'M214 196 C 240 200 290 222 336 240 L 482 258 L 476 290 L 340 298 C 300 280 256 240 222 214 Z',
    seat: 'M318 238 C 350 228 400 236 430 246 C 450 252 470 254 488 256 L 480 286 L 342 290 C 330 276 320 256 318 238 Z',
    side: 'M610 290 L 690 272 C 702 280 706 296 700 312 L 684 334 L 630 334 Z',
    fender: 'M694 376 C 720 334 790 324 840 352 L 844 364 C 796 342 736 348 708 388 Z',
    headlight: 'M708 214 C 732 210 748 228 748 250 C 746 270 732 282 716 278 C 704 262 702 232 708 214 Z',
    fork: [692, 192, 768, 446],
    bar: 'M616 168 C 640 156 672 152 708 158',
    mirror: [668, 156, 650, 94],
    exhaust: 'under',
  },
  sport: {
    gloss: 'M 512 226 C 548 204 606 196 650 200',
    taillight: [200, 190],
    rear: { cx: 262, cy: 444, r: 122, tyre: 28, style: 'alloy' },
    front: { cx: 778, cy: 446, r: 121, tyre: 24, style: 'alloy' },
    tank: 'M488 248 C 510 204 590 186 652 192 C 676 196 690 206 692 220 L 676 270 L 528 286 C 500 284 484 268 488 248 Z',
    tail: 'M196 186 C 226 190 286 214 340 232 L 492 252 L 486 284 L 344 292 C 296 270 240 228 204 204 Z',
    seat: 'M336 232 C 370 226 416 236 446 244 C 466 250 484 252 498 254 L 490 282 L 352 286 C 344 270 338 250 336 232 Z',
    fender: 'M704 376 C 730 336 800 326 848 352 L 852 364 C 806 344 746 350 718 388 Z',
    headlight: 'M770 236 L 806 246 L 790 262 L 760 254 Z',
    fork: [706, 192, 778, 446],
    bar: 'M680 214 L 716 208',
    mirror: [752, 206, 770, 176],
    exhaust: 'under',
    extras: 'fairing',
  },
  adventure: {
    gloss: 'M 500 210 C 544 176 620 166 676 170',
    drl: 'M 734 180 C 754 192 758 216 748 232',
    taillight: [222, 200],
    rear: { cx: 262, cy: 438, r: 128, tyre: 24, style: 'wire' },
    front: { cx: 786, cy: 428, r: 138, tyre: 22, style: 'wire' },
    tank: 'M470 230 C 488 176 590 152 668 160 C 700 164 716 180 718 202 C 714 240 688 270 644 282 L 520 292 C 486 290 466 262 470 230 Z',
    tail: 'M218 196 C 250 196 300 210 344 222 L 476 240 L 470 272 L 340 282 C 296 268 252 236 226 214 Z',
    seat: 'M312 214 C 350 202 404 210 440 220 C 458 226 474 228 488 230 L 480 262 L 336 266 C 324 252 314 234 312 214 Z',
    side: 'M602 282 L 700 256 C 716 264 724 286 716 308 L 690 340 L 626 340 Z',
    fender: 'M720 238 L 812 256 L 796 278 L 722 266 Z',
    headlight: 'M716 168 C 744 162 768 178 772 204 C 772 228 756 244 734 242 C 718 222 712 190 716 168 Z',
    fork: [700, 160, 786, 428],
    bar: 'M626 130 C 650 118 680 116 712 124',
    mirror: [670, 122, 654, 60],
    exhaust: 'high',
    extras: 'adventure',
  },
  cafe: {
    gloss: 'M 492 230 C 530 210 600 204 650 206',
    taillight: [240, 238],
    rear: { cx: 262, cy: 446, r: 120, tyre: 24, style: 'wire' },
    front: { cx: 764, cy: 446, r: 120, tyre: 22, style: 'wire' },
    tank: 'M464 246 C 478 212 560 196 640 198 C 676 200 698 212 702 230 C 700 258 676 276 640 282 L 508 290 C 480 288 462 270 464 246 Z',
    tail: 'M236 234 C 260 222 300 222 330 230 L 356 262 L 470 268 L 466 296 L 330 300 C 290 292 254 272 240 252 Z',
    seat: 'M350 236 C 380 232 420 240 444 248 C 456 252 466 254 476 256 L 470 282 L 356 286 C 352 270 350 252 350 236 Z',
    fender: 'M692 380 C 716 340 786 330 834 356 L 838 368 C 790 348 734 354 706 392 Z',
    headlight: '',
    fork: [690, 196, 764, 446],
    bar: 'M650 210 L 700 214',
    mirror: [700, 210, 724, 190],
    exhaust: 'low',
    extras: 'cafe',
  },
}

function Wheel({ w, rim, disc, caliper, spin, id }: { w: WheelSpec; rim: string; disc: boolean; caliper: string; spin: boolean; id: string }) {
  const inner = w.r - w.tyre
  const spokes = w.style === 'alloy' ? 5 : 18
  return (
    <g>
      <circle cx={w.cx} cy={w.cy} r={w.r} fill="#121212" />
      <circle cx={w.cx} cy={w.cy} r={w.r - 4} fill="none" stroke="#262626" strokeWidth="3" />
      <circle cx={w.cx} cy={w.cy} r={w.r - w.tyre * 0.55} fill="none" stroke="#1d1d1d" strokeWidth={w.tyre * 0.3} />
      <circle cx={w.cx} cy={w.cy} r={inner} fill={`url(#${id}-hubwell)`} />
      <circle cx={w.cx} cy={w.cy} r={inner - 2} fill="none" stroke={rim} strokeWidth="6" />
      <g className={spin ? 'wheel-spin' : undefined}>
        {disc && (
          <circle cx={w.cx} cy={w.cy} r={inner * 0.62} fill="none" stroke="#a7abaf" strokeWidth={inner * 0.16} strokeDasharray="3 5" />
        )}
        {Array.from({ length: spokes }, (_, i) => {
          const a = (360 / spokes) * i
          return w.style === 'alloy' ? (
            <g key={i} transform={`rotate(${a} ${w.cx} ${w.cy})`}>
              <path
                d={`M ${w.cx - 5} ${w.cy - 18} C ${w.cx - 14} ${w.cy - inner * 0.5} ${w.cx - 2} ${w.cy - inner * 0.8} ${w.cx - 12} ${w.cy - inner + 3} L ${w.cx - 3} ${w.cy - inner + 3} C ${w.cx + 6} ${w.cy - inner * 0.75} ${w.cx - 4} ${w.cy - inner * 0.45} ${w.cx + 4} ${w.cy - 18} Z`}
                fill={rim}
              />
              <path
                d={`M ${w.cx + 2} ${w.cy - 18} C ${w.cx + 12} ${w.cy - inner * 0.55} ${w.cx + 18} ${w.cy - inner * 0.8} ${w.cx + 16} ${w.cy - inner + 3} L ${w.cx + 24} ${w.cy - inner + 5} C ${w.cx + 26} ${w.cy - inner * 0.75} ${w.cx + 18} ${w.cy - inner * 0.45} ${w.cx + 9} ${w.cy - 16} Z`}
                fill={shade(rim, -0.25)}
              />
            </g>
          ) : (
            <line
              key={i}
              x1={w.cx}
              y1={w.cy}
              x2={w.cx + Math.cos((a * Math.PI) / 180) * (inner - 4)}
              y2={w.cy + Math.sin((a * Math.PI) / 180) * (inner - 4)}
              stroke="#b9bdc1"
              strokeWidth="1.8"
              transform={`rotate(${i % 2 ? 8 : -8} ${w.cx} ${w.cy})`}
            />
          )
        })}
      </g>
      <circle cx={w.cx} cy={w.cy} r="20" fill="#cfd2d5" />
      <circle cx={w.cx} cy={w.cy} r="9" fill="#4b4f53" />
      {disc && <rect x={w.cx + inner * 0.35} y={w.cy - inner * 0.55} width="22" height="40" rx="7" fill={caliper} transform={`rotate(-30 ${w.cx} ${w.cy})`} />}
    </g>
  )
}

export function Motorcycle({
  shape = 'cruiser',
  color = '#d81f26',
  spin = false,
  title,
  className,
}: {
  shape?: BikeShape
  color?: string
  spin?: boolean
  title?: string
  className?: string
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const s = SHAPES[shape]
  const light = shade(color, 0.32)
  const dark = shade(color, -0.38)
  const darker = shade(color, -0.55)
  const rim = shape === 'cruiser' ? '#d9dcdf' : '#2b2b2b'
  const [fx1, fy1, fx2, fy2] = s.fork
  const fmx = fx1 + (fx2 - fx1) * 0.55
  const fmy = fy1 + (fy2 - fy1) * 0.55
  const pivot = { x: 470, y: 392 }

  return (
    <svg viewBox="0 0 1000 600" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`${id}-paint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.45" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1f2f3" />
          <stop offset="0.5" stopColor="#a6abb0" />
          <stop offset="1" stopColor="#d6d9dc" />
        </linearGradient>
        <linearGradient id={`${id}-engine`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b3d40" />
          <stop offset="1" stopColor="#17181a" />
        </linearGradient>
        <radialGradient id={`${id}-hubwell`}>
          <stop offset="0" stopColor="#3a3c3f" />
          <stop offset="1" stopColor="#1b1c1e" />
        </radialGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.32" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="515" cy="570" rx="420" ry="22" fill={`url(#${id}-shadow)`} />

      {/* Rear hugger and plate hanger */}
      <path d={`M ${s.rear.cx + 30} ${s.rear.cy - s.rear.r - 6} C ${s.rear.cx - 40} ${s.rear.cy - s.rear.r - 10} ${s.rear.cx - 80} ${s.rear.cy - 80} ${s.rear.cx - 96} ${s.rear.cy - 40}`} fill="none" stroke="#1b1b1b" strokeWidth="10" strokeLinecap="round" />
      <rect x={s.rear.cx - 128} y={s.rear.cy - 64} width="34" height="44" rx="5" fill="#222" transform={`rotate(-14 ${s.rear.cx - 110} ${s.rear.cy - 40})`} />

      <Wheel w={s.rear} rim={rim} disc caliper="#2f2f2f" spin={spin} id={id} />

      {/* Swingarm and shock */}
      <path d={`M ${pivot.x} ${pivot.y - 18} L ${pivot.x + 16} ${pivot.y + 14} L ${s.rear.cx + 8} ${s.rear.cy + 18} L ${s.rear.cx - 6} ${s.rear.cy - 16} Z`} fill={`url(#${id}-engine)`} />
      <line x1="446" y1="300" x2="410" y2="392" stroke="#d6a419" strokeWidth="13" strokeLinecap="round" />
      <line x1="446" y1="300" x2="410" y2="392" stroke="#8a6a12" strokeWidth="13" strokeDasharray="3 6" strokeLinecap="round" />

      {/* Frame */}
      <path d={`M ${fx1 + 4} ${fy1 + 28} L 470 300 L ${pivot.x} ${pivot.y}`} fill="none" stroke={shape === 'naked' || shape === 'sport' ? color : '#1f1f1f'} strokeWidth="11" strokeLinejoin="round" />
      <path d={`M ${fx1 + 10} ${fy1 + 62} L 520 360`} fill="none" stroke="#1f1f1f" strokeWidth="9" />

      {/* Engine */}
      <path d="M 430 330 L 600 304 L 646 352 L 636 470 L 566 506 L 454 494 L 414 432 Z" fill={`url(#${id}-engine)`} />
      <path d="M 560 256 L 640 236 L 668 304 L 592 324 Z" fill="#2c2e31" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={566 + i * 3} y1={268 + i * 11} x2={644 + i * 3} y2={248 + i * 11} stroke="#46494d" strokeWidth="3" />
      ))}
      <path d="M 450 276 L 526 260 L 546 322 L 468 338 Z" fill="#2c2e31" />
      <circle cx="526" cy="432" r="44" fill={`url(#${id}-metal)`} stroke="#1a1a1a" strokeWidth="4" />
      <circle cx="526" cy="432" r="22" fill="none" stroke="#7b8085" strokeWidth="3" />
      <circle cx="604" cy="414" r="24" fill="#c9cdd1" stroke="#1a1a1a" strokeWidth="3" />
      <path d="M 470 486 L 600 496 L 590 520 L 482 514 Z" fill="#1c1c1c" />
      <circle cx="486" cy="432" r="7" fill="#9a9ea2" />
      <rect x="452" y="424" width="44" height="10" rx="5" fill="#2a2a2a" />

      {/* Exhaust */}
      <path d="M 652 316 C 676 400 652 486 590 512 L 470 522" fill="none" stroke={`url(#${id}-metal)`} strokeWidth="15" strokeLinecap="round" />
      {s.exhaust === 'side' && (
        <g>
          <path d="M 470 522 C 430 516 400 470 420 420" fill="none" stroke={`url(#${id}-metal)`} strokeWidth="15" strokeLinecap="round" />
          <path d="M 318 342 L 432 326 C 446 330 452 352 446 372 L 336 396 C 322 392 312 360 318 342 Z" fill={`url(#${id}-metal)`} stroke="#6f7478" strokeWidth="2" />
          <circle cx="322" cy="356" r="9" fill="#2a2a2a" />
          <circle cx="328" cy="382" r="9" fill="#2a2a2a" />
        </g>
      )}
      {s.exhaust === 'under' && <path d="M 470 522 L 596 530 L 606 552 L 476 546 Z" fill="#3a3c3f" stroke="#1a1a1a" strokeWidth="2" />}
      {s.exhaust === 'low' && <path d="M 470 520 L 300 486 L 296 504 L 470 538 Z" fill={`url(#${id}-metal)`} stroke="#6f7478" strokeWidth="2" />}
      {s.exhaust === 'high' && <path d="M 300 300 L 420 284 L 430 318 L 312 336 Z" fill="#3b3e41" stroke="#1a1a1a" strokeWidth="2" />}

      {/* Radiator */}
      <path d="M 614 262 L 684 250 L 694 334 L 624 344 Z" fill="#1a1a1a" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={618 + i * 1.5} y1={270 + i * 12} x2={688 + i * 1.5} y2={258 + i * 12} stroke="#333" strokeWidth="2" />
      ))}

      {/* Tail, seat, tank */}
      <path d={s.tail} fill={`url(#${id}-paint)`} />
      <path d={s.tail} fill="none" stroke={darker} strokeOpacity="0.35" strokeWidth="2" />
      <path d={`M ${s.taillight[0]} ${s.taillight[1]} l 16 5 l -3 9 l -15 -6 z`} fill="#e4252f" />
      <path d={s.seat} fill="#161616" />
      <path d={s.seat} fill="none" stroke="#2d2d2d" strokeWidth="2" />
      <path d={s.tank} fill={`url(#${id}-paint)`} />
      <path d={s.tank} fill="none" stroke={darker} strokeOpacity="0.3" strokeWidth="2" />
      {s.side && <path d={s.side} fill={dark} />}
      <path d={s.gloss} fill="none" stroke="#fff" strokeOpacity="0.42" strokeWidth="7" strokeLinecap="round" />

      {s.extras === 'fairing' && (
        <g>
          <path d="M 560 300 C 600 236 690 190 762 196 L 810 240 C 806 300 772 352 712 398 L 604 432 L 566 402 Z" fill={`url(#${id}-paint)`} />
          <path d="M 600 330 C 640 290 690 270 740 268 L 724 310 C 684 318 640 340 612 366 Z" fill={dark} />
          <path d="M 690 300 L 742 282 L 750 300 L 700 318 Z" fill="#141414" />
          <path d="M 706 196 C 724 158 760 150 786 168 L 764 200 Z" fill="#2c3846" fillOpacity="0.75" />
          <path d="M 604 432 L 520 446 L 520 470 L 612 456 Z" fill={dark} />
        </g>
      )}
      {s.extras === 'adventure' && (
        <g>
          <path d="M 712 172 C 724 122 752 96 778 104 L 760 172 Z" fill="#3a4654" fillOpacity="0.6" stroke="#222" strokeWidth="2" />
          <path d="M 470 470 L 620 480 L 606 520 L 486 512 Z" fill="#9aa0a6" stroke="#5e6367" strokeWidth="2" />
          <rect x="218" y="186" width="90" height="10" rx="4" fill="#1f1f1f" />
        </g>
      )}
      {s.extras === 'cafe' && (
        <g>
          <circle cx="740" cy="236" r="32" fill={`url(#${id}-metal)`} stroke="#5e6367" strokeWidth="3" />
          <circle cx="748" cy="236" r="22" fill="#f4f1e6" stroke="#9aa0a6" strokeWidth="2" />
        </g>
      )}

      {/* Fork */}
      <line x1={fx1} y1={fy1} x2={fmx} y2={fmy} stroke="#222" strokeWidth="24" strokeLinecap="round" />
      <line x1={fmx} y1={fmy} x2={fx2} y2={fy2} stroke={shape === 'cruiser' || shape === 'sport' ? '#c99a2e' : '#b8bcc0'} strokeWidth="15" strokeLinecap="round" />
      <rect x={fx1 - 20} y={fy1 - 10} width="44" height="16" rx="6" fill="#2a2a2a" transform={`rotate(16 ${fx1} ${fy1})`} />

      <Wheel w={s.front} rim={rim} disc caliper="#b3121b" spin={spin} id={id} />
      <path d={s.fender} fill={shape === 'cruiser' ? '#1d1d1d' : `url(#${id}-paint)`} />

      {/* Headlight, bars, mirror */}
      {s.headlight && <path d={s.headlight} fill="#151515" />}
      {s.drl && <path d={s.drl} fill="none" stroke="#f4f4f4" strokeWidth="4" strokeLinecap="round" />}
      {shape === 'sport' && <path d={s.headlight} fill="#f4f4f4" fillOpacity="0.85" />}
      <path d={s.bar} fill="none" stroke="#1a1a1a" strokeWidth="9" strokeLinecap="round" />
      <line x1={s.mirror[0]} y1={s.mirror[1]} x2={s.mirror[2]} y2={s.mirror[3]} stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" />
      <rect x={s.mirror[2] - 14} y={s.mirror[3] - 26} width="28" height="30" rx="7" fill="#1a1a1a" transform={`rotate(-12 ${s.mirror[2]} ${s.mirror[3]})`} />
    </svg>
  )
}
