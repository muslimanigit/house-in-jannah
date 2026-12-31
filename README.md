# The House in Jannah | Shtëpia në Xhenet

> A bilingual Islamic reminder about the virtue of praying twelve regular voluntary Sunnah rak'ahs during the day and night, based on an authentic hadith in Sahih Muslim.

**Languages:** English and Albanian  
**Project type:** Free, bilingual Islamic web application  
**Main topic:** Sunnah prayers, consistency in worship, and the reward of a house in Jannah  
**Hadith reference:** Sahih Muslim 728a

---

# English

## About the Project

**The House in Jannah** is a simple, bilingual web application created to remind Muslims of the virtue of praying twelve regular voluntary Sunnah rak'ahs during the day and night.

The project is inspired by a hadith narrated by Umm Habibah (may Allah be pleased with her), in which the Prophet Muhammad ﷺ gives glad tidings of a house being built in Paradise for the person who prays twelve rak'ahs during the day and night.

The application allows visitors to select a number of days and visualize those days through a collection of beautiful house illustrations. It also displays the corresponding number of Sunnah rak'ahs, explains their daily distribution, and provides the original hadith reference.

The goal is simple: to make this beautiful act of worship more visible, memorable, and easier to incorporate into everyday life.

## The Hadith and Its Source

Umm Habibah (may Allah be pleased with her) reported that she heard the Messenger of Allah ﷺ say:

> "Whoever prays twelve rak'ahs during the day and night, a house will be built for them in Paradise."

**Source:** Sahih Muslim, Hadith 728a.

The wording displayed in this application is an English translation of the meaning of the hadith. Translations may differ between publications.

The twelve rak'ahs referred to are the regular voluntary prayers commonly known as **Sunan al-Rawatib**. They are performed in addition to the five obligatory daily prayers, not instead of them.

## The Twelve Sunnah Rak'ahs

The application presents the following commonly taught distribution:

| Prayer | Timing | Rak'ahs |
|---|---|---:|
| Fajr | Before the obligatory prayer | 2 |
| Dhuhr | Before the obligatory prayer | 4 |
| Dhuhr | After the obligatory prayer | 2 |
| Maghrib | After the obligatory prayer | 2 |
| Isha | After the obligatory prayer | 2 |
| **Total** | | **12** |

These are voluntary prayers. They do not replace any of the five obligatory prayers.

## How the Visualization Works

Visitors can select a period between **1 and 3,650 days**.

The application then displays:

- One symbolic house illustration for each selected day.
- The total number of selected days.
- The corresponding number of Sunnah rak'ahs, calculated at twelve per day.
- The daily distribution of the twelve rak'ahs.
- Inspirational reminders encouraging consistency in worship.

### Examples

| Selected Period | House Illustrations | Total Sunnah Rak'ahs |
|---|---:|---:|
| 7 days | 7 | 84 |
| 30 days | 30 | 360 |
| 90 days | 90 | 1,080 |
| 1 year (365 days) | 365 | 4,380 |
| 5 years (1,825 days) | 1,825 | 21,900 |
| 10 years (3,650 days) | 3,650 | 43,800 |

The rak'ah totals are calculated by multiplying the selected number of days by twelve. They illustrate what maintaining this daily practice over the selected period would look like.

### Understanding the House Illustrations

Each house represents one day in your journey of consistency. The illustrations are symbolic and do not represent the number of houses promised in Jannah.

The hadith promises a house in Paradise for those who pray twelve rak'ahs during the day and night. It does not specify that an additional house is earned for every day the prayers are repeated.

The illustrations are intended to inspire consistency, not to measure or calculate spiritual reward. They are artistic representations and do not depict the actual appearance of Jannah.

## Features

- **Bilingual interface:** Available in English and Albanian.
- **Interactive day selector:** Select a period between 1 and 3,650 days.
- **House visualization:** One individual house illustration for each selected day.
- **Sunnah rak'ah calculator:** Displays the total based on twelve rak'ahs per day.
- **Hadith reference:** Displays the source and narrator.
- **Prayer breakdown:** Explains the commonly taught distribution of the twelve Sunnah rak'ahs.
- **Responsive design:** Works on mobile, tablet, and desktop.
- **Saved preferences:** Remembers the selected language and number of days using browser local storage.

## Design Principles

The application should feel peaceful, elegant, respectful, and easy to understand.

The main design principles are:

