# Product Requirements Document (PRD)
# The House in Jannah | Shtepia ne Xhenet

**Document type:** Product Requirements Document  
**Languages:** English and Albanian (Kosovar Albanian)  
**Product:** Lightweight, responsive, single-page web application  
**Working title:** The House in Jannah / Shtepia ne Xhenet

---

## 1. Product overview

### 1.1 Purpose

Create a beautiful, simple, interactive Islamic reminder that encourages Muslims to establish and consistently maintain the twelve regular Sunnah rak'ahs prayed throughout the day and night.

The experience is based on the authentic hadith in **Sahih Muslim 728a**, narrated by Umm Habibah (may Allah be pleased with her), in which the Prophet Muhammad ﷺ promises a house in Paradise for the person who prays twelve voluntary rak'ahs during the day and night.

The app should help users understand the practice, visualize a period of consistency, and feel inspired to begin or maintain the habit.

### 1.2 Primary objective

Inspire users to pray the twelve regular Sunnah rak'ahs consistently by:

- Explaining the promise mentioned in the authentic hadith.
- Showing how the twelve rak'ahs are distributed throughout the day.
- Letting users choose a number of days and see the corresponding number of rak'ahs.
- Presenting a beautiful, symbolic visualization of a house in Jannah.
- Encouraging consistency without turning worship into a competition or game.

### 1.3 Target audience

Muslims of all ages and levels of religious practice.

### 1.4 Product principles

1. **Religious accuracy first.** All religious claims must be supported by authentic sources.
2. **Inspiration over gamification.** The experience should encourage worship, not introduce points, rankings, streak pressure, or competition.
3. **Visual quality matters.** The house illustration is the emotional centerpiece of the experience.
4. **Simplicity.** The user should understand the purpose and use the main interaction within seconds.
5. **No misleading promises.** The calculator illustrates hypothetical consistency; it must not calculate or imply a guaranteed number of houses in Paradise.

---

## 2. Authentic Islamic source and accuracy requirements

### 2.1 Primary hadith

**Source:** Sahih Muslim 728a  
**Narrator:** Umm Habibah (may Allah be pleased with her)

Meaning of the hadith in English:

> Whoever prays twelve rak'ahs during the day and night, a house will be built for them in Paradise.

Use a reliable published translation where available. If the app uses its own wording, identify it as a translation of the meaning rather than presenting it as a verbatim quotation from a particular published translation.

**Reference:** Sahih Muslim 728a.

### 2.2 Important clarification

The twelve rak'ahs are voluntary prayers in addition to the five obligatory prayers. They are commonly known as the twelve regular Sunnah prayers (Sunan al-Rawatib).

The hadith promises a house in Paradise for praying twelve voluntary rak'ahs during the day and night. It does **not** state that one additional house is guaranteed for every day the person repeats the practice.

Therefore:

- Never calculate the number of houses as `days`.
- Never show one new house for each day, month, or year.
- Never claim that a selected duration guarantees a particular outcome.
- Show one symbolic house as a visual reminder of the promise in the hadith.
- Explain that the day counter represents a hypothetical period of consistency, not a record of prayers actually performed and not a calculation of the unseen reward.
- Do not imply that the visual construction stages describe how Allah builds a house in Jannah.

### 2.3 Distribution of the twelve regular Sunnah rak'ahs

Present the commonly taught distribution as follows:

| Prayer | Timing | Rak'ahs |
|---|---|---:|
| Fajr | Before the obligatory Fajr prayer | 2 |
| Dhuhr | Before the obligatory Dhuhr prayer | 4 |
| Dhuhr | After the obligatory Dhuhr prayer | 2 |
| Maghrib | After the obligatory Maghrib prayer | 2 |
| Isha | After the obligatory Isha prayer | 2 |
| **Total** | | **12** |

Make clear that these are voluntary prayers in addition to the obligatory prayers. They are distributed throughout the day; the user does not need to pray all twelve together.

Use authentic hadith sources when displaying the detailed distribution. The app's content references should include Sahih Muslim 728 and other authentic narrations establishing the regular Sunnah prayers, where appropriate.

