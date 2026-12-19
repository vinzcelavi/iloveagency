# Design system — altum-template.webflow.io

A Swiss-corporate advisory site: one light grotesque, one size of body text, very large empty margins, and no accent colour at all. Its signature is that the whole page flips from white to black and back while it scrolls, so the same sober layout is read in two moods. Warmth comes only from pictures: amber photography in the hero and a glowing orange backdrop in the closing call to action.

## Foundations

### Color

| Token | Value | Role | Where it's used | Contrast vs background |
|---|---|---|---|---|
| `color.canvas` | `#ffffff` | background | Page background in light mode; service sheets in both modes; primary text in dark mode, on the hero, the closing call to action and the footer; fill of the hero's primary button | 1 |
| `color.ink` | `#000000` | text | Primary text in light mode; page background in dark mode; footer; small pill button on service sheets; background of the open FAQ row | 21 |
| `color.tone-medium` | `#1f1f1f` | text | Service descriptions | 16.48 |
| `color.tone-subtle` | `#5c5c5c` | text-muted | Supporting paragraphs and card numbers, on white | 6.69 |
| `color.tone-faint` | `#adadad` | text-muted | Uppercase section labels, client locations, rules of the marquee block | 2.24 |
| `color.fill-faint` | `#ebebeb` | surface | Round arrow badge next to "Contact Us" | 1.19 |
| `color.fill-faint-inverse` | `#141414` | surface-raised | Secondary hero button and footer link pills, always on dark | 18.42 |
| `color.tone-subtle-inverse` | `#a3a3a3` | text-inverse | Supporting paragraphs in dark mode, footer links | 2.52 |

The palette is black and white plus opacity. Every grey is authored as black or white at a given alpha: `tone-medium` is `rgba(0, 0, 0, 0.88)`, `tone-subtle` is `rgba(0, 0, 0, 0.64)`, `tone-faint` is `rgba(0, 0, 0, 0.32)`, `fill-faint` is `rgba(0, 0, 0, 0.08)`, `fill-faint-inverse` is `rgba(255, 255, 255, 0.08)` and `tone-subtle-inverse` is `rgba(255, 255, 255, 0.64)`. Use the alpha form, not the flattened hex, whenever the text or fill sits on a photo or can change mode: the hex is only right on plain white or plain black. There is no accent hue. Emphasis is carried by size, by the jump between full ink and the muted tones, and by the inversion itself. `tone-faint` only reaches 2.24 on white, too weak for text that must be read: keep it for secondary labels, or use `tone-subtle` instead.

**The page has two modes, switched by scroll.** A class on the main wrapper (`mode-dark`, then `mode-light`) swaps the two base colours for every section at once, with `duration.fast` and `easing.base`:

| Token | Light mode | Dark mode |
|---|---|---|
| Page background | `color.canvas` | `color.ink` |
| Primary text | `color.ink` | `color.canvas` |
| Supporting text | `color.tone-subtle` | `color.tone-subtle-inverse` |

From top to bottom: photo hero, light introduction, **dark** from the services heading through the impact gallery and the marquee block, light again from the statistics to the FAQ, warm picture for the closing call to action, black footer. The three service sheets stay white inside the dark stretch, which is what makes them read as sheets of paper. This is a scroll effect, not a user theme.

### Typography

One family does everything. **Inter Tight** is served by Google Fonts as static weights `100` to `900`; the page uses `400` for nearly all text, `500` for labels and `700` for buttons. Headings are never bold: their authority comes from size and tight leading.