- Use a clean white, warm-white, or ivory background.
- Prefer refined architectural illustrations over cartoon-style graphics.
- Keep the house visualization spacious and organized.
- Make the selected number of days immediately visible.
- Use subtle Islamic architectural references and decorative details.
- Prioritize readability, accessibility, and performance.
- Avoid gamification, leaderboards, points, competition, or reward systems.
- Never imply that the application can measure spiritual achievement or divine reward.

## Technology

The project is designed as a lightweight client-side web application.

The implementation may use:

- React or Next.js
- TypeScript
- Tailwind CSS
- CSS and SVG for visual elements
- Browser `localStorage` for saving user preferences

The core experience does not require user accounts, a backend, or a database.

The actual repository dependencies and architecture should be treated as authoritative.

## Running Locally

Make sure Node.js and a package manager are installed.

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project
cd <project-directory>

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL displayed by the development server.

To create a production build:

```bash
npm run build
```

The exact commands depend on the scripts defined in `package.json`. If the project uses pnpm, yarn, or bun, use the corresponding package manager.

## Accessibility and Performance

Contributions should preserve the following:

- Semantic headings and meaningful page structure.
- Keyboard-accessible controls and visible focus states.
- Accessible labels for the day selector, slider, and language switcher.
- Sufficient contrast between text and backgrounds.
- Responsive layouts for small screens.
- Efficient rendering when thousands of house illustrations are displayed.
- Support for reduced motion when animations are used.
- Descriptive alternative text for meaningful images.
- Decorative images should be hidden from assistive technologies.

## Frequently Asked Questions

**What is the purpose of this application?**

It is an Islamic reminder about the virtue of praying twelve regular Sunnah rak'ahs during the day and night, based on Sahih Muslim 728a.

**Are the twelve rak'ahs obligatory?**

No. They are voluntary Sunnah prayers performed in addition to the five obligatory prayers.

**Do I have to pray all twelve rak'ahs at once?**

No. They are distributed throughout the day and night around the obligatory prayers, as shown in the prayer breakdown.

**What does each house represent?**

Each house represents one selected day in the visualization. The houses are symbolic illustrations, not a calculation of the number of houses a person will receive in Jannah.

**Does the application track my prayers?**

No. The application does not track, verify, or record whether a person has performed any prayer. It is a visualization tool and an Islamic reminder.

**Does the application calculate my reward?**

No. A person's reward is with Allah. The application does not calculate or quantify the reward in the Hereafter.

**Do the house illustrations represent actual descriptions of houses in Paradise?**

No. They are artistic and symbolic illustrations, not depictions of Jannah.

**Is the application available in Albanian?**

Yes. The application provides both English and Albanian interfaces.

## Project Keywords and Topics

Islamic reminder, Islam, Jannah, Paradise, house in Jannah, twelve rak'ahs, 12 rakahs, twelve Sunnah prayers, Sunnah prayer, voluntary salah, salah, salat, Sunan al-Rawatib, Rawatib, daily prayers, Fajr, Dhuhr, Maghrib, Isha, Sahih Muslim 728a, Umm Habibah, consistency in worship, Islamic web application, Albanian Islamic resources, Shtëpia në Xhenet, namaz sunet, dymbëdhjetë rekate, dymbëdhjetë rekate sunet.

## Contributing

Contributions that improve accessibility, translation quality, performance, visual clarity, and technical reliability are welcome.

Please preserve religious accuracy and the clarification about the symbolic house illustrations when modifying the text, interface, calculations, or visuals.

Before submitting a change:

1. Verify that the English and Albanian versions communicate the same meaning.
2. Check that the prayer distribution remains correct.
3. Do not introduce claims about guaranteed or accumulating houses in Jannah.
4. Test the application on mobile and desktop.
5. Ensure large day selections remain usable and performant.

## Disclaimer

This project is an educational and inspirational reminder based on the cited hadith. It is not a fatwa or religious ruling. The house illustrations are symbolic and do not represent a calculation of divine reward.

May Allah grant us sincerity, consistency in worship, and a house in Jannah.

---

# Shqip

## Rreth Projektit

**Shtëpia në Xhenet** është një aplikacion i thjeshtë dhe dygjuhësh, i krijuar për t'ua kujtuar myslimanëve vlerën e faljes së dymbëdhjetë rekateve sunet gjatë ditës dhe natës.

Projekti bazohet në një hadith të transmetuar nga Ummu Habibeja (Allahu qoftë i kënaqur me të), në të cilin i Dërguari i Allahut ﷺ përgëzon me një shtëpi në Xhenet atë që fal dymbëdhjetë rekate gjatë ditës dhe natës.

Aplikacioni u mundëson vizitorëve të zgjedhin një numër ditësh dhe t'i paraqesin ato në mënyrë simbolike përmes një koleksioni ilustrimesh të bukura të shtëpive. Gjithashtu, paraqet numrin përkatës të rekateve sunet, shpjegon ndarjen e tyre gjatë ditës dhe ofron referencën e hadithit.

Qëllimi është ta bëjë këtë vepër të bukur të adhurimit më të kuptueshme, më të afërt dhe më të lehtë për t'u ruajtur si pjesë e jetës së përditshme.

## Hadithi dhe Burimi

Ummu Habibeja (Allahu qoftë i kënaqur me të) transmeton se e ka dëgjuar të Dërguarin e Allahut ﷺ duke thënë:

> "Kush i fal dymbëdhjetë rekate gjatë ditës dhe natës, do t'i ndërtohet një shtëpi në Xhenet."

**Burimi:** Sahih Muslim, hadithi 728a.

Teksti i paraqitur në aplikacion është përkthim i kuptimit të hadithit. Formulimi mund të ndryshojë nga një përkthim në tjetrin.

Dymbëdhjetë rekatet për të cilat bëhet fjalë janë namazet vullnetare sunet, të njohura si **es-Sunen er-Rawatib**. Ato falen krahas pesë namazeve farze dhe nuk i zëvendësojnë ato.

## Dymbëdhjetë Rekatet Sunet

Aplikacioni paraqet këtë ndarje të zakonshme të dymbëdhjetë rekateve:

| Namazi | Koha | Rekate |
|---|---|---:|
| Sabahu | Para namazit farz | 2 |
| Dreka | Para namazit farz | 4 |
| Dreka | Pas namazit farz | 2 |
| Akshami | Pas namazit farz | 2 |
| Jacia | Pas namazit farz | 2 |
| **Gjithsej** | | **12** |

Këto janë namaze vullnetare sunet. Ato nuk e zëvendësojnë asnjërin prej pesë namazeve farze.

## Si Funksionon Paraqitja Vizuale?

Vizitori mund të zgjedhë një periudhë prej **1 deri në 3,650 ditë**.

Aplikacioni më pas paraqet:

- Një ilustrim simbolik të një shtëpie për secilën ditë të zgjedhur.
- Numrin e përgjithshëm të ditëve.
- Numrin përkatës të rekateve sunet, duke llogaritur dymbëdhjetë rekate në ditë.
- Ndarjen ditore të dymbëdhjetë rekateve.
- Mesazhe të shkurtra që nxisin vazhdimësinë në adhurim.

### Disa Shembuj

| Periudha e Zgjedhur | Ilustrime të Shtëpive | Gjithsej Rekate Sunet |
|---|---:|---:|
| 7 ditë | 7 | 84 |
| 30 ditë | 30 | 360 |
| 90 ditë | 90 | 1,080 |
| 1 vit (365 ditë) | 365 | 4,380 |
| 5 vjet (1,825 ditë) | 1,825 | 21,900 |
| 10 vjet (3,650 ditë) | 3,650 | 43,800 |

Numri i rekateve llogaritet duke shumëzuar numrin e ditëve të zgjedhura me dymbëdhjetë. Këto shifra paraqesin se si do të dukej vazhdimi i këtij adhurimi të përditshëm gjatë periudhës së zgjedhur.

### Kuptimi i Ilustrimeve të Shtëpive

Secila shtëpi përfaqëson një ditë në rrugën tënde të përkushtimit. Ilustrimet janë simbolike dhe nuk paraqesin numrin e shtëpive të premtuara në Xhenet.

Hadithi përgëzon me një shtëpi në Xhenet ata që falin dymbëdhjetë rekate gjatë ditës dhe natës. Në të nuk thuhet se njeriu fiton nga një shtëpi shtesë për çdo ditë që i fal këto namaze.

Ilustrimet synojnë të nxisin vazhdimësinë në adhurim, e jo të matin apo llogarisin shpërblimin fetar. Ato janë paraqitje artistike dhe nuk përshkruajnë pamjen e vërtetë të Xhenetit.

## Veçoritë Kryesore