### 2.4 Religious content safeguards

- Attribute the primary hadith to Prophet Muhammad ﷺ and Umm Habibah (RA).
- Display the source reference visibly.
- Do not invent additional religious rewards or claims.
- Do not imply that the illustration is a literal depiction of Jannah.
- Do not depict Allah, Prophets, or unseen beings.
- Keep original motivational copy visually and semantically separate from hadith quotations.
- Do not use fabricated Arabic text or unverified religious quotations.
- Use respectful wording and typography for Islamic content.

---

## 3. Core user experience

### 3.1 Main screen

The main screen should communicate the idea immediately.

It should contain:

1. A minimal header with the product title and language switcher.
2. A beautiful, peaceful illustration of a house in a paradise-inspired garden.
3. A prominent headline:
   - English: **A House in Jannah**
   - Albanian: **Nje shtepi ne Xhenet**
4. A short supporting line explaining the twelve daily Sunnah rak'ahs.
5. The authentic hadith and its reference.
6. An interactive day selector.
7. A visual house illustration that responds to the selected duration.
8. A small statistics section.
9. A section explaining the twelve Sunnah rak'ahs.
10. A short, uplifting closing reminder.

The main interaction and hadith should be visible without requiring users to navigate through multiple pages.

### 3.2 Day selector

Ask the user:

**English:** How many days would you like to visualize?  
**Albanian:** Sa dite deshiron te vizualizosh?

Allow the user to:

- Enter a number manually.
- Adjust the number using a slider.
- Select common preset durations.

Supported range: **1 to 3,650 days**.

Suggested presets:

- 7 days
- 30 days
- 90 days
- 180 days
- 1 year (365 days)
- 5 years (1,825 days)
- 10 years (3,650 days)

The selected number should update the statistics and illustration immediately, without requiring a submit button or page reload.

Validate input so that only whole numbers from 1 through 3,650 are accepted.

### 3.3 Calculated statistics

Calculate:

`totalRakats = selectedDays * 12`

Display:

- Selected number of days.
- Total Sunnah rak'ahs represented.
- Daily commitment: twelve Sunnah rak'ahs.

Examples:

| Duration | Rak'ahs represented |
|---|---:|
| 7 days | 84 |
| 30 days | 360 |
| 90 days | 1,080 |
| 180 days | 2,160 |
| 365 days | 4,380 |
| 5 years (1,825 days) | 21,900 |
| 10 years (3,650 days) | 43,800 |

These totals are hypothetical and assume all twelve rak'ahs are prayed every day. They are not a record of prayers performed and do not represent a calculation of the number of houses or the precise reward in Jannah.

---

## 4. House visualization

### 4.1 Central visual concept: a white canvas of houses

The main visualization should be a large, clean, white (or very slightly warm-white) canvas. When the user selects a number of days, display that number of small, beautiful house illustrations on the canvas.

Examples:

- 1 day → display 1 house illustration.
- 7 days → display 7 house illustrations.
- 30 days → display 30 house illustrations.
- 365 days → display 365 house illustrations.

**Critical religious distinction:** The number of houses shown on the canvas is a visual count of the selected days, not a count of houses promised or earned in Jannah. The hadith does not say that one additional house is guaranteed for every repeated day. The interface must make this distinction clear and must never label the displayed houses as the user's actual or guaranteed reward.

Add a concise note near the canvas:

- English: "Each house represents one day in your consistency journey. This is an illustration, not a calculation of the reward promised in the hadith."
- Albanian: "Secila shtepi perfaqeson nje dite te rruges tende te qendrueshmerise. Ky eshte nje ilustrim, jo nje llogaritje e shperblimit te premtuar ne hadith."

### 4.2 Canvas layout and house arrangement

The canvas should feel like a calm, elegant visual collection rather than a dashboard.

Requirements:

