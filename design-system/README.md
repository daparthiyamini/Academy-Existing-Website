# Academy design system

Lightweight HTML, CSS, and JavaScript for new sections on [nxtwave.in/academy](https://www.nxtwave.in/academy). Every rule is scoped to `.nw`, so an embed does not restyle the existing Webflow page.

This folder is the design system only: tokens and reusable components. A page section is a separate embed that uses these components. Do not add a section into `academy.css`, `academy.js`, `index.html`, or `embeds/design-system.html`.

Colors, type, and controls match the live page: Inter, `#002EFF` pills, indigo announcement bar, navy stat band, and the lilac social-proof chip.

Component rules and markup live in [GUIDELINES.md](GUIDELINES.md). The IDE skill is `.cursor/skills/academy-design-system/SKILL.md`.

## Work in the IDE

```bash
git fetch origin cursor/academy-design-system-69d4
git checkout cursor/academy-design-system-69d4
python3 -m http.server 8765 --directory design-system
```

Open `http://localhost:8765/index.html` to review tokens and components.

## Paste into Webflow

1. Add one **Embed** at the top of the page (page custom code before `</body>` is fine for the script). Paste `embeds/design-system.html`. Do this once.
2. Build each section as its own file in `embeds/`, then paste that file into its own Embed.
3. On every CTA, keep `class="track-button"` and give that element a unique `id`. Ids already in these files are unique across the set. Change an id when you duplicate a button.
4. Add `form-pop-btn-academy` on Apply / live-session buttons that should open the existing Academy form popup.
5. Do not load Inter again. The Academy page already does. `index.html` loads Inter only so the local preview matches.

`academy.css` and `academy.js` are the source. `embeds/design-system.html` is those two files wrapped for a single paste. After any edit to the CSS or JS, regenerate it:

```bash
python3 design-system/build_embed.py
```

## Components

| Embed | What it is |
| --- | --- |
| `embeds/buttons.html` | Primary, arrow, outline, WhatsApp, text link |
| `embeds/section-intro.html` | Eyebrow, display heading, list, rating, proof, CTAs |
| `embeds/stats.html` | Navy stat band |
| `embeds/cards.html` | Project, role, and quote cards |
| `embeds/tabs.html` | Pill switcher and level tabs |
| `embeds/accordion.html` | FAQ |
| `embeds/comparison.html` | Two-column comparison |

Tabs and the accordion need the script from the design-system embed. Everything else is HTML and CSS.

## Tracking

Clicks land on the element that has `track-button` and the `id`. Children of that element ignore pointer events, which matches the current Academy page, so the id is what gets tracked.

Tabs and accordion questions are not CTAs, so they do not use `track-button`. Add the class and a unique id on those buttons if that click should be tracked too.