- **Ndërfaqe në dy gjuhë:** E disponueshme në shqip dhe anglisht.
- **Zgjedhja e ditëve:** Përdoruesi mund të zgjedhë një periudhë prej 1 deri në 3,650 ditë.
- **Paraqitja e shtëpive:** Një ilustrim i veçantë për secilën ditë të zgjedhur.
- **Llogaritja e rekateve:** Paraqet numrin e përgjithshëm të rekateve, bazuar në dymbëdhjetë rekate në ditë.
- **Referenca e hadithit:** Paraqet burimin dhe transmetuesen.
- **Ndarja e namazeve:** Shpjegon ndarjen e zakonshme të dymbëdhjetë rekateve sunet.
- **Dizajn përshtatës:** Funksionon në telefona, tableta dhe kompjuterë.
- **Ruajtja e preferencave:** Gjuha dhe numri i ditëve mund të ruhen në memorien lokale të shfletuesit.

## Parimet e Dizajnit

Aplikacioni duhet të ketë një pamje të qetë, elegante, të përmbajtur dhe të lehtë për t'u kuptuar.

- Përdor një sfond të pastër, të bardhë të ngrohtë ose ngjyrë fildishi.
- Prefero ilustrime elegante arkitekturore në vend të shtëpive vizatimore.
- Mbaje hapësirën me shtëpi të rregullt dhe të bollshme.
- Bëje të qartë numrin e ditëve të zgjedhura.
- Përdor elemente të përmbajtura të arkitekturës islame dhe detaje të lehta dekorative.
- Jep përparësi lexueshmërisë, qasjes për të gjithë përdoruesit dhe shpejtësisë.
- Shmang pikët, renditjet, garat dhe elementet e lojërave.
- Mos përdor dizajn apo formulime që lënë të kuptohet se aplikacioni mund ta masë përkushtimin fetar ose shpërblimin tek Allahu.

## Teknologjitë

Projekti është menduar si një aplikacion i lehtë ueb, që funksionon kryesisht në anën e klientit.

Teknologjitë e mundshme përfshijnë:

- React ose Next.js
- TypeScript
- Tailwind CSS
- CSS ose SVG për elementet vizuale
- `localStorage` i shfletuesit për ruajtjen e preferencave të përdoruesit

Për funksionet kryesore nuk nevojiten llogari përdoruesish, backend apo databazë.

Teknologjitë dhe arkitektura reale të projektit përcaktohen nga kodi burimor dhe `package.json`.

## Ekzekutimi në Kompjuterin Lokal

Sigurohu që Node.js dhe një menaxhues paketash janë të instaluar.

```bash
# Klonoje projektin
git clone <repository-url>

# Hyr në dosjen e projektit
cd <project-directory>

# Instalo varësitë
npm install

# Nise serverin për zhvillim
npm run dev
```

Hape adresën lokale që shfaqet në terminal.

Për të krijuar versionin për publikim:

```bash
npm run build
```

Komandat e sakta varen nga skriptet në `package.json`. Nëse projekti përdor pnpm, yarn ose bun, përdor komandat përkatëse.

## Qasja dhe Performanca

Çdo kontribut duhet t'i ruajë këto parime:

- Tituj dhe strukturë semantike të faqes.
- Kontrollet të mund të përdoren edhe me tastierë.
- Etiketa të qarta për zgjedhjen e ditëve, rrëshqitësin dhe ndërrimin e gjuhës.
- Kontrast të mjaftueshëm mes tekstit dhe sfondit.
- Pamje të përshtatshme për ekrane të vogla.
- Paraqitje efikase edhe kur zgjidhen mijëra ditë.
- Mbështetje për reduktimin e animacioneve kur përdoruesi e ka aktivizuar këtë preferencë.
- Tekst alternativ për imazhet me rëndësi.
- Imazhet dekorative duhet të fshihen nga lexuesit e ekranit.

## Pyetje të Shpeshta

**Cili është qëllimi i këtij aplikacioni?**

Është një kujtesë islame për vlerën e faljes së dymbëdhjetë rekateve sunet gjatë ditës dhe natës, bazuar në hadithin në Sahih Muslim 728a.

**A janë dymbëdhjetë rekatet farz?**

Jo. Ato janë namaze vullnetare sunet dhe falen përveç pesë namazeve farze.

**A duhet t'i fal të dymbëdhjetë rekatet përnjëherë?**

Jo. Ato falen në kohë të ndryshme gjatë ditës dhe natës, sipas ndarjes së paraqitur në aplikacion.

**Çfarë përfaqëson secila shtëpi?**

