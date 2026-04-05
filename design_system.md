# Design System Document: The Sacred Library

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Sanctuary"**

This design system is engineered to transform a mobile application from a mere tool into a meditative space. Moving beyond the "utility-first" approach of standard reader apps, we embrace an **Editorial Sanctuary** aesthetic. The goal is to honor the weight of the text through high-end typography and "The Quiet Interface"—a philosophy where the UI recedes to let the scripture breathe.

We break the standard "app template" look by utilizing intentional asymmetry in header layouts, generous vertical rhythm, and a departure from rigid containment. By prioritizing Ethiopic/Tigrinya scripts as first-class citizens rather than an afterthought, we ensure the visual soul of the application remains timeless, respectful, and premium.

---

## 2. Colors: Tonal Depth & The "No-Line" Rule
The palette is a study in "Warm Minimalism." We avoid harsh blacks and stark whites in favor of a layered, atmospheric experience.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section content. Boundaries must be defined solely through background color shifts. Use `surface-container-low` (#f4f3f3) against a `surface` (#f9f9f9) background to denote sections. 

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked sheets of fine, semi-translucent paper.
*   **Lowest Layer:** `surface` (#f9f9f9) — The primary canvas.
*   **Secondary Layer:** `surface-container-low` (#f4f3f3) — For grouped content like verse highlights or reading plans.
*   **Elevated Layer:** `surface-container-highest` (#e2e2e2) — For active components or navigation overlays.

### The "Glass & Gradient" Rule
To elevate the primary CTAs (e.g., "Start Reading"), use a subtle gradient from `primary` (#005da8) to `primary_container` (#1876ce). For floating navigation bars or menu overlays, apply **Glassmorphism**: use `surface_container_lowest` (#ffffff) at 80% opacity with a `24px` backdrop blur. This ensures the text behind "ghosts" through, maintaining a sense of place.

---

## 3. Typography: Editorial Authority
Typography is the primary vessel for the Word. We use **Inter** for its technical precision and readability, especially when paired with Ethiopic scripts.

*   **Display (Large/Medium):** Reserved for book titles and chapter numbers. Use `display-lg` (3.5rem) with intentional letter-spacing (-0.02em) to create an authoritative, editorial feel.
*   **Headline (Small):** Use `headline-sm` (1.5rem) for section titles (e.g., "Daily Bread").
*   **The Reading Experience (Body-LG):** The core of the system. `body-lg` (1rem) must have a line-height of at least 1.6 to ensure maximum legibility for both Latin and Tigrinya characters.
*   **Labels:** Use `label-md` (0.75rem) in `on_surface_variant` (#414752) for metadata like verse numbers or cross-references.

**Ethiopic Integration:** Ensure line-heights are calculated based on Tigrinya's taller glyph heights to prevent "clashing" between lines.

---

## 4. Elevation & Depth: Tonal Layering
We reject heavy drop shadows in favor of **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by "stacking." A card (`surface-container-lowest`) placed on a section (`surface-container-low`) creates a natural, soft lift.
*   **Ambient Shadows:** If a floating element (like a FAB) is required, use an extra-diffused shadow: `box-shadow: 0 12px 40px rgba(26, 28, 28, 0.06);`. The shadow is a tinted version of `on_surface`, never pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a border, use `outline_variant` at 15% opacity. Never use 100% opaque lines.

---

## 5. Components

### Buttons
*   **Primary:** A subtle gradient of `primary` to `primary_container`. `borderRadius: lg` (0.5rem). No shadow; the color carries the weight.
*   **Secondary:** `surface-container-high` background with `on_surface` text.
*   **Tertiary:** Pure text with an underline on hover, using `primary` for the accent.

### Cards & Lists
*   **Prohibition:** No divider lines. Separate list items using `16px` of vertical white space or a very subtle background shift on hover/active states.
*   **The "Chapter Card":** Use `surface-container-low` with a generous `xl` (0.75rem) corner radius.

### Input Fields
*   **Refinement:** Use an "Underline-Only" style for a more classic, stationery feel, or a ghost-bordered box. Use `on_surface_variant` for helper text.

### Specialized Component: The Scripture Reader
*   **The Verse Toggle:** Selection chips (`secondary_container`) should be pill-shaped (`full` roundedness) and appear only when a verse is tapped.
*   **The Floating Progress Bar:** A thin, high-contrast line (`primary`) at the very top of the viewport that fills as the user scrolls.

---

## 6. Do's and Don'ts

### Do
*   **Do** embrace negative space. If a screen feels "empty," it is likely working.
*   **Do** use `primary` (#005da8) sparingly—only for moments of high intent or spiritual focus.
*   **Do** ensure Tigrinya script has 20% more leading (line-height) than English text.

### Don't
*   **Don't** use pure black (#000000). Use `on_background` (#1a1c1c) for text to reduce eye strain during long reading sessions.
*   **Don't** use 1px dividers. They create "visual noise" that breaks the meditative flow.
*   **Don't** use sharp corners. Use the `md` to `xl` scale to keep the interface feeling approachable and soft.

---

## 7. Accessibility & Motion
*   **Contrast:** All text must meet WCAG AA standards against their respective surface tokens.
*   **Motion:** Use "The Gentle Reveal." Elements should fade in with a slight upward translation (Y: 10px) over 400ms to mimic the turning of a page. Avoid "bouncy" or aggressive transitions.