- Use a white or warm-white background.
- Arrange houses in a neat, evenly spaced grid with consistent alignment.
- Each house should be a small, individually rendered illustration or reusable vector asset.
- Keep the house design consistent so the number of visible houses is easy to understand.
- The canvas should be the dominant visual element below the day selector.
- Show the selected day count clearly above the canvas, for example: "30 days visualized".
- Make the layout responsive: fewer columns on narrow screens and more columns on wider screens.
- Avoid decorative backgrounds, heavy borders, or visual clutter that compete with the houses.
- Do not use one large background image that merely looks like many houses. The houses must be individual visual elements so the displayed quantity corresponds to the selected day count.

### 4.3 Handling large numbers

The input range is 1–3,650 days. Rendering thousands of detailed images simultaneously may be slow and visually overwhelming.

Use an efficient approach:

- For smaller selections, render every house individually in the canvas.
- For larger selections, use lightweight SVG or CSS house illustrations and efficient rendering (for example, list virtualization if needed).
- Allow the canvas to scroll vertically.
- Optionally provide a simple zoom control or year grouping for very large selections, but do not hide or change the selected total.
- Always display the exact number of houses in the canvas and the exact selected number of days.
- Do not silently cap the number of displayed houses or replace the count with a misleading sample.

The implementation should remain fast and usable on mobile devices.

### 4.4 House illustration style

Each house should be recognizable, elegant, and visually consistent. Use a simple but attractive architectural illustration, not a cartoon or game icon.

Suggested visual characteristics:

- Elegant white or ivory house.
- Tasteful arches and subtle Islamic architectural influence.
- Small touches of greenery or a garden.
- Muted emerald, sage, beige, and soft gold details.
- Clean vector or carefully crafted illustrated style.
- Enough detail to look beautiful at small sizes.

The individual houses should remain readable when arranged in a grid. Do not make them so detailed that the canvas becomes visually noisy.

### 4.5 Visual accuracy and interpretation

The app must not imply that:

- A person receives one house for each day.
- A person receives 365 houses after one year.
- The displayed number of houses represents the actual reward in Jannah.
- The illustration accurately depicts what Jannah looks like.

The canvas is a visual metaphor for the user's selected period of consistency. Keep the hadith and its actual promise clearly separate from the illustrative house count.

### 4.6 Motion

When the selected number changes:

- Add or remove house illustrations with a subtle fade or scale transition.
- Avoid dramatic construction animations.
- Avoid flashing, excessive particles, celebratory effects, or video-game-style animations.
- Respect reduced-motion accessibility preferences.

---

## 5. The twelve Sunnah rak'ahs section

Include a clear section explaining the daily distribution.

Suggested heading:

- English: **The 12 Sunnah Rak'ahs**
- Albanian: **12 rekatet sunet**

Show the five groups in a clean, easy-to-understand layout:

| Prayer | English description | Albanian description | Rak'ahs |
|---|---|---|---:|
| Fajr | Before the obligatory prayer | Para namazit farz | 2 |
| Dhuhr | Before the obligatory prayer | Para namazit farz | 4 |
| Dhuhr | After the obligatory prayer | Pas namazit farz | 2 |
| Maghrib | After the obligatory prayer | Pas namazit farz | 2 |
| Isha | After the obligatory prayer | Pas namazit farz | 2 |

Show a clear total of **12 rak'ahs**.

Do not imply that these replace obligatory prayers. Include a short note that they are voluntary prayers in addition to the five obligatory prayers.

---

## 6. Inspirational content

The application should feel spiritually uplifting, not like a productivity or gaming application.

Use short, original motivational messages. These must not be presented as hadith or religious quotations.

### 6.1 English messages

- "Twelve rak'ahs a day. A lifetime of devotion."
- "Small acts of worship. An extraordinary promise."
- "Consistency in this life. A house in Jannah, by Allah's promise."
- "Start today. Keep going tomorrow."
- "Imagine maintaining this beautiful habit for a year."
- "Do not underestimate the value of twelve rak'ahs."

### 6.2 Albanian messages

Use natural Kosovar Albanian. Avoid unnecessarily formal or archaic wording. Prefer wording without the letters ë and ç for the interface copy where practical.

