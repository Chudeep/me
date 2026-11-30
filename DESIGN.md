# Field Notes — Design Language

A reference for anyone extending the site: a personal notebook on warm paper, in petrol ink.

## 1. Idea

The site is a notebook, not a portfolio or a product landing page. The memorable thing is the trail on the cover: the path a curious speck has taken so far, and where it hopes to go. Everything else stays quiet so the trail and the writing stand out.

## 2. Principles

1. **One idea: the trail.** Every page draws from it, and Wunderkammern is its cabinet. Do not add unrelated ornament.
2. **Structure carries information.** A line, number, or label must tell the reader something. No decorative numbering, eyebrows, figure captions, crop marks, or registration marks.
3. **One accent.** Petrol is the only chromatic voice.
4. **Sentence case.** No tracked all-caps labels and no monospace metadata.
5. **Content over ornament.** Real roles, projects, and facts. Never invent filler.
6. **One surface.** Paper only, with no theme switch.
7. **A gateway, not a pitch.** Invite correspondence; do not optimise for hiring.

## 3. Surfaces

The site has one surface, Paper, driven by CSS variables on the root element.

### Paper

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#efeadf` | Base surface |
| `--paper-2` | `#ece5d7` | Recessed surface, notices |
| `--ink` | `#142c2d` | Primary text, rules, filled buttons |
| `--ink-soft` | `#405654` | Long-form body copy |
| `--petrol` | `#0e5b57` | Links, marks, one emphasis per section |
| `--petrol-soft` | `#b9cec5` | Quiet tint / border |
| `--muted` | `#566763` | Labels, secondary metadata |
| `--line` | `rgba(20, 44, 45, 0.16)` | Hairline rules |
| `--line-strong` | `rgba(20, 44, 45, 0.42)` | Section rules, card borders |
| `--wash` | `rgba(14, 91, 87, 0.05)` | Row hover |

## 4. Typography

| Family | Role | Weights |
| --- | --- | --- |
| Newsreader | Headlines, titles, margin headings, asides | 400 / 500 / 600, normal + italic |
| IBM Plex Sans | Body copy, navigation, metadata, map labels | 400 / 500 / 600 |
| Caveat | Short handwritten margin notes only, at most two per page | 500 |

- **Cover headline:** `clamp(3rem, 7vw, 6rem)`, line-height `0.98`, one colour, no italic accent word.
- **Page headline:** `clamp(2.8rem, 7vw, 5.5rem)`.
- **Body:** `16–18px`, line-height `1.65`, `--ink-soft`.
- **Metadata:** `14px`, sentence case, `--muted`.
- Keep measure under about `75ch`.

## 5. Layout

- Shell: `width: min(100% - 2.5rem, 76rem)`, with wider gutters at `640px` and `1024px`.
- `.spread`: a `13rem` margin column beside the text from `768px`; stacked below.
- About work history: `.route`, roles as stops on a vertical trail, with the speck at the current role.
- Side quests: a night scene (`app/components/night-sky.jsx`), the one dark area on the site. Project stars are as small as the background stars and only blink; no names show in the sky. The visitor finds one by swinging the telescope onto it (or tapping it, or using arrow keys), and it blooms, shows its name and opens its story. A collapsed list is the way past the search. A faint shooting star crosses the upper sky at irregular intervals of 4 to 14 seconds. All blinking, bursts and shooting stars are off for reduced motion. There is a wide and a narrow drawing; add a star position to both for each new quest, keeping star angles from the telescope a few degrees apart.
- Wunderkammern: `.cabinet`, drawers of different sizes. Blank drawers are decorative and hidden from assistive technology.
- Left-aligned throughout.

## 6. Components

