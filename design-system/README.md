# Academy design system

Lightweight HTML, CSS, and JavaScript for new sections on [nxtwave.in/academy](https://www.nxtwave.in/academy). Every rule is scoped to `.nw`, so an embed does not restyle the existing Webflow page.

Colors, type, and controls match the live page: Inter, `#002EFF` pills, indigo announcement bar, navy stat band, and the lilac social-proof chip.

## Paste into Webflow

1. Add one **Embed** at the top of the page (or in page custom code, before `</body>` is fine for the script). Paste `embeds/design-system.html`. Do this once.
2. Paste any file in `embeds/` other than `design-system.html` into its own Embed.
3. On every CTA, keep `class="track-button"` and give that element a unique `id`. Ids already in these files are unique across the set. Change an id when you duplicate a button.
4. Add `form-pop-btn-academy` on Apply / live-session buttons that should open the existing Academy form popup.
5. Do not load Inter again. The Academy page already does.

`academy.css` and `academy.js` are the source. `embeds/design-system.html` is those two files wrapped for a single paste. Regenerate it with:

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
| `embeds/placed-learners.html` | Recently placed learners reel |

Open `index.html` to review the full set. Tabs, the accordion, and the placed-learners reel need the script from the design-system embed. Everything else is HTML and CSS.

The placed-learners reel uses the same motion as the NIAT achievement cards: the active card straightens and scales up, and the next card stays tilted. Arrow buttons and a horizontal drag move it. Replace each reel `href` with the video URL. Drop a poster into `.nw-reel-photo` with an `img` when the reel stills are ready. The cards ship with a scene behind the type so they still read before those images are added.

## Tracking

Clicks land on the element that has `track-button` and the `id`. Children of that element ignore pointer events, which matches the current Academy page, so the id is what gets tracked.

Tabs and accordion questions are not CTAs, so they do not use `track-button`. Add the class and a unique id on those buttons if that click should be tracked too.
