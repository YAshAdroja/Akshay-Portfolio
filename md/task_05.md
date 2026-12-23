# Redesign Services Section — Compact Display Tiles & 6-Part Architectural Background

Act as a senior UI/UX designer and frontend engineer specializing in minimal, gallery-grade architecture and interior design portfolio websites.

I want to refine the **Services** section (`#services`, Section `02`) on the main portfolio page of the **Akshay Adroja Portfolio** website.

---

## 1. Current Problem & Goal
Currently, each service card displays a large 16:9 image above the `[ Icon | Service Name | Arrow ]` row, and clicking any tile opens an image preview lightbox modal.

The goals of this update are:
1. **Make Services Display-Only:** Remove click-to-preview behavior so service tiles showcase what Akshay provides without opening any image preview modal.
2. **Reduce Vertical Space & Visual Clutter:** Remove the image from inside each service tile and present sleek, compact tiles.
3. **Reuse Service Imagery as a 6-Part Section Background:** Move the service imagery into a structured 6-panel architectural background behind the Services section.

---

## 2. Functional Requirements

### 2.1 Remove Tile Click & Image Preview Screen
- Convert each service tile from an interactive `<button>` trigger into a non-clickable informational card (`<article>` / `<div>`, no `data-sketch`, no `aria-haspopup="dialog"`).
- Clicking or tapping a service tile must **not** open the lightbox/image preview modal.
- Keep `UI.lightbox` intact if needed elsewhere, or remove unused service-tile trigger listeners cleanly without leaving dead event handlers.

---

## 3. Service Tile UI/UX Redesign

### 3.1 Compact Tile Structure (No Image Inside Card)
Remove the per-card image block completely. Each tile should follow this clean, compact horizontal layout:

```text
[ SVG Icon ]   Service Name   [ Arrow / Subtle Indicator ]
```

- **Left:** Existing service SVG icon (`window.Icons[s.icon]`) inside a refined icon badge/tile.
- **Center:** Service name in crisp uppercase/tracked typography (`Architectural Design`, `Space Planning`, `Interior Design`, `Material Selection`, `Residential Design`, `Commercial Design`, `3D Visualization`).
- **Right:** Subtle directional arrow icon (`Icons.arrow`) or minimal architectural accent line, purely visual (not indicating a modal trigger).
- **Card Surface:** Use a translucent/frosted architectural card surface (`var(--color-surface)` / `var(--color-glass-strong)` with `backdrop-filter: blur(...)` and `var(--border-hairline)`) so tiles remain crisp and readable over the 6-part background.

### 3.2 Motion & Hover Polish
- Add smooth, restrained hover/focus-within micro-animations using existing theme timing tokens (`--transition-base`, `--ease-out`):
  - Subtle vertical lift (`translateY(-3px)`)
  - Refined border highlight (`--color-accent`) and soft shadow (`--shadow-soft` / `--shadow-lift`)
  - Smooth icon tile tint shift and subtle arrow glide
- Preserve `@media (prefers-reduced-motion: reduce)` support.

---

## 4. Services Section 6-Part Background Grid

### 4.1 Layout Structure (2 Rows × 3 Columns)
Use the existing service images (`assets/sketches/services/*.webp`) to build a divided **6-part background layer** spanning behind the `#services` section:

```text
Row 1:  [ 1 ]  [ 2 ]  [ 3 ]
Row 2:  [ 4 ]  [ 5 ]  [ 6 ]
```

- Render a decorative background container (`aria-hidden="true"`, `position: absolute; inset: 0; pointer-events: none; z-index: 0;`) inside `#services` (`position: relative; overflow: hidden;`).
- Divide the background into **6 equal visual panels** (3 columns × 2 rows on desktop; adapt cleanly to 2 columns × 3 rows on tablet/mobile) displaying 6 service images from `config/site.js` / `assets/sketches/services/`.
- Add crisp architectural hairline dividers/gaps between the 6 panels and a smooth, balanced gradient/paper scrim over the background grid so:
  - All 6 background images remain tastefully visible as architectural texture.
  - The section header (`02 Services`), intro text, and compact service tiles keep strong AA contrast and effortless readability.

---

## 5. Technical & Theme Rules
1. **Single Source of Truth for Theme:** Do **not** hardcode any hex colors in CSS or JS. Use only CSS variables (`var(--*)`) from `styles/theme.css`.
2. **Existing Architecture:** Update the existing `#services` section in `js/main.js`, `styles/sections.css`, and (if needed) `config/site.js` — do not duplicate sections.
3. **Responsive Grid:** Ensure compact service tiles and the 6-part background grid look balanced across desktop (`> 1000px`), tablet (`561px–1000px`), and mobile (`<= 560px`).
4. **Performance & Accessibility:** Use `loading="lazy"` and `decoding="async"` on background images, mark the decorative background `aria-hidden="true"`, and ensure high text contrast over all background panels.
5. **No Unnecessary Test Cases:** Verify syntax and live layout directly without adding unnecessary test suites.

---

**Expected Result:** A compact, space-efficient Services section featuring sleek `[ Icon | Service Name | Arrow ]` display tiles floating cleanly over a 6-panel (`3×2`) architectural image background, with smooth hover animations and zero click-to-preview popups.