| Token | Size | Weight | Line height | Tracking | Used for |
|---|---|---|---|---|---|
| `h1` | `4rem` | `400` | `1` | `-0.0313em` | Hero headline; large figures of the impact gallery |
| `h2` | `3rem` | `400` | `1` | `-0.0208em` | Every section headline, service names and numbers, marquee statements |
| `h4` | `2rem` | `400` | `1` | `-0.0313em` | Card titles, client story titles, FAQ questions, percentages, footer headline |
| `h6` | `1.25rem` | `400` | `1.2` | — | Footer column titles, main links of the open menu |
| `body` | `1rem` | `400` | `1.13` | — | All running text, lists, text links |
| `nav-label` | `1rem` | `400` | `1.13` | — | Uppercase MENU trigger |
| `button` | `1rem` | `700` | `1` | — | Large hero buttons |
| `button-small` | `0.875rem` | `700` | `1.14` | — | Small pill on service sheets |
| `label` | `0.75rem` | `500` | `1.33` | `0.0833em` | Uppercase section labels, card numbers, story dates |

The harvest reports a ratio of `1.5`, but the steps are hand-picked: `2rem`, `3rem`, `4rem` for headings, then a drop straight to `1rem` with almost nothing in between. That gap is the style: a paragraph next to a headline looks deliberately small. Headlines run on two lines, and body copy is held to short measures of two to four lines.

**Do not use the mobile sizes stored in `tokens.json` for `h1`, `h2`, `h4` and `button`.** They were paired with the wrong text. On a phone these headings shrink moderately and stay clearly larger than the body; the measured sizes are under Uncertainties.

### Spacing