- **Logo:** a bold broken C ring with a speck outside the mouth, as in `app/icon.svg`.
- **Wordmark** (`app/components/wordmark.jsx`): the mark's C is the first letter of the name, all in petrol, with the speck as a full stop. On scroll the name slides into the C and the speck glides back beside it; mouse hover or keyboard focus brings the name out.
- **Trail** (`app/components/interest-map.jsx`): solid line for the path so far, a large speck for the present, dotted line for what is ahead. It has a wide and a narrow drawing; update both together.
- **Topbar:** sticky translucent paper, wordmark, sentence-case nav with an underline for the current page.
- **Page intro and Section:** a large headline, then margin headings beside content.
- **Links:** underlined by default. Only the title of an entry is linked; external titles carry a small arrow.
- **Button:** `btn-ink`, one per view, no arrow.
- **No texture overlay:** the background is flat, because blended overlays render differently across phone browsers. The site declares `color-scheme: only light`. A `darkreader-lock` meta tag keeps the Dark Reader extension from recolouring it.

## 7. Motion

One moment only: on the cover a rocket flies the trail once (3.5s), drawing it, then parks just past the speck, pointing ahead. It never loops. The header name and speck glide together over 0.75s. No scroll reveals or entrance fades elsewhere; on Side quests the project stars blink and the telescope swings to the chosen star. Reduced motion shows the finished drawing with the rocket parked.

## 8. Voice

The voice is first person, dry, specific, and lightly self-aware. It should sound like an engineer explaining what they actually built, not a brand deck.

Do:

- “Building YubiOS, with a focus on distributed systems, AI agents, and generative AI applications.”
- “The better version is a conversation.”
- “Small things built to learn something, or fix an annoyance.”

Don't:

- “Passionate about crafting delightful digital experiences.”
- “Leveraging cutting-edge technology to drive innovation.”
- “A visionary engineer at the intersection of…”
- Portfolio language, “open to opportunities”, or hiring pitches. This is a personal notebook and a way to meet people.
- Invented metrics, testimonials, book titles, or project names.

Headings can be editorial. Body copy should stay plain. Annotations are asides, not a second article.

## 9. Content model

Content lives in `app/content.js`. Components consume it; do not duplicate copy inside page files.

### Experience

```js
{
  company, role, year, description, stack, href?, external?
}
```

### Side quests

Projects and experiments share one shape. There is no separate Projects array.

```js
{
  status, title, year, body, stack, href?, external?
}
```

`href` is optional. Use only live destinations, never a GitHub profile.

### Education / recognition

```js
{
  title, detail
}
```

### Contact links

```js
{
  label, href, external
}
```

Use email and LinkedIn. No resume is published. Before adding one, remove the phone number and street address and confirm it is current. The site does not link to GitHub.

### Colour

Do not hard-code colours in components; use CSS variables.

## 10. Accessibility

- Skip link before the header.
- `:focus-visible` uses a 2px petrol outline with 3px offset.
- Use semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Every linked section has an `id`; `scroll-margin-top` keeps the sticky topbar off its heading.
- Icon-only controls need `aria-label`; decorative SVGs need `aria-hidden`.
- Keep secondary text at `--muted` only when it is genuinely secondary; body copy uses `--ink-soft` or `--ink`.
- Respect `prefers-reduced-motion`.
- Do not rely on hover for essential information.

### Small screens

- Check 320px, 390px, and a phone held sideways.
- Tap targets are at least about 44px on touch screens.
- Scaled drawings need larger lettering so names stay at 11px or more.

## 11. Implementation notes

- Next.js 16 App Router, React 19, Tailwind CSS 4.
- Routes: `/`, `/about`, `/side-quests`, `/wunderkammern`.
- Fonts are loaded with `next/font/google` in `app/layout.jsx`.
- Tokens and component classes live in `app/globals.css`.
- Header, mobile nav, footer, and skip link live in `app/components/site-chrome.jsx`.
- Shared primitives live in `app/components/ui.jsx`; the cover trail in `app/components/interest-map.jsx`.
- Content lives in `app/content.js`.
- The old `/work`, `/field-log`, and `/contact` routes redirect to About anchors in `next.config.mjs`.
- Verify changes with `npm run build`.

## 12. Don'ts

- No drop shadows, large radii, gradients, glassmorphism, or cards.
- No second accent, rainbow tag colours, or emoji.
- No eyebrows, all-caps labels, decorative numbering, or print-mark ornaments.
- No fake testimonials, metrics, quotes, or reading lists.
- No GitHub link anywhere on the site.
- No lorem ipsum or placeholder entries on Wunderkammern.
- No redesign of the type or colour system without updating this document.
