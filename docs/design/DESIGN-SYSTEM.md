# Design System Specification: The Sovereign Editorial

## 1. Overview & Creative North Star
**Creative North Star: "The Sovereign Editorial"**

This design system moves away from the "software-as-a-service" aesthetic and toward the world of high-end, bespoke legal counsel. The goal is to create a digital environment that feels as authoritative as a heavy bond-paper document and as modern as a glass-walled boardroom. 

We achieve this through **Precision Minimalism**. By utilizing a strict 0px border radius across all elements, we create a sharp, uncompromising visual language. The design breaks the traditional "grid-in-a-box" template by using intentional asymmetry, generous whitespace, and a high-contrast typographic scale that treats every screen like a curated editorial layout.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a deep, nocturnal foundation, accented by the warmth of gold and the coolness of slate.

### The "No-Line" Rule
To maintain a premium feel, **1px solid borders are strictly prohibited** for sectioning or containment. Traditional borders clutter the UI and feel "default." Instead:
*   **Define Boundaries via Tonal Shifts:** Separate sections by transitioning from `surface` to `surface-container-low`.
*   **Implied Edges:** Use the sharp 0px corners of container backgrounds to create the "line" where two colors meet.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of premium material. 
*   **Base Layer:** Use `surface` (#f8f9fa) for the main background.
*   **The Nesting Principle:** To highlight a specific module (like a legal case summary), place a `surface-container-lowest` card on top of a `surface-container-low` section. This creates a "Paper-on-Stone" effect—a soft, sophisticated lift without a single line of CSS border.

### The "Glass & Gradient" Rule
Flat color can feel sterile. To inject "soul" into the professional environment:
*   **Glassmorphism:** For floating navigation or modal overlays, use `surface-container-lowest` with 80% opacity and a `backdrop-blur` of 20px. This creates a "frosted glass" effect that feels expensive and integrated.
*   **Signature Textures:** For primary CTAs or Hero backgrounds, use a subtle linear gradient from `primary` (#041627) to `primary-container` (#1a2b3c) at a 135-degree angle. This provides a deep, velvet-like finish.

---

## 3. Typography
Our typography is a dialogue between tradition and progress.

*   **Headings (Noto Serif):** Convey authority. Use `display-lg` for hero statements to command attention. The serif carries the weight of legal history and prestige.
*   **Body & UI (Manrope):** This sans-serif is clean and highly legible. It represents the modern efficiency of the firm. Use `body-md` for standard reading and `label-md` for metadata.
*   **Hierarchy Strategy:** Create "Editorial Breathing Room." If you have a `headline-lg`, ensure there is at least 48px of whitespace before the `body-lg` begins. Scale is our primary tool for guiding the eye, not bolding or colors.

---

## 4. Elevation & Depth
In a system with 0px rounding, traditional shadows can look messy. We use **Tonal Layering** as our primary elevation tool.

*   **The Layering Principle:** 
    *   **Level 0:** `surface` (The floor)
    *   **Level 1:** `surface-container-low` (Subtle inset)
    *   **Level 2:** `surface-container-highest` (Prominent callouts)
*   **Ambient Shadows:** If an element must float (e.g., a high-stakes modal), use an ultra-diffused shadow: `box-shadow: 0 20px 50px rgba(25, 28, 29, 0.06)`. The shadow must feel like ambient light hitting a surface, not a "drop shadow" effect.
*   **The "Ghost Border" Fallback:** For accessibility in form fields, use the `outline-variant` token at **15% opacity**. This provides a visual hint of a container without breaking the "No-Line" rule.

---

## 5. Components

### Buttons
*   **Primary:** Sharp 0px corners. Background: `primary` gradient. Text: `on-primary`. 
*   **Secondary:** Background: `surface-container-high`. Text: `on-surface`. No border.
*   **Tertiary:** Text-only in `on-tertiary-container` (Gold). Use for low-priority actions like "Cancel" or "View Archive."
*   **Interaction:** On hover, primary buttons should shift to `primary-fixed-dim`.

### Input Fields
*   **Style:** Use a solid background `surface-container-highest` with a 2px bottom-bar in `outline-variant`. 
*   **Focus State:** The bottom-bar transitions to `tertiary-fixed-dim` (Gold) to signal active engagement.
*   **Error:** Background remains the same, but the bottom-bar shifts to `error`.

### Cards & Lists
*   **Rule:** **Forbid dividers.**
*   **Execution:** Use vertical white space (32px minimum) to separate list items. For cards, use background color shifts (e.g., `surface-container-lowest` on a `surface` background). 
*   **Legal Accents:** Use a 4px vertical "accent stripe" of `tertiary` (Gold) on the left side of a card to denote "Active" or "Urgent" status.

### Chips (Case Tags)
*   **Style:** Small, sharp rectangles using `secondary-container`. Text in `on-secondary-container`. 
*   **Usage:** For categorizing law types (e.g., "Corporate," "Litigation").

---

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical layouts (e.g., a 60/40 split) to create a premium editorial feel.
*   **Do** prioritize `primary` (Midnight Blue) for most surfaces to maintain a "Sober" and "Trustworthy" atmosphere.
*   **Do** use `tertiary` (Gold) sparingly. It is a "Signature" color meant for high-value highlights, not for general UI.

### Don't:
*   **Don't** use any border-radius. Even a 2px radius will break the "Sharp UI" requirement.
*   **Don't** use generic icons. If an icon is needed, use ultra-thin (1pt) stroke weights that match the sharp edges of the system.
*   **Don't** crowd the layout. If you feel a section needs a divider line, it actually needs more whitespace. 
*   **Don't** use pure black. Always use `on-surface` (#191c1d) or `on-primary-fixed` (#0b1d2d) for text to maintain tonal depth.

---
**Director's Note:** This system is about the "unsaid." The authority of a legal firm is conveyed through the stability of the grid and the refusal to use trendy, bubbly UI patterns. Keep it sharp, keep it deep, and let the typography do the heavy lifting.