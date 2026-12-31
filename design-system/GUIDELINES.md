# Academy component guidelines

Use these when building a new Academy section in the IDE. The design system is the shared kit. The section is a separate HTML embed that consumes the kit.

Source of truth: `academy.css` and `academy.js`. Specimens: `embeds/*.html` and `index.html`.

## Separation

- Shared styles and the tab/accordion script stay in `academy.css` and `academy.js`.
- A page section gets its own file, `embeds/<section-name>.html`.
- Do not paste a section into `index.html` or into `embeds/design-system.html`.
- If a section needs layout the kit does not have, put that CSS in a `<style>` inside the section embed. Scope every selector under `.nw` and prefix new classes with `nw-`.
- If a section needs behavior the kit does not have, put that script in the section embed. Do not extend `academy.js` for a one-off section.
- Add a class to `academy.css` only when a second section will reuse it.

## Page shell

Every embed starts with one root:

```html
<div class="nw">
  <div class="nw-section">
    <div class="nw-container">
      <!-- section content -->
    </div>
  </div>
</div>
```

| Class | Use |
| --- | --- |
| `.nw` | Required root. Sets tokens, Inter, and the 16/24 body. |
| `.nw-canvas` | Optional on the root. Pale grid background. |
| `.nw-wash` | Optional on the root. White to lilac wash. |
| `.nw-section` | 60px padding, 32px under 767px. |
| `.nw-container` | Centers content, max 1200px. |
| `.nw-stack` / `.nw-stack-lg` | Vertical rhythm, 16px or 24px. |
| `.nw-row` | Wrapping horizontal row, 20px gap. Stacks on small screens. |
| `.nw-grid-2` / `.nw-grid-3` | Equal columns. One column under 767px. |
| `.nw-center` | Centered text. |

Breakpoint is `767px`. Grid children already use `min-width: 0` so long text cannot blow the row.

## Tokens

Set on `.nw`. Use the variables. Do not introduce a new hex for a color that already has a token.

| Token | Value | Use |
| --- | --- | --- |
| `--nw-blue` | `#002eff` | Brand, links, primary button, accent words |
| `--nw-blue-hover` | `#0024c2` | Primary hover |
| `--nw-blue-press` | `#001a99` | Primary active |
| `--nw-blue-soft` | `#eef1ff` | Outline hover fill |
| `--nw-indigo` | `#4f46e5` | Announcement bar |
| `--nw-ink` | `#1a1a2e` | Default text |
| `--nw-heading` | `#141414` | Section headings |
| `--nw-slate` | `#1e293b` | Chip text |
| `--nw-body` | `#334155` | Paragraphs and lists |
| `--nw-muted` | `#64748b` | Secondary text |
| `--nw-line` | `#e2e8f0` | Borders |
| `--nw-navy` | `#1d293b` | Stat band |
| `--nw-stat` | `#f1f2f9` | Stat values |
| `--nw-lilac-a` / `--nw-lilac-b` | `#e3e0ff` / `#f0eeff` | Proof chip |
| `--nw-purple` | `#a855f7` | Rare accent |
| `--nw-star` | `#f2c14e` | Rating stars |
| `--nw-whatsapp` | `#25d366` | WhatsApp button |
| `--nw-max` | `1200px` | Content width |
| `--nw-radius-pill` | `42px` | Buttons |
| `--nw-radius-card` | `16px` | Cards |
| `--nw-font` | Inter stack | Already on the Academy page |

## Type

| Class | Spec |
| --- | --- |
| `.nw-h1` | Inter 700, 58/78. 32/50 under 767px. Hero only. |
| `.nw-h2` | Inter 700, 36/48, color `--nw-heading`. 28/40 under 767px. Section title. |
| `.nw-h3` | Inter 700, 20/28. Card title. |
| `.nw-accent` | Brand blue. Wrap the emphasized words, not the whole heading. |
| `.nw-lede` | 16/24 body color. |
| `.nw-kicker` | 12/15 brand blue. Short label above a title. |
| `.nw-eyebrow` | White pill, brand text, 14/15. Audience label. |
| `.nw-muted` / `.nw-small` | Muted color, or 14/20. |

Do not load a font in an embed. The live page already loads Inter. Figtree and Satoshi also exist on the page; new embeds stay on Inter.

## Buttons

Base class is `.nw-btn`. Add one variant.

| Classes | Looks like | When |
| --- | --- | --- |
| `.nw-btn-primary` | Blue pill, white label | Main action |
| `.nw-btn-primary.nw-btn-pulse` | Same, with a soft pulse | One hero Apply button |
| `.nw-btn-secondary` | White pill, 1px blue border | Second action |
| `.nw-btn-line` | White, 8px radius, 42px tall | In-card action |
| `.nw-btn-ghost` | Text link, underlines on hover | Low-emphasis action |
| `.nw-btn-whatsapp` | Green pill | Chat with us. Copy the link and icon from `embeds/buttons.html`. |
| `.nw-btn-block` | Full width of the card | Stacked card actions |

