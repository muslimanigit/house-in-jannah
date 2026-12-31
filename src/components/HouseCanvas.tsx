import { memo, useMemo } from 'react'
import { HouseIcon } from './HouseIcon'
import type { Strings } from '../i18n'

interface Props {
  days: number
  s: Strings
}

/**
 * The white canvas: one house illustration per selected day.
 * Houses are individual SVG elements in a responsive grid so the
 * visible count always equals the selected number of days.
 */
export const HouseCanvas = memo(function HouseCanvas({ days, s }: Props) {
  const houses = useMemo(() => Array.from({ length: days }, (_, i) => i), [days])
  const animate = days <= 2000

  return (
    <section aria-label={s.canvasTitle(days)} className="mt-16 sm:mt-20">
      <h2 className="text-center font-serif text-3xl font-semibold text-emerald-deep sm:text-4xl">
        {s.canvasTitle(days)}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-ink/60">
        {s.canvasNote}
      </p>

      <div className="mx-auto mt-8 max-w-6xl">
        <div className="max-h-[520px] overflow-y-auto rounded-3xl border border-sand bg-ivory p-4 shadow-[inset_0_2px_18px_rgba(20,63,51,0.05)] sm:p-6">
          <div
            className="grid gap-2 sm:gap-3"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(58px, 1fr))' }}
          >
            {houses.map((i) => (
              <div
                key={i}
                className={`flex items-center justify-center p-1 ${animate ? 'house-cell' : ''}`}
              >
                <HouseIcon className="h-12 w-12 drop-shadow-sm sm:h-14 sm:w-14" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
})
