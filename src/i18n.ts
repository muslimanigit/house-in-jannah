export type Lang = 'en' | 'sq'

export interface Preset {
  days: number
  label: string
}

export interface RakatsRow {
  prayer: string
  timing: string
  rakahs: number
}

export const MAX_DAYS = 14600 // 40 years
export const MIN_DAYS = 1
export const RAKATS_PER_DAY = 12

export const t = {
  en: {
    title: 'The House in Jannah',
    locale: 'en-US',
    subtitle:
      'Twelve voluntary rak’ahs spread across your day — a beautiful habit with an extraordinary promise.',
    heroCaption: 'A peaceful home awaits those consistent in worship.',

    hadithKicker: 'From the Sunnah',
    hadithTitle: 'A house in Paradise',
    hadithText:
      '“Whoever prays twelve rak’ahs during the day and night, a house will be built for them in Paradise.”',
    hadithSource: 'Source: Sahih Muslim 728a',
    hadithNarrator: 'Narrated by: Umm Habibah (may Allah be pleased with her)',
    hadithNote:
      'These twelve rak’ahs are voluntary prayers (Sunan al-Rawatib) in addition to the five obligatory prayers. They are distributed throughout the day — you do not need to pray them all at once.',

    selectorLabel: 'How many days would you like to visualize?',
    daysWord: 'days',
    rakahsWord: 'Sunnah rak’ahs',
    inputLabel: 'Number of days',
    sliderLabel: 'Days slider',
    presetsLabel: 'Common durations',
    presets: [
      { days: 7, label: '7 days' },
      { days: 30, label: '30 days' },
      { days: 90, label: '90 days' },
      { days: 180, label: '180 days' },
      { days: 365, label: '1 year' },
      { days: 1825, label: '5 years' },
      { days: 3650, label: '10 years' },
      { days: 5475, label: '15 years' },
      { days: 7300, label: '20 years' },
      { days: 10950, label: '30 years' },
      { days: 14600, label: '40 years' },
    ] as Preset[],

    canvasTitle: (n: number) => `${n.toLocaleString('en-US')} days visualized`,
    canvasNote:
      'Each house represents one day in your consistency journey. This is an illustration, not a calculation of the reward promised in the hadith.',

    statsTitle: 'Your consistency, made visible',
    statDays: 'Days',
    statRakahs: 'Sunnah rak’ahs represented',
    statDaily: 'Daily commitment',
    statDailyValue: '12 rak’ahs',

    rakatsTitle: 'The 12 Sunnah Rak’ahs',
    rakatsSubtitle:
      'The twelve regular voluntary prayers, distributed across the day alongside the obligatory prayers.',
    rakatsTable: [
      { prayer: 'Fajr', timing: 'Before the obligatory prayer', rakahs: 2 },
      { prayer: 'Dhuhr', timing: 'Before the obligatory prayer', rakahs: 4 },
      { prayer: 'Dhuhr', timing: 'After the obligatory prayer', rakahs: 2 },
      { prayer: 'Maghrib', timing: 'After the obligatory prayer', rakahs: 2 },
      { prayer: 'Isha', timing: 'After the obligatory prayer', rakahs: 2 },
    ] as RakatsRow[],
    rakatsTotal: 'Total',
    rakatsNote:
      'These are voluntary prayers in addition to the five obligatory prayers — they never replace them.',

    messages: [
      'Twelve rak’ahs a day. A lifetime of devotion.',
      'Small acts of worship. An extraordinary promise.',
      'Consistency in this life. A house in Jannah, by Allah’s promise.',
      'Start today. Keep going tomorrow.',
      'Imagine maintaining this beautiful habit for a year.',
      'Do not underestimate the value of twelve rak’ahs.',
    ],
    closing:
      'May Allah make us among those who remain consistent in their prayers and grant us houses in Jannah.',

    footer:
      'A peaceful reminder inspired by Sahih Muslim 728a. The house illustrations are symbolic and do not depict Jannah.',
  },

  sq: {
    title: 'Shtëpia në Xhenet',
    locale: 'sq-AL',
    subtitle:
      'Dymbëdhjetë rekate sunet gjatë ditës dhe natës — një adhurim i bukur që lidhet me një premtim madhështor.',
    heroCaption:
      'Një shtëpi në Xhenet për ata që kujdesen për namazin dhe janë të vazhdueshëm në adhurim.',

    hadithKicker: 'Nga Suneti',
    hadithTitle: 'Një shtëpi në Xhenet',
    hadithText:
      '“Kush i fal dymbëdhjetë rekate gjatë ditës dhe natës, do t’i ndërtohet një shtëpi në Xhenet.”',
    hadithSource: 'Burimi: Sahih Muslim, 728a',
    hadithNarrator:
      'Transmeton: Ummu Habibe (Allahu qoftë i kënaqur me të)',
    hadithNote:
      'Këto dymbëdhjetë rekate janë namaze vullnetare sunet (es-Sunen er-Rawatib), që falen përveç pesë namazeve farze. Ato falen në kohë të ndryshme gjatë ditës dhe natës; nuk është e nevojshme të falen të gjitha përnjëherë.',

    selectorLabel: 'Për sa ditë dëshiron ta paraqesësh këtë rrugëtim?',
    daysWord: 'ditë',
    rakahsWord: 'rekate sunet',
    inputLabel: 'Numri i ditëve',
    sliderLabel: 'Zgjidh numrin e ditëve',
    presetsLabel: 'Periudha të gatshme',
    presets: [
      { days: 7, label: '7 ditë' },
      { days: 30, label: '30 ditë' },
      { days: 90, label: '90 ditë' },
      { days: 180, label: '180 ditë' },
      { days: 365, label: '1 vit' },
      { days: 1825, label: '5 vjet' },
      { days: 3650, label: '10 vjet' },
      { days: 5475, label: '15 vjet' },
      { days: 7300, label: '20 vjet' },
      { days: 10950, label: '30 vjet' },
      { days: 14600, label: '40 vjet' },
    ] as Preset[],

    canvasTitle: (n: number) =>
      `${n.toLocaleString('sq-AL')} ditë të paraqitura`,
    canvasNote:
      'Secila shtëpi simbolizon një ditë të këtij rrugëtimi të përkushtimit. Ky është vetëm një ilustrim dhe jo një llogaritje e shpërblimit të premtuar në hadith.',

    statsTitle: 'Përkushtimi yt, i paraqitur në numra',
    statDays: 'Ditë',
    statRakahs: 'Rekate sunet të paraqitura',
    statDaily: 'Angazhimi ditor',
    statDailyValue: '12 rekate',

    rakatsTitle: '12 rekatet sunet',
    rakatsSubtitle:
      'Dymbëdhjetë rekatet e namazeve sunet të rregullta, të shpërndara gjatë ditës dhe natës.',
    rakatsTable: [
      { prayer: 'Sabahu', timing: 'Para namazit farz', rakahs: 2 },
      { prayer: 'Dreka', timing: 'Para namazit farz', rakahs: 4 },
      { prayer: 'Dreka', timing: 'Pas namazit farz', rakahs: 2 },
      { prayer: 'Akshami', timing: 'Pas namazit farz', rakahs: 2 },
      { prayer: 'Jacia', timing: 'Pas namazit farz', rakahs: 2 },
    ] as RakatsRow[],
    rakatsTotal: 'Gjithsej',
    rakatsNote:
      'Këto namaze sunet falen përveç pesë namazeve farze dhe nuk i zëvendësojnë ato.',

    messages: [
      'Dymbëdhjetë rekate në ditë. Një jetë me përkushtim ndaj Allahut.',
      'Vepra që mund të duken të vogla, por që kanë vlerë të madhe tek Allahu.',
      'Qëndrueshmëri në këtë jetë, me shpresën për një shtëpi në Xhenet.',
      'Fillo sot. Vazhdo edhe nesër.',
      'Mendo sa bukur do të ishte ta ruaje këtë adhurim për një vit të tërë.',
      'Mos e nënvlerëso vlerën e dymbëdhjetë rekateve sunet.',
    ],
    closing:
      'Allahu na bëftë prej atyre që janë të rregullt dhe të qëndrueshëm në namaz, dhe na dhuroftë shtëpi në Xhenet.',

    footer:
      'Një kujtesë e frymëzuar nga hadithi në Sahih Muslim, 728a. Ilustrimet e shtëpive janë simbolike dhe nuk paraqesin Xhenetin.',
  },
}

export type Strings = (typeof t)['en']

export const storage = {
  get lang(): Lang {
    try {
      const v = localStorage.getItem('hij-lang')
      return v === 'sq' ? 'sq' : 'en'
    } catch {
      return 'en'
    }
  },
  set lang(v: Lang) {
    try {
      localStorage.setItem('hij-lang', v)
    } catch {
      /* ignore */
    }
  },
  get days(): number | null {
    try {
      const v = Number(localStorage.getItem('hij-days'))
      return Number.isInteger(v) && v >= MIN_DAYS && v <= MAX_DAYS ? v : null
    } catch {
      return null
    }
  },
  set days(v: number) {
    try {
      localStorage.setItem('hij-days', String(v))
    } catch {
      /* ignore */
    }
  },
}
