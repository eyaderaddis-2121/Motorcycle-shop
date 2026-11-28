import { useId } from 'react'

import { shade } from '../../lib/color'

/** Head-on view of a naked bike, used by the colour picker card. */
export function BikeFront({ color, className }: { color: string; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const light = shade(color, 0.35)
  const dark = shade(color, -0.4)
  return (
    <svg viewBox="0 0 300 420" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-p`} x1="0" x2="1">
          <stop offset="0" stopColor={dark} />
          <stop offset="0.5" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <radialGradient id={`${id}-s`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.3" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="404" rx="70" ry="10" fill={`url(#${id}-s)`} />
      {/* rear tyre peeking */}
      <rect x="128" y="250" width="44" height="150" rx="22" fill="#151515" />
      {/* engine and radiator wings */}
      <path d="M78 190 L 116 182 L 124 290 L 92 300 Z" fill="#232323" />
      <path d="M222 190 L 184 182 L 176 290 L 208 300 Z" fill="#232323" />
      <path d="M60 170 C 70 150 100 146 118 156 L 116 226 L 76 236 C 62 220 56 192 60 170 Z" fill={`url(#${id}-p)`} />
      <path d="M240 170 C 230 150 200 146 182 156 L 184 226 L 224 236 C 238 220 244 192 240 170 Z" fill={`url(#${id}-p)`} />
      {/* tank */}
      <path d="M96 130 C 110 104 190 104 204 130 L 196 176 L 104 176 Z" fill={`url(#${id}-p)`} />
      {/* fork */}
      <rect x="104" y="150" width="14" height="110" rx="7" fill="#222" />
      <rect x="182" y="150" width="14" height="110" rx="7" fill="#222" />
      <rect x="106" y="250" width="10" height="80" rx="5" fill="#c99a2e" />
      <rect x="184" y="250" width="10" height="80" rx="5" fill="#c99a2e" />
      {/* front tyre and fender */}
      <rect x="132" y="270" width="36" height="134" rx="18" fill="#101010" />
      <path d="M116 286 C 118 268 182 268 184 286 L 178 316 L 122 316 Z" fill={`url(#${id}-p)`} />
      {/* headlight */}
      <path d="M118 160 C 118 140 182 140 182 160 L 176 214 C 166 226 134 226 124 214 Z" fill="#171717" />
      <path d="M128 170 C 140 162 160 162 172 170" fill="none" stroke="#f5f5f5" strokeWidth="4" strokeLinecap="round" />
      <path d="M134 200 C 144 206 156 206 166 200" fill="none" stroke="#f5f5f5" strokeWidth="3" strokeLinecap="round" />
      {/* bars and mirrors */}
      <path d="M30 110 C 80 100 120 104 150 104 C 180 104 220 100 270 110" fill="none" stroke="#1a1a1a" strokeWidth="9" strokeLinecap="round" />
      <rect x="18" y="104" width="30" height="14" rx="7" fill="#2b2b2b" />
      <rect x="252" y="104" width="30" height="14" rx="7" fill="#2b2b2b" />
      <line x1="64" y1="104" x2="42" y2="40" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" />
      <line x1="236" y1="104" x2="258" y2="40" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" />
      <rect x="20" y="18" width="44" height="28" rx="10" fill="#1a1a1a" />
      <rect x="236" y="18" width="44" height="28" rx="10" fill="#1a1a1a" />
      <rect x="132" y="88" width="36" height="22" rx="6" fill="#111" />
      <rect x="136" y="92" width="28" height="12" rx="3" fill="#3a4654" />
    </svg>
  )
}
