import { useState } from 'react'
import { HouseDefs, HouseIcon } from './components/HouseIcon'
import { DaySelector } from './components/DaySelector'
import { HouseCanvas } from './components/HouseCanvas'
import { MAX_DAYS, MIN_DAYS, RAKATS_PER_DAY, storage, t, type Lang } from './i18n'

const clamp = (n: number) =>
  Number.isFinite(n) ? Math.min(MAX_DAYS, Math.max(MIN_DAYS, Math.round(n))) : 30

export default function App() {
  const [lang, setLang] = useState<Lang>(() => storage.lang)
  const [days, setDays] = useState<number>(() => storage.days ?? 30)

  const s = t[lang]
  const message = s.messages[(days - 1) % s.messages.length]
  const totalRakahs = days * RAKATS_PER_DAY

  const changeLang = (l: Lang) => {
    setLang(l)
    storage.lang = l
  }
  const changeDays = (n: number) => {
    const c = clamp(n)
    setDays(c)
    storage.days = c
  }

  return (
    <div className="min-h-screen">
      <HouseDefs />

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-sand/60 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2.5">
            <HouseIcon className="h-8 w-8" />
            <span className="font-serif text-lg font-semibold tracking-wide text-emerald-deep sm:text-xl">
              {s.title}
            </span>
          </a>
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-sand bg-ivory p-1 text-sm"
          >
            {(['en', 'sq'] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => changeLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-3.5 py-1 font-medium uppercase tracking-wider transition ${
                  lang === l
                    ? 'bg-emerald text-ivory shadow-sm'
                    : 'text-ink/60 hover:text-emerald-deep'
                }`}
              >
                {l === 'en' ? 'EN' : 'SQ'}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5">
        {/* Hero */}
        <section className="pt-10 sm:pt-14">
          <div className="overflow-hidden rounded-[28px] border border-sand shadow-[0_30px_80px_-40px_rgba(20,63,51,0.4)]">
            <img
              src="/house-hero.jpg"
              alt={s.heroCaption}
              className="h-auto w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="mt-10 text-center sm:mt-14">
            <h1 className="font-serif text-4xl font-bold leading-tight text-emerald-deep sm:text-6xl">
              {s.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
              {s.subtitle}
            </p>
            <p className="mt-3 text-sm italic text-ink/45">{s.heroCaption}</p>
          </div>
        </section>

        {/* Hadith */}
        <section className="mx-auto mt-16 max-w-3xl sm:mt-20">
          <div className="rounded-3xl border border-sand bg-ivory px-6 py-10 text-center shadow-[0_18px_50px_-30px_rgba(20,63,51,0.35)] sm:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              {s.hadithKicker}
            </p>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-emerald-deep sm:text-3xl">
              {s.hadithTitle}
            </h2>
            <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-ink/85 sm:text-2xl">
              {s.hadithText}
            </blockquote>
            <div className="mt-6 space-y-1 text-sm text-ink/55">
              <p>{s.hadithSource}</p>
              <p>{s.hadithNarrator}</p>
            </div>
            <p className="mx-auto mt-6 max-w-xl border-t border-sand/70 pt-5 text-left text-xs leading-relaxed text-ink/55 sm:text-sm">
              {s.hadithNote}
            </p>
          </div>
        </section>

        {/* Day selector */}
        <section className="mx-auto mt-16 max-w-3xl sm:mt-20">
          <DaySelector days={days} onChange={changeDays} s={s} />
        </section>

        {/* Canvas */}
        <HouseCanvas days={days} s={s} />

        {/* Statistics */}
        <section className="mx-auto mt-16 max-w-4xl sm:mt-20">
          <h2 className="text-center font-serif text-3xl font-semibold text-emerald-deep sm:text-4xl">
            {s.statsTitle}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: s.statDays, value: days.toLocaleString(s.locale) },
              {
                label: s.statRakahs,
                value: totalRakahs.toLocaleString(s.locale),
              },
              { label: s.statDaily, value: s.statDailyValue },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-sand bg-ivory px-6 py-7 text-center"
              >
                <p className="font-serif text-4xl font-semibold text-emerald-deep">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-ink/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Twelve Sunnah rak'ahs */}
        <section className="mx-auto mt-16 max-w-3xl sm:mt-20">
          <h2 className="text-center font-serif text-3xl font-semibold text-emerald-deep sm:text-4xl">
            {s.rakatsTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-ink/60 sm:text-base">
            {s.rakatsSubtitle}
          </p>
          <div className="mt-8 overflow-hidden rounded-3xl border border-sand bg-ivory">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-sand bg-parchment/60 text-xs uppercase tracking-[0.14em] text-ink/55">
                  <th scope="col" className="px-6 py-4 font-medium">
                    {lang === 'en' ? 'Prayer' : 'Namazi'}
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium">
                    {lang === 'en' ? 'Timing' : 'Koha'}
                  </th>
                  <th scope="col" className="px-6 py-4 text-right font-medium">
                    {lang === 'en' ? 'Rak’ahs' : 'Rekatet'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {s.rakatsTable.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-sand/50 last:border-b-0 even:bg-parchment/30"
                  >
                    <td className="px-6 py-4 font-serif text-lg font-semibold text-emerald-deep">
                      {row.prayer}
                    </td>
                    <td className="px-6 py-4 text-ink/70">{row.timing}</td>
                    <td className="px-6 py-4 text-right font-serif text-lg font-semibold text-emerald">
                      {row.rakahs}
                    </td>
                  </tr>
                ))}
                <tr className="bg-sage-light/40">
                  <td
                    colSpan={2}
                    className="px-6 py-4 font-serif text-lg font-bold text-emerald-deep"
                  >
                    {s.rakatsTotal}
                  </td>
                  <td className="px-6 py-4 text-right font-serif text-xl font-bold text-emerald-deep">
                    12
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-center text-xs leading-relaxed text-ink/55 sm:text-sm">
            {s.rakatsNote}
          </p>
        </section>

        {/* Closing */}
        <section className="mx-auto mt-16 max-w-3xl pb-20 sm:mt-24">
          <div className="rounded-[28px] bg-emerald-deep px-8 py-12 text-center text-ivory shadow-[0_30px_80px_-40px_rgba(20,63,51,0.7)] sm:px-14">
            <HouseIcon className="mx-auto h-10 w-10 opacity-90" />
            <p className="mt-6 font-serif text-xl italic leading-relaxed sm:text-2xl">
              {message}
            </p>
            <p className="mx-auto mt-6 max-w-md border-t border-ivory/20 pt-6 text-sm leading-relaxed text-ivory/85 sm:text-base">
              {s.closing}
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-sand/60 py-8">
        <p className="mx-auto max-w-3xl px-5 text-center text-xs leading-relaxed text-ink/45">
          {s.footer}
        </p>
      </footer>
    </div>
  )
}