- "Dymbedhjete rekate ne dite. Nje jete me perkushtim."
- "Vepra te vogla ne syte tane, shperblim i madh tek Allahu."
- "Qendrueshmeri ne kete jete. Shtepi ne Xhenet, me premtimin e Allahut."
- "Fillo sot. Vazhdo edhe neser."
- "Paramendo ta ruash kete adhurim per nje vit te tere."
- "Mos e nenvlereso vleren e dymbedhjete rekateve."

Do not make the motivational message depend on a claim that a particular number of days guarantees a particular reward.

### 6.3 Closing reminder

English:

"May Allah make us among those who remain consistent in their prayers and grant us houses in Jannah."

Albanian:

"Allahu na befte prej atyre qe jane te qendrueshem ne namaz dhe na dhurofte shtepi ne Xhenet."

---

## 7. Language support

The application must support two languages:

1. English (default).
2. Albanian.

Provide a simple language switcher in the header, for example:

`EN | SQ`

Requirements:

- All interface elements must be translated.
- Translate the hadith meaning, source label, headings, prayer descriptions, input labels, buttons, statistics, and motivational messages.
- Switching languages must update the entire interface immediately.
- Preserve the selected day count when switching languages.
- Use natural Kosovar Albanian, avoiding unnecessarily formal or archaic wording.
- Do not mix English and Albanian in the same language state, except for standard source references and Arabic religious honorifics where appropriate.

---

## 8. Design direction

### 8.1 Overall aesthetic

**Elegant, peaceful, spiritual, premium, and minimal.**

The app should look like a polished Islamic educational experience rather than a generic calculator.

### 8.2 Suggested palette

- Soft cream.
- Ivory.
- Emerald green.
- Muted gold.
- Natural garden greens.
- Subtle neutral backgrounds.

Use colors tastefully. Avoid excessive gold, overly saturated colors, or visual clutter.

### 8.3 Typography

- Elegant serif typography for major headlines.
- Clean sans-serif typography for interface elements.
- Highly readable body text.
- Clear hierarchy between the hadith, explanatory copy, statistics, and navigation.

### 8.4 Layout

- Mobile-first responsive design.
- Generous whitespace.
- Clear visual hierarchy.
- Rounded containers used sparingly.
- The house illustration should receive substantial visual space.
- The day selector should be immediately understandable.
- The hadith should be easy to read and should not be hidden in a footer.

### 8.5 Avoid

- Cartoonish buildings.
- Video-game aesthetics.
- Leaderboards and rankings.
- Coins, points, badges, and reward systems.
- Competitive features.
- Excessive animations.
- Depictions of Allah, Prophets, or unseen beings.
- Visuals that claim to be an accurate depiction of Jannah.

---

## 9. Technical requirements

### 9.1 Recommended stack

- React or Next.js.
- TypeScript.
- Tailwind CSS.
- Framer Motion for subtle transitions, if needed.
- SVG, CSS, or high-quality generated illustrations for the house.

The implementation LLM may choose an equivalent lightweight stack if the environment already has one.

### 9.2 Functional requirements

1. Single-page application.
2. No authentication or registration.
3. No database or backend.
4. Day input updates statistics and visual state immediately.
5. Support manual number entry and slider interaction.
6. Support a range of 1–3,650 days.
7. Include the suggested preset durations.
8. Language selection works throughout the entire application.
9. Fully responsive on mobile, tablet, and desktop.
10. Accessible contrast, readable typography, and keyboard navigation.
11. Input validation prevents invalid or out-of-range values.
12. No unnecessary dependencies or infrastructure.

### 9.3 Performance

- Optimize images and illustrations.
- Avoid loading large libraries unnecessarily.
- Ensure fast initial rendering.
- Avoid layout shifts when the illustration loads.
- Keep interactions smooth on ordinary mobile devices.

### 9.4 Persistence

No account or backend is required.

Optionally persist the selected language and selected number of days locally in the browser. If this is implemented, it should remain a small convenience and must not create a tracking or user-account system.

---

## 10. Suggested page structure

Build one scrolling page with the following sections in this order:

1. **Header**
   - Product title or wordmark.
   - English/Albanian language switcher.

2. **Hero**
   - Main headline.
   - Short explanatory subtitle.
   - Beautiful house-in-a-paradise-inspired-garden illustration.

3. **Hadith**
   - Hadith meaning.
   - Narrator.
   - Sahih Muslim 728a reference.

4. **Interactive day selector**
   - Number input.
   - Slider.
   - Preset durations.

5. **White canvas visualization**
   - A clean white or warm-white canvas containing one individual house illustration per selected day.
   - Houses arranged in a responsive grid.
   - Exact visible count matching the selected number of days.
   - Clear note explaining that the houses represent days of consistency, not guaranteed houses or a calculation of the reward in Jannah.

6. **Statistics**
   - Selected days.
   - Total hypothetical rak'ahs represented.
   - Daily commitment of twelve rak'ahs.

7. **The twelve Sunnah rak'ahs**
   - Five prayer groups.
   - Total of twelve.

8. **Inspirational reminder**
   - Short motivational message.
   - Closing dua.

Keep the page focused. Do not add unrelated Islamic content or unnecessary sections.

---

## 11. Suggested hadith presentation

### English

**A house in Paradise**

"Whoever prays twelve rak'ahs during the day and night, a house will be built for them in Paradise."

**Source:** Sahih Muslim 728a  
**Narrated by:** Umm Habibah (may Allah be pleased with her)

### Albanian

**Nje shtepi ne Xhenet**

"Kush i fal dymbedhjete rekate gjate dites dhe nates, atij do t'i ndertohet nje shtepi ne Xhenet."

**Burimi:** Sahih Muslim 728a  
**Transmeton:** Ummu Habibe (Allahu qofte i kenaqur me te)

The Albanian text is a translation of the meaning. Do not claim it is a verbatim reproduction of a particular published Albanian translation.

---

## 12. Definition of done

The application is complete when:

- [ ] The application runs as a complete, working web app.
- [ ] Users can enter any whole number from 1 to 3,650.
- [ ] The number of rak'ahs updates correctly using `days * 12`.
- [ ] The white canvas displays one individual house illustration for each selected day.
- [ ] The number of displayed houses matches the selected number of days exactly.
- [ ] The canvas remains responsive and performant for selections up to 3,650 days.
- [ ] The interface clearly explains that the houses represent days of consistency, not guaranteed houses or a calculation of the reward in Jannah.
- [ ] The illustrations are symbolic and are not presented as literal depictions of Jannah.
- [ ] Both English and Albanian work throughout the application.
- [ ] The authentic hadith and source reference are visible.
- [ ] The twelve Sunnah rak'ahs are explained correctly.
- [ ] The app distinguishes voluntary Sunnah prayers from obligatory prayers.
- [ ] The design is polished and works well on mobile.
- [ ] No misleading religious claims or invented rewards are present.
- [ ] The app loads quickly and requires no account or backend.

---

## 13. Final implementation instructions for the coding LLM

Build the complete application described in this PRD, not just a prototype or static mockup.

Prioritize the visual experience. The large white canvas populated with individual house illustrations should be the emotional centerpiece of the application. When a user selects a number of days, display exactly that number of houses in a clean, responsive grid. Make each house beautiful and consistent, and make additions/removals feel smooth and understated. Ensure that large selections remain performant.

Keep the application simple, fast, and accessible. Do not introduce unnecessary features, authentication, databases, dashboards, or complicated architecture.

Implement both English and Albanian translations from the beginning.

Ensure that all religious content remains faithful to Sahih Muslim 728a. The number of houses on the canvas must be explicitly presented as a visual representation of selected days of consistency, never as a guaranteed number of houses in Jannah or a calculation of the hadith's reward.

Use your judgment for visual details, typography, animations, and layout. Aim for something that feels like a polished Islamic educational experience rather than a generic calculator.

The user should immediately understand the central message:

**You have an opportunity to earn this reward every single day. Do not underestimate twelve rak'ahs.**

Deliver a fully working, responsive application.