Base unit `4px`, with a high confidence of `0.968`: this is a real grid. Observed scale: `2px`, `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `44px`, `64px`, `80px`, `100px`, `132px`. The most frequent steps are `spacing.44`, `spacing.32`, `spacing.16` and `spacing.8`. `spacing.44` is the signature one: it is the inner padding of FAQ rows, marquee rows and service sheets. `spacing.32` is the page margin and the padding of cards.

Between sections the site jumps to another scale altogether: `100px`, `160px`, `200px` and, most of the time, `320px`. The emptiness is part of the design.

### Radii

- `radius.default` (`12px`): every picture, card and statistic column.
- `radius.pill`: every button, the footer links, the avatars, the round arrow badge.
- `radius.panel` (`8px`): the open menu panel.
- `radius.bullet` (`2px`): the small square list bullets.

Full-width bands, service sheets and FAQ rows have square corners.

### Borders

`borderWidth.default` (`1px`) draws the rules of the marquee block, the FAQ and the two closing cards. `borderWidth.thick` (`2px`) only rings the overlapping avatars in the hero. Rules are always a low-alpha black or white, never a solid grey, so they survive the mode change.

### Shadows

Shadows are wide, soft and nearly invisible, and they are stacked in layers:

- **Under a service picture**, all four together: `shadow.media-1`, `shadow.media-2`, `shadow.media-3`, `shadow.media-4`.
- **Above a client story**, both together: `shadow.sheet-1`, `shadow.sheet-2`. They are cast *upwards*, so each story looks like a sheet sliding over the previous one.

A single layer used alone is too faint to be seen.

### Motion

`duration.fast` (`500ms`) with `easing.base` (`cubic-bezier(0.22, 1, 0.36, 1)`) covers `379` of the observed transitions, the mode change included. `duration.base` (`300ms`) with `easing.in` (`ease`) appears on `8`. The token names rank by frequency, not by speed: `fast` is the longer of the two. Backdrop blur is in use.

Much of the page is also driven by scroll: service sheets stick and tilt back in perspective while the next one covers them, impact pictures travel diagonally and blur as they leave, client stories stack, and text lines rise out of a mask.

## Components

### Card

The only card the harvest isolated is the pair that closes the page ("Book a Consultation", "Send a Message"): a large transparent area on the warm backdrop, outlined by a barely visible rule, with centred white text.

```html
<a class="rounded-default border border-canvas/8 p-24 font-body text-body font-normal leading-[1.13] text-canvas transition duration-fast ease-base"></a>
```

```css
.card-cta {
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 24px;
  font-family: "Inter Tight", sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.13;
  transition: background-color, border-color, outline-color, text-decoration-color, box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
```

### Heading

Regular weight, tight leading, negative tracking, no margin or padding of its own. Colour follows the mode.

```html
<h1 class="font-display text-h1 font-normal leading-none tracking-h1 text-canvas">…</h1>
<h2 class="font-display text-h2 font-normal leading-none tracking-h2 text-ink">…</h2>
<h3 class="font-display text-h4 font-normal leading-none tracking-h4 text-ink">…</h3>
```

```css
.h1 { font-family: "Inter Tight", sans-serif; font-size: 4rem; font-weight: 400; line-height: 1; letter-spacing: -0.0313em; color: #ffffff; }
.h2 { font-family: "Inter Tight", sans-serif; font-size: 3rem; font-weight: 400; line-height: 1; letter-spacing: -0.0208em; color: #000000; }
.h4 { font-family: "Inter Tight", sans-serif; font-size: 2rem; font-weight: 400; line-height: 1; letter-spacing: -0.0313em; color: #000000; }
/* on dark: color: #ffffff */
```

### Section

Full-width band, no radius, no border, very tall padding. Two variants open the page's rhythm, the third is the common one.

```html
<section class="bg-canvas text-ink pt-[200px] pb-[320px]"></section>
<section class="bg-canvas text-ink pt-100"></section>
<section class="bg-canvas text-ink pt-[320px]"></section>
```

```css
.section         { background: #ffffff; color: #000000; font-size: 1rem; line-height: 1.13; transition: background-color, border-color, outline-color, text-decoration-color, box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
.section--intro  { padding: 200px 0 320px; }
.section--follow { padding: 100px 0 0; }
.section--spaced { padding: 320px 0 0; }
```

### Not isolated by the harvest

These carry most of the page's identity but came back without a style bundle. They are described from the live page with existing tokens; exact dimensions are under Uncertainties.

- **Buttons.** Always `radius.pill`, text in `button` or `button-small`, horizontal padding `spacing.24`. Primary on a photo: `color.canvas` fill, `color.ink` text. Secondary on a photo: `fill-faint-inverse` in its alpha form, white text; the two sit side by side with almost no gap and share the same width. On a white sheet: small `color.ink` pill with white text, top right. Text link: underlined body text followed by a small round arrow badge in `fill-faint`.
- **Navigation.** No bar and no background: a small logo on the left and an uppercase MENU with a dotted plus sign on the right, fixed over the content. Their colour follows the mode. Opening it unfolds a compact dark panel in the top right corner (`radius.panel`), with main links in `h6`, the current page in white and the others dimmed, a rule, then small secondary links. On desktop it covers only that corner.
- **Hero.** Full-screen photo under a vertical veil, `linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.32))`. Everything sits at the bottom: overlapping avatars and the headline on the left, a short paragraph and the two buttons on the right.
- **Feature cards.** Three white cards on white, held only by a very soft shadow: `radius.default`, `spacing.32` of padding, a `label` number at the top, title and text pushed to the bottom.
- **Service sheet.** White full-width sheet with `spacing.44` above and below: number in `h2` on the left, service name in `h2`, description in `tone-medium`, pill button on the right, a two-column list with square bullets, then a wide picture with the four media shadows.
- **Impact gallery.** On black: one portrait picture at a time in the centre, its figure in `h1` on the left, title in `h4` and a line of `tone-subtle-inverse` on the right.
- **Marquee block.** A headline on the left; on the right, statements in `h2` scrolling vertically between rules. The centred one is at full strength, its neighbours fade out.
- **Statistic columns.** Three columns of rising height, like a bar chart, filled with `linear-gradient(rgba(212, 212, 212, 0.6), rgba(212, 212, 212, 0) 84%)`: label on the left, percentage in `h4` on the right, explanation at the foot.
- **Client story.** Date in `label` and place in `tone-faint` on the left, square portrait in the centre with the name over a dark gradient, title in `h4` and quote on the right.
- **FAQ.** A headline on the left, questions in `h4` on the right between rules, with a plus sign. The open row inverts to `color.ink` with white text and a minus sign.
- **Footer.** Black, revealed from under the closing picture: headline, three grey pills, two columns of links in `tone-subtle-inverse`, and the logo drawn huge across the full width in a dark grey gradient, cropped by the bottom edge.

## Layout

- **Container:** up to `1800px`, with a page margin of `32px`. The content is full width on a laptop.
- **Grid:** twelve columns with a `16px` gap, written into the site's own variables. In practice nearly every section uses the same split: the first third holds a label, a number or a date, or is left empty; the remaining two thirds hold the content. Inner grids have `2` or `3` columns.
- **Section rhythm:** `320px` above most sections, `200px` above the introduction, `100px` above the services, `160px` at the top of the hero.
- **Breakpoints:** `479px`, `480px`, `767px`, `768px` and `991px`, the usual Webflow max and min pairs. No named system was inferred.
- **On a phone:** everything becomes one column, the label sits above its heading, feature cards stack, and the statistic columns stay side by side.
- **Stacking:** `1`, `2`, `5`, `10`, `100` and `999`; the navigation is at `999`.

## Tailwind v4 @theme

```css
@theme {
  --color-canvas: #ffffff;
  --color-ink: #000000;
  --color-tone-medium: #1f1f1f;
  --color-tone-subtle: #5c5c5c;
  --color-tone-faint: #adadad;
  --color-fill-faint: #ebebeb;
  --color-fill-faint-inverse: #141414;
  --color-tone-subtle-inverse: #a3a3a3;
  --font-display: Inter Tight;
  --font-body: Inter Tight;
  --text-h1: 4rem;
  --text-h2: 3rem;
  --text-h4: 2rem;
  --text-h6: 1.25rem;
  --text-body: 1rem;
  --text-nav-label: 1rem;
  --text-button: 1rem;
  --text-button-small: 0.875rem;
  --text-label: 0.75rem;
  --font-weight-h1: 400;
  --font-weight-h2: 400;
  --font-weight-h4: 400;
  --font-weight-h6: 400;
  --font-weight-body: 400;
  --font-weight-nav-label: 400;
  --font-weight-button: 700;
  --font-weight-button-small: 700;
  --font-weight-label: 500;
  --tracking-h1: -0.0313em;
  --tracking-h2: -0.0208em;
  --tracking-h4: -0.0313em;
  --tracking-label: 0.0833em;
  --spacing-2: 2px;
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-12: 12px;
  --spacing-16: 16px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-44: 44px;
  --spacing-64: 64px;
  --spacing-80: 80px;
  --spacing-100: 100px;
  --spacing-132: 132px;
  --radius-bullet: 2px;
  --radius-panel: 8px;
  --radius-default: 12px;
  --radius-pill: 9999px;
  --shadow-media-1: rgba(0, 0, 0, 0.05) 0px 5px 10px 0px;
  --shadow-media-2: rgba(0, 0, 0, 0.04) 0px 19px 19px 0px;
  --shadow-media-3: rgba(0, 0, 0, 0.03) 0px 42px 25px 0px;
  --shadow-media-4: rgba(0, 0, 0, 0.01) 0px 75px 30px 0px;
  --shadow-sheet-1: rgba(0, 0, 0, 0.03) 0px -49px 49px 0px;
  --shadow-sheet-2: rgba(0, 0, 0, 0.02) 0px -110px 66px 0px;
  --duration-fast: 500ms;
  --duration-base: 300ms;
  --ease-base: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: ease;
}
```

## Rules of thumb

1. Use no accent colour. If a screen needs warmth, put it in a photo or a full-bleed picture, never in text, buttons or rules.
2. Flip the mode for the whole page, not for one block: change the background and the text of every section together, with `duration.fast` and `easing.base`.
3. Make one dark stretch in the middle of the page and come back to white; do not alternate section by section.
4. Never set a heading in bold. Headings are `400`; only button text is `700`.
5. Keep all running text at `body`. Build hierarchy with the muted tones, not with intermediate sizes.
6. Write greys as black or white with alpha, so they work on photos and in both modes.
7. Keep the first third of a section for a label, a number or nothing, and start the content after it.
8. Put `radius.default` on pictures and cards, `radius.pill` on buttons and links shaped as buttons, and no radius on full-width bands and FAQ rows.
9. Use `spacing.44` inside rows and sheets, and at least `100px` between sections.
10. Stack the shadow layers as listed; never use a single dark shadow.
11. Use uppercase only for `label` and `nav-label`.
12. Open an FAQ row by inverting it to black, not by tinting it.

## Uncertainties

Quoted from the harvest:

- "Hover, focus and active states were not exercised — no interactive state below is observed."
- "1 stylesheet(s) were cross-origin and unreadable from the page."

Added after looking at the page:

- **How this was checked.** The home page was captured in full at 1440px and 390px wide and read from top to bottom, then scrolled gradually at 1440px, because full-page captures show it entirely white and leave the scroll scenes blank. The mode change was followed at both widths by reading the painted background every 150px or so. Text styles, buttons, menu, borders and paddings were probed on the live page. The harvest itself was measured at 1280px wide. Inner pages were not visited.
- **The harvest says there is no theme.** It only looks for user themes, and it measured the page before any scroll. The dark mode above was observed by hand. In dark mode the faint labels are white at 32%, and a client story or the menu panel uses a warm black, `#161514`.
- **Mobile text sizes, measured by hand at 390px.** `h1` 48px on a 52px line, tracking -1px. `h2` 36px on 40px, tracking -0.5px. `h4` 24px on 28px, no tracking. `body` 16px on 20px. `label` 12px on 12px, tracking 0.5px. Large buttons stay at 16px. `tokens.json` gives 1rem, 1rem, 2.25rem and 0.875rem for `h1`, `h2`, `h4` and `button`: ignore those four.
- **Label tracking.** The harvest rounds to the half pixel. Measured by hand, `label` is tracked at 0.75px, not 1px, which is 0.0625em.
- **Buttons, measured by hand.** Hero buttons are 67px tall and 212px wide, padding 16px 24px. The small pill is 48px tall, 36px on mobile. Footer pills are 64px tall, padding 12px 24px. Moving the pointer over them changed neither their fill nor their text colour; a text animation is possible, the label sits in a mask, but none was captured.
- **Other dimensions, measured by hand at 1440px.** Label column 453px and content column 907px. Feature cards 320px tall, with a shadow starting at `0px 8px 18px` in black at 3%. Impact pictures and client portraits 400px wide. FAQ rows 121px tall on one line. Menu panel: 16px of padding, main links 20px, secondary links 13px on 18px.
- **Mobile paddings, measured by hand.** Page margin 16px, 148px above most sections, 26px inside rows and sheets, 24px inside feature cards.
- **Rules, measured by hand.** Marquee rules are black at 32%, FAQ rules black at 8%, closing cards white at 8%. The harvest records the last one as solid white.
- **Not part of the design.** The floating "Pages / Ultra / Buy" bar at the bottom left is the template seller's sales widget. Its yellow `#ffcd32`, its near-black `#040404`, its borders and its Raveo Display font are in the harvest but were left out of the tokens.
- **The closing picture and the logo.** The orange backdrop is not a CSS gradient in the harvest; whether it is a still, a video or a rendered surface was not established. The logo's yellow-to-red gradient belongs to the mark and has no token.
- **The site is a commercial Webflow template** by BYQ. Take the system, not its photos, texts or logo.
- **Not observed:** the open menu on mobile, focus and form states, tablet layouts, and what the page does for visitors who ask for reduced motion.
