# Design System Document: The Editorial Voyager

## 1. Overview & Creative North Star
**Creative North Star: "The Fluid Concierge"**

This design system rejects the rigid, boxy constraints of traditional travel apps in favor of a high-end editorial experience. We are moving away from "utility-first" and toward "experience-first." The layout should feel like a premium travel magazine—dynamic, breathing, and sophisticated. 

We break the "template" look through **Intentional Asymmetry** (e.g., staggering card heights in a feed), **Overlapping Elements** (e.g., category icons bleeding slightly out of their containers), and **High-Contrast Typography Scales** (pairing massive display text with tiny, precise labels). The goal is to make the user feel like they are curated, not just organized.

---

## 2. Colors & Surface Philosophy

The palette is anchored by a deep "Travel Blue" (`primary`), supported by vibrant aquatic accents and warm earthy undertones to represent sea, sky, and land.

### The "No-Line" Rule
**Standard 1px borders are strictly prohibited.** To define sections, use background color shifts. For example, a `surface-container-low` section should sit directly against a `surface` background. The transition between colors is the boundary.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. We use tonal nesting to create depth:
*   **Base Layer:** `surface` (#f7f5ff)
*   **Secondary Content Areas:** `surface-container-low` (#efefff)
*   **Interactive Cards:** `surface-container-lowest` (#ffffff) for a "lifted" feel, or `surface-container-high` (#dde1ff) for inset information.
*   **Depth Principle:** Never place two identical surface tokens adjacent to one another. Always step up or down the hierarchy to denote a change in context.

### The "Glass & Gradient" Rule
To elevate the mobile experience:
*   **Glassmorphism:** Use `surface` or `primary_container` at 70% opacity with a `20px` backdrop-blur for top navigation bars and floating overlays.
*   **Signature Textures:** Main CTAs should not be flat. Apply a subtle linear gradient from `primary` (#0058bb) to `primary_dim` (#004ca4) at a 135-degree angle to give the button "weight" and soul.

---

## 3. Typography: The Editorial Voice

We utilize two distinct sans-serif families to balance authority with friendliness.

*   **Display & Headlines (Plus Jakarta Sans):** These are your "Editorial Hooks." Use `display-lg` for destination names and `headline-md` for section titles. The wide apertures of Jakarta Sans feel "modern" and "open," like a wide-horizon landscape.
*   **Body & Titles (Be Vietnam Pro):** This is your "Functional Guide." It is incredibly legible at small sizes on mobile. Use `body-md` for itinerary descriptions and `label-sm` for metadata (dates, prices).
*   **The Hierarchy Rule:** Always maintain at least a 2-step jump in the scale between a headline and its sub-copy to ensure a high-end contrast ratio.

---

## 4. Elevation & Depth

We eschew "Material Design" shadows in favor of **Tonal Layering**.

*   **Ambient Shadows:** When a card must float (e.g., a featured trip), use a shadow with a 24px blur, 0px spread, and 6% opacity. The shadow color must be a tinted version of `on_surface` (#232c51), never pure black.
*   **The Ghost Border Fallback:** If accessibility requires a stroke (e.g., in high-contrast modes), use `outline_variant` (#a2abd7) at **15% opacity**. It should be felt, not seen.
*   **Layering Example:** Place a `surface-container-lowest` card (White) on top of a `surface-container` (Lavender-ish) background. The natural contrast provides all the "lift" necessary.

---

## 5. Components

### The Signature Floating Action Button (FAB)
The FAB is the "Compass" of this system. 
*   **Style:** `primary` background, `on_primary` icon. 
*   **Shape:** Use `xl` (1.5rem) roundedness rather than a perfect circle to feel more custom. 
*   **Motion:** On scroll, the FAB should shrink from an extended fab (Label + Icon) to just an icon.

### Cards & Itinerary Lists
*   **Rule:** Forbid divider lines. 
*   **Separation:** Use `spacing-6` (1.5rem) of vertical white space or a subtle shift from `surface` to `surface-container-low`.
*   **Visual Soul:** Trip cards should use `xl` corner radius and feature a semi-transparent `secondary_container` pill at the top-right for the category (e.g., "Flight", "Hotel").

### Input Fields
*   **Style:** Minimalist. No bottom line. Use a `surface-container-highest` background with a `sm` (0.25rem) corner radius. 
*   **Focus State:** Shift background to `surface-container-lowest` and add a 2px `primary` ghost-border at 20% opacity.

### Category Chips
*   **Selection:** On selection, transition from `surface-variant` to `secondary`. Use `full` roundedness. 
*   **Feedback:** Use a haptic-like micro-interaction (scale 0.95) when tapped.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical margins. A 24px left margin and a 16px right margin on a horizontal scroll list creates a "leading" feel.
*   **Do** use `primary_fixed` for high-emphasis highlights in body text to guide the eye.
*   **Do** leverage the `spacing-20` (5rem) value for bottom-of-page breathing room, ensuring the FAB never covers content.

### Don't
*   **Don't** use 100% opaque black for text. Always use `on_surface` (#232c51) for a softer, premium feel.
*   **Don't** use "Standard Blue" (#0000FF). Only use the specific `primary` (#0058bb) defined in the tokens.
*   **Don't** use hard corners. Even the smallest elements (checkboxes) should use the `sm` (0.25rem) token to maintain the "friendly" brand promise.

---

## 7. Spacing & Rhythm
Rhythm is dictated by the **Soft-Grid**. 
*   **Padding:** Use `spacing-4` (1rem) for internal card padding and `spacing-6` (1.5rem) for screen-edge gutters.
*   **Stacking:** Use `spacing-1` and `spacing-2` for micro-relationships (e.g., a label above an input) and `spacing-10` for macro-relationships (e.g., between different itinerary days).