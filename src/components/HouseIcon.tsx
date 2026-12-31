import { memo } from 'react'

/**
 * Shared symbol definitions for the small house illustration.
 * Render once (hidden) and reference via <use href="#hij-house">.
 */
export function HouseDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <symbol id="hij-house" viewBox="0 0 48 48">
          {/* ground */}
          <ellipse cx="24" cy="42.5" rx="17" ry="2.4" fill="#d3e2d5" />
          {/* dome */}
          <path
            d="M24 5c6.2 0 11 4.6 11 10.4 0 3.4-1.5 6-3.6 7.8h-14.8c-2.1-1.8-3.6-4.4-3.6-7.8C16 9.6 17.8 5 24 5z"
            fill="#276049"
          />
          <path
            d="M24 5c6.2 0 11 4.6 11 10.4 0 3.4-1.5 6-3.6 7.8h-14.8c-2.1-1.8-3.6-4.4-3.6-7.8C16 9.6 17.8 5 24 5z"
            fill="url(#hij-dome-shade)"
            opacity="0.25"
          />
          <defs>
            <linearGradient id="hij-dome-shade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#0f2f24" />
            </linearGradient>
          </defs>
          {/* finial */}
          <circle cx="24" cy="4.4" r="1.6" fill="#b08a3c" />
          {/* body */}
          <path
            d="M9 22h30v15.5c0 1.4-1.1 2.5-2.5 2.5h-25c-1.4 0-2.5-1.1-2.5-2.5V22z"
            fill="#fffdf7"
            stroke="#cbbd9d"
            strokeWidth="1"
          />
          {/* arched door */}
          <path
            d="M20.4 40V30.2c0-2.5 1.6-4.3 3.6-4.3s3.6 1.8 3.6 4.3V40h-7.2z"
            fill="#276049"
          />
          <path
            d="M21.6 40V30.6c0-1.8 1-3.1 2.4-3.1s2.4 1.3 2.4 3.1V40h-4.8z"
            fill="#143f33"
          />
          {/* windows */}
          <path
            d="M13.5 27.5c0-1.5.9-2.6 2.2-2.6s2.2 1.1 2.2 2.6v3h-4.4v-3z"
            fill="#d9bd85"
          />
          <path
            d="M30.1 27.5c0-1.5.9-2.6 2.2-2.6s2.2 1.1 2.2 2.6v3h-4.4v-3z"
            fill="#d9bd85"
          />
          {/* small tree */}
          <rect x="6.2" y="33" width="1.6" height="7" rx="0.8" fill="#8a6f4d" />
          <circle cx="7" cy="30.5" r="4.4" fill="#3f7d63" />
          <circle cx="4.8" cy="32.5" r="2.6" fill="#a8bfae" />
          {/* bush */}
          <circle cx="41.5" cy="36.5" r="4" fill="#a8bfae" />
          <circle cx="38.5" cy="38" r="2.4" fill="#3f7d63" />
        </symbol>
      </defs>
    </svg>
  )
}

export const HouseIcon = memo(function HouseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <use href="#hij-house" />
    </svg>
  )
})
