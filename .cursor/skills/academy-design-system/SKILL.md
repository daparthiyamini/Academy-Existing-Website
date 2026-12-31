---
name: academy-design-system
description: >-
  Build or edit NxtWave Academy Webflow sections with the scoped HTML/CSS/JS
  design system in design-system/. Use when adding Academy page sections,
  embeds, buttons, cards, tabs, accordions, stats, or comparison blocks, or
  when matching nxtwave.in/academy. Keep page sections out of the shared
  design system.
---

# Academy design system

The design system and a page section are different things.

- The design system is tokens and reusable components in `design-system/`.
- A section is its own embed that uses those components. It does not live in the design system.

Read `design-system/GUIDELINES.md` before writing markup. Copy structure from the closest file in `design-system/embeds/`. `design-system/README.md` is the paste order.

## Files

| File | Role |
| --- | --- |
| `design-system/academy.css` | Shared styles. Source of truth. |
| `design-system/academy.js` | Tabs and accordion only. |
| `design-system/embeds/design-system.html` | Generated paste-once embed. Do not edit by hand. |
| `design-system/embeds/*.html` | Component specimens, markup only. |
| `design-system/index.html` | Local gallery of the system. Do not add a page section here. |
| `design-system/GUIDELINES.md` | Tokens, classes, and markup rules. |

After changing `academy.css` or `academy.js`, run:

```bash
python3 design-system/build_embed.py
```

## Build a section

1. Create `design-system/embeds/<section-name>.html`.
2. Wrap it in `<div class="nw">`, then `.nw-section` and `.nw-container`.
3. Use existing classes from GUIDELINES.md. Do not invent a color, font, radius, or button style.
4. Section-only layout goes in a `<style>` in that embed. Every selector starts with `.nw` and every new class starts with `nw-`.
5. Section-only behavior goes in a `<script>` in that embed. Do not add it to `academy.js`.
6. Promote a class into `academy.css` only when a second section will reuse it, then regenerate the paste embed.

## Webflow

Paste `embeds/design-system.html` once on the page. Paste each section embed into its own Embed. Do not load Inter, Figtree, or Satoshi again. The Academy page already has them. `index.html` loads Inter only for the local gallery.

HTML, CSS, and JavaScript only. No framework, no component library, no extra font request.

## Tracking

- Every CTA gets `class="track-button"` and a unique `id` shaped `academy-<action>-<place>`.
- Put the id on the `<a>` or `<button>`. Descendants ignore pointer events, matching the live page.
- Apply and live-session buttons that open the existing popup also get `form-pop-btn-academy`.
- Tab buttons and accordion questions are not CTAs.
- Specimen ids in `embeds/` are already used. Mint a new id when copying one.

## Behavior that already exists

`academy.js` is guarded with `window.__nwAcademyDS` and is safe to include once.

- Tabs: a `[data-nw-tabs]` group, `[data-nw-tab]` buttons, `[data-nw-panel]` panels with the same key. Arrow keys move inside the group.
- Accordion: `.nw-acc-trigger` toggles `.is-open` on `.nw-acc-item` and updates `aria-expanded`.

Anything else is section script, not design-system script.

## Preview

From the repo root:

```bash
python3 -m http.server 8765 --directory design-system
```

`http://localhost:8765/index.html` is the design system. To preview a section, serve a page that loads `academy.css` and `academy.js` and then the section embed. Do not mount the section inside `index.html`.