`.nw-actions` is a `.nw-row` that stretches buttons to full width under 767px.

Every CTA:

```html
<a id="academy-apply-now-hero" class="nw-btn nw-btn-primary track-button form-pop-btn-academy" href="#apply">Apply Now</a>
```

- `track-button` is required on the element that should be tracked.
- `id` is required, unique on the page, and descriptive: `academy-<action>-<place>`.
- `form-pop-btn-academy` only on Apply and live-session buttons that should open the existing Academy popup.
- Children of `.track-button` ignore pointer events, so put the id on the `<a>` or `<button>`, not on an inner span.
- Buttons inside a form use `type="button"` when they must not submit.

Specimen ids already in `embeds/` are taken. Pick a new id when you copy a specimen.

## Lists, rating, proof

- `.nw-list` is a disc-less list. Each `li` gets a 5px ink dot.
- `.nw-rating` holds `.nw-stars` (gold SVGs) and `.nw-rating-label`.
- `.nw-proof` is the lilac chip: `.nw-avatars` plus a sentence. Avatar text is initials, `aria-hidden="true"`.

Copy the star SVG and proof markup from `embeds/section-intro.html`.

## Chips

`.nw-chips` wraps `.nw-chip`. `.nw-chip-soft` is the tinted variant. Use chips for skills and tags, not for buttons.

## Stats

```html
<div class="nw-stats" role="list">
  <div class="nw-stat" role="listitem">
    <div class="nw-stat-label">Highest Package</div>
    <div class="nw-stat-value">₹37 LPA</div>
  </div>
</div>
```

Navy band, horizontal on desktop, stacked rows on small screens. Keep the value on one line. Do not set `overflow` on `.nw-stats`.

## Cards

`.nw-card` is the shared card. Compose it from:

- `.nw-card-media` or `.nw-card-media-alt` for a preview block
- `.nw-kicker`, `.nw-h3`, a paragraph
- `.nw-chips` for tags
- `.nw-meta` for label/value rows (`li` with a `strong`)
- `.nw-quote` plus `.nw-person` (`strong` name, `span` role)
- a `.nw-btn` at the bottom

See `embeds/cards.html` for the project, role, and quote versions.

## Tabs

Needs `academy.js`. Two looks, one behavior. Wrap each group in `[data-nw-tabs]`.

Pill switcher: `.nw-segment-list` > `.nw-segment-btn`.

Level switcher: `.nw-levels` > `.nw-level`.

```html
<div data-nw-tabs>
  <div class="nw-segment-list" role="tablist" aria-label="Career platform">
    <button type="button" class="nw-segment-btn is-active" id="academy-tab-learning" role="tab" aria-selected="true" data-nw-tab="learning">Learning</button>
    <button type="button" class="nw-segment-btn" id="academy-tab-placement" role="tab" aria-selected="false" tabindex="-1" data-nw-tab="placement">Placement Support</button>
  </div>
  <div class="nw-panel nw-panel-card is-active" role="tabpanel" data-nw-panel="learning">...</div>
  <div class="nw-panel nw-panel-card" role="tabpanel" data-nw-panel="placement" hidden>...</div>
</div>
```

`data-nw-tab` matches `data-nw-panel`. The active tab has `.is-active`, `aria-selected="true"`, and `tabindex="0"`. Inactive tabs have `tabindex="-1"`. Inactive panels have `hidden`. Arrow keys move between tabs in the same group. Tab buttons are not CTAs.

## Accordion

Needs `academy.js`. One item starts with `.is-open` and `aria-expanded="true"`.

```html
<div class="nw-acc">
  <div class="nw-acc-item is-open">
    <button type="button" class="nw-acc-trigger" id="academy-faq-batch" aria-expanded="true">
      When does the next batch start?
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="nw-acc-panel">
      <div class="nw-acc-panel-inner"><p>Answer.</p></div>
    </div>
  </div>
</div>
```

The panel inner wrapper is required. The script toggles `.is-open` and `aria-expanded`. Questions are not CTAs unless you also add `track-button`.

## Comparison

`.nw-compare` is two `.nw-compare-col` cards. The Academy column adds `.is-brand`. Rows use `.nw-mark.nw-mark-no` or `.nw-mark.nw-mark-yes`. See `embeds/comparison.html`.

## Announcement

`.nw-announce` is the full-width indigo bar. One short sentence. It sits above `.nw-section`, still inside `.nw`.

## Section embed checklist

1. Root is `.nw`.
2. Copy structure from the closest file in `embeds/`.
3. Every CTA has `track-button` and a new id.
4. Apply / live session also has `form-pop-btn-academy`.
5. No second Inter stylesheet.
6. No section CSS or JS added to the shared files.
7. Open the section file together with `academy.css` and `academy.js` in a local preview. Leave `index.html` as the component gallery.
