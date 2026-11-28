import { useId } from 'react'

import type { GearKind } from '../../data'
import { shade } from '../../lib/color'

/** Illustrations for gear and parts. Swap for photos through PHOTOS. */
export function GearArt({ kind, color, className }: { kind: GearKind; color: string; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const light = shade(color, 0.35)
  const dark = shade(color, -0.42)
  const paint = `url(#${id}-p)`
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-p`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.5" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${id}-v`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f1a28" />
          <stop offset="0.6" stopColor="#24425f" />
          <stop offset="1" stopColor="#5a87ad" />
        </linearGradient>
        <linearGradient id={`${id}-m`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1f2f3" />
          <stop offset="0.5" stopColor="#9aa0a6" />
          <stop offset="1" stopColor="#d6d9dc" />
        </linearGradient>
        <radialGradient id={`${id}-s`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="280" rx="110" ry="12" fill={`url(#${id}-s)`} />
      {kind === 'helmet' && (
        <g>
          <path d="M46 196 C 34 108 100 40 180 42 C 252 46 284 112 280 176 C 278 214 262 240 232 252 L 92 258 C 64 252 50 228 46 196 Z" fill={paint} />
          <path d="M70 120 C 100 70 160 56 210 66" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="9" strokeLinecap="round" />
          <path d="M60 200 C 90 186 130 182 160 188" fill="none" stroke="#111" strokeOpacity="0.85" strokeWidth="10" strokeLinecap="round" />
          <path d="M150 108 C 200 94 262 108 280 150 L 276 196 C 240 202 184 198 152 188 C 138 162 138 130 150 108 Z" fill={`url(#${id}-v)`} />
          <path d="M170 118 C 210 110 250 120 266 146" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
          <circle cx="152" cy="150" r="13" fill="#1a1a1a" />
          <path d="M84 244 L 240 240 C 246 252 238 264 224 268 L 96 270 C 82 264 78 254 84 244 Z" fill="#141414" />
          <path d="M220 214 L 262 210 L 258 228 L 224 232 Z" fill="#1a1a1a" />
          <path d="M120 60 C 140 50 168 48 190 52 L 186 64 C 164 60 142 62 124 70 Z" fill="#1a1a1a" />
        </g>
      )}
      {kind === 'jacket' && (
        <g>
          <path d="M104 48 L 150 64 L 196 48 L 244 78 L 268 210 L 236 216 L 222 128 L 220 262 L 80 262 L 78 128 L 64 216 L 32 210 L 56 78 Z" fill={paint} />
          <path d="M104 48 L 150 64 L 196 48 L 182 92 L 150 76 L 118 92 Z" fill={shade(color, 0.15)} />
          <line x1="150" y1="76" x2="150" y2="262" stroke="#9aa0a6" strokeWidth="3" />
          <path d="M80 150 L 140 150 M 160 150 L 220 150" stroke="#e4252f" strokeWidth="5" />
          <rect x="96" y="190" width="34" height="6" rx="3" fill="#000" fillOpacity="0.4" />
          <rect x="170" y="190" width="34" height="6" rx="3" fill="#000" fillOpacity="0.4" />
          <path d="M56 78 L 78 128" stroke="#000" strokeOpacity="0.25" strokeWidth="3" />
          <path d="M244 78 L 222 128" stroke="#000" strokeOpacity="0.25" strokeWidth="3" />
        </g>
      )}
      {kind === 'gloves' && (
        <g>
          {[0, 1].map((i) => (
            <g key={i} transform={i ? 'translate(300 0) scale(-1 1) translate(-6 12)' : ''}>
              <path d="M70 262 L 66 170 C 60 150 62 120 72 108 L 76 62 C 77 52 92 52 93 62 L 96 104 L 100 48 C 101 38 117 38 118 48 L 118 102 L 124 54 C 125 44 141 45 141 56 L 138 108 L 146 74 C 148 64 162 66 161 76 L 152 150 C 150 170 146 184 140 196 L 142 262 Z" fill={paint} />
              <path d="M76 120 L 140 122" stroke="#000" strokeOpacity="0.35" strokeWidth="14" strokeLinecap="round" />
              <rect x="68" y="218" width="76" height="12" rx="6" fill="#e4252f" />
            </g>
          ))}
        </g>
      )}
      {kind === 'boots' && (
        <g>
          <path d="M104 40 L 186 40 L 190 186 C 220 192 252 206 262 228 L 264 262 L 92 262 L 92 230 C 96 170 98 100 104 40 Z" fill={paint} />
          <rect x="88" y="252" width="180" height="16" rx="6" fill="#0d0d0d" />
          <path d="M104 80 L 186 80 M 104 130 L 186 130" stroke="#e4252f" strokeWidth="5" />
          <circle cx="150" cy="200" r="16" fill="#3a3a3a" stroke="#555" strokeWidth="3" />
          <path d="M226 216 L 262 230 L 262 250 L 236 244 Z" fill="#9aa0a6" />
        </g>
      )}
      {kind === 'bag' && (
        <g>
          <path d="M60 110 C 60 92 72 84 90 84 L 210 84 C 228 84 240 92 240 110 L 246 246 C 246 256 240 262 228 262 L 72 262 C 60 262 54 256 54 246 Z" fill={paint} />
          <path d="M84 84 C 84 50 216 50 216 84" fill="none" stroke="#141414" strokeWidth="12" />
          <rect x="70" y="120" width="160" height="12" rx="6" fill="#e4252f" />
          <path d="M96 160 L 204 160 L 200 230 L 100 230 Z" fill="#000" fillOpacity="0.22" />
          <rect x="134" y="100" width="32" height="48" rx="6" fill="#141414" />
        </g>
      )}
      {kind === 'exhaust' && (
        <g transform="rotate(-18 150 150)">
          <path d="M20 160 L 70 160" stroke={`url(#${id}-m)`} strokeWidth="26" strokeLinecap="round" />
          <path d="M70 120 L 250 110 C 270 110 280 130 280 150 C 280 172 270 190 250 190 L 70 184 C 60 170 60 134 70 120 Z" fill={`url(#${id}-m)`} />
          <path d="M248 110 C 268 110 280 130 280 150 C 280 172 268 190 248 190 C 236 170 236 130 248 110 Z" fill="#1c1c1c" />
          <circle cx="258" cy="150" r="16" fill="#0c0c0c" />
          <path d="M90 130 L 230 124" stroke="#fff" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
          <rect x="120" y="140" width="70" height="20" rx="4" fill="#1a1a1a" />
          <rect x="126" y="146" width="58" height="8" rx="2" fill="#e4252f" />
        </g>
      )}
    </svg>
  )
}