Secila shtëpi përfaqëson një ditë të zgjedhur në paraqitjen vizuale. Shtëpitë janë ilustrime simbolike dhe nuk paraqesin një llogaritje të numrit të shtëpive që njeriu do të marrë në Xhenet.

**A i përcjell aplikacioni namazet që i fal?**

Jo. Aplikacioni nuk i përcjell, verifikon apo regjistron namazet. Ai është një mjet vizual dhe një kujtesë islame.

**A e llogarit aplikacioni shpërblimin tim?**

Jo. Shpërblimi i njeriut është tek Allahu. Aplikacioni nuk e llogarit dhe nuk e përcakton shpërblimin në botën tjetër.

**A paraqesin ilustrimet pamjen e vërtetë të një shtëpie në Xhenet?**

Jo. Ilustrimet janë artistike dhe simbolike. Ato nuk pretendojnë ta paraqesin Xhenetin.

**A është aplikacioni i disponueshëm në shqip?**

Po. Ndërfaqja është e disponueshme në shqip dhe anglisht.

## Fjalë Kyçe dhe Tema të Projektit

Kujtesë islame, Islam, Xhenet, shtëpi në Xhenet, dymbëdhjetë rekate, 12 rekate, namaze sunet, sunetet e rregullta, es-Sunen er-Rawatib, namaz vullnetar, namaz, sabahu, dreka, akshami, jacia, Sahih Muslim 728a, Ummu Habibe, vazhdimësi në adhurim, aplikacion islam, burime islame në shqip, The House in Jannah.

## Kontributet në Projekt

Kontributet që përmirësojnë qasjen, cilësinë e përkthimit, performancën, qartësinë vizuale dhe besueshmërinë teknike janë të mirëseardhura.

Gjatë ndryshimit të teksteve, ndërfaqes, llogaritjeve apo ilustrimeve, duhet të ruhet saktësia fetare dhe sqarimi se shtëpitë e paraqitura janë simbolike.

Para se të dërgosh një ndryshim:

1. Kontrollo që versionet në të dy gjuhët përcjellin të njëjtin kuptim.
2. Verifiko që ndarja e rekateve është e saktë.
3. Mos shto pretendime për shtëpi të garantuara ose që grumbullohen në Xhenet.
4. Testoje aplikacionin në telefon dhe kompjuter.
5. Kontrollo që zgjedhjet me numër të madh ditësh funksionojnë pa probleme.

## Sqarim

Ky projekt është një kujtesë edukative dhe frymëzuese, e bazuar në hadithin e cituar. Ai nuk është fetva apo vendim fetar. Ilustrimet e shtëpive janë simbolike dhe nuk paraqesin një llogaritje të shpërblimit tek Allahu.

Allahu na dhëntë sinqeritet, qëndrueshmëri në adhurim dhe na dhuroftë një shtëpi në Xhenet.

---

# Repository Metadata

## Suggested GitHub Repository Description

**English:**

A bilingual Islamic reminder about the twelve regular Sunnah rak'ahs and the hadith promising a house in Jannah. Includes a symbolic day-by-day visualization.

**Shqip:**

Një kujtesë islame në shqip dhe anglisht për dymbëdhjetë rekatet sunet dhe hadithin që përgëzon me një shtëpi në Xhenet. Përmban një paraqitje simbolike të ditëve.

## Suggested GitHub Topics

```text
islam
islamic
jannah
sunnah
salah
prayer
hadith
sahih-muslim
rawatib
islamic-reminder
albanian
shqip
react
nextjs
typescript
```

## Suggested Search Engine Description

Explore the virtue of praying twelve regular Sunnah rak'ahs each day and night, based on Sahih Muslim 728a. A simple bilingual Islamic reminder in English and Albanian, with a symbolic day-by-day visualization.

## Canonical Project Information

- **Project name:** The House in Jannah | Shtëpia në Xhenet
- **Subject:** Twelve regular voluntary Sunnah rak'ahs (Sunan al-Rawatib).
- **Primary religious source:** Sahih Muslim 728a.
- **Narrator:** Umm Habibah (may Allah be pleased with her).
- **Daily distribution:** 2 before Fajr, 4 before Dhuhr, 2 after Dhuhr, 2 after Maghrib, and 2 after Isha.
- **Languages:** English and Albanian.
- **Visualization:** One symbolic house illustration per selected day.
- **Important clarification:** The illustrations represent selected days, not the number of houses promised in Jannah.
- **Rak'ah calculation:** The selected number of days multiplied by twelve. The application does not track prayers or calculate divine reward.