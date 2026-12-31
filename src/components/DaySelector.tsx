import { useEffect, useState, type CSSProperties } from 'react'
import { MAX_DAYS, MIN_DAYS, RAKATS_PER_DAY, type Strings } from '../i18n'

interface Props {
  days: number
  onChange: (days: number) => void
  s: Strings
}

function clamp(n: number) {
  if (!Number.isFinite(n)) return MIN_DAYS
  return Math.min(MAX_DAYS, Math.max(MIN_DAYS, Math.round(n)))
}

export function DaySelector({ days, onChange, s }: Props) {
  const [text, setText] = useState(String(days))

  useEffect(() => {
    setText(String(days))
  }, [days])

  const commit = (raw: string) => {
    const n = Number(raw)
    if (raw.trim() === '' || Number.isNaN(n)) {
      setText(String(days))
      return
    }
    const c = clamp(n)
    setText(String(c))
    if (c !== days) onChange(c)
  }

  const total = days * RAKATS_PER_DAY

  return (
    <div className="rounded-3xl border border-sand bg-ivory p-6 shadow-[0_18px_50px_-30px_rgba(20,63,51,0.35)] sm:p-8">
      <p className="text-center font-serif text-2xl font-semibold text-emerald-deep sm:text-3xl">
        {s.selectorLabel}
      </p>

      <div className="mt-6 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3">
          <label htmlFor="hij-days-input" className="sr-only">
            {s.inputLabel}
          </label>
          <input
            id="hij-days-input"
            type="number"
            inputMode="numeric"
            min={MIN_DAYS}
            max={MAX_DAYS}
            step={1}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
            }}
            className="w-32 rounded-xl border border-sand bg-cream px-4 py-3 text-center font-serif text-3xl font-semibold text-emerald-deep outline-none transition focus:border-emerald focus:ring-2 focus:ring-sage"
          />
          <span className="font-serif text-xl text-ink/70">{s.daysWord}</span>
        </div>

        <p className="text-sm tracking-wide text-ink/60">
          {days.toLocaleString(s.locale)} {s.daysWord} ·{' '}
          {total.toLocaleString(s.locale)} {s.rakahsWord}
        </p>
      </div>

      <div className="mt-6">
        <label htmlFor="hij-days-slider" className="sr-only">
          {s.sliderLabel}
        </label>
        <input
          id="hij-days-slider"
          type="range"
          min={MIN_DAYS}
          max={MAX_DAYS}
          step={1}
          value={days}
          onChange={(e) => onChange(clamp(Number(e.target.value)))}
          style={
            {
              '--fill': `${(((days - MIN_DAYS) / (MAX_DAYS - MIN_DAYS)) * 100).toFixed(2)}%`,
            } as CSSProperties
          }
          className="hij-slider w-full"
        />
        <div className="mt-1 flex justify-between text-[11px] uppercase tracking-wider text-ink/40">
          <span>{MIN_DAYS}</span>
          <span>{MAX_DAYS.toLocaleString(s.locale)}</span>
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-ink/50">
          {s.presetsLabel}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {s.presets.map((p) => {
            const active = days === p.days
            return (
              <button
                key={p.days}
                type="button"
                onClick={() => onChange(p.days)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  active
                    ? 'border-emerald bg-emerald text-ivory shadow-sm'
                    : 'border-sand bg-cream text-ink/70 hover:border-sage hover:text-emerald-deep'
                }`}
              >
                {p.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
