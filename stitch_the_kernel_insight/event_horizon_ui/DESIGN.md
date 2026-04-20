# Design System Specification: Atmospheric Command & Control

## 1. Overview & Creative North Star
**Creative North Star: "The Kinetic Observatory"**

The objective of this design system is to move beyond the clichéd "dashboard" and create an immersive, cinematic environment that feels like a high-stakes mission control center. We are blending the raw, technical precision of NASA’s telemetry systems with the moody, high-contrast aesthetics of a premium cyberpunk interface.

To break the "template" look, we reject rigid, boxed-in layouts. Instead, we use **intentional asymmetry**, **overlapping glass layers**, and **high-contrast typography scales**. The interface should feel like a living HUD (Heads-Up Display) projected onto a window overlooking deep space—technical, yet breathable; complex, yet impeccably organized.

---

## 2. Colors & Surface Philosophy
The palette is built on a foundation of "Deep Space Navy," punctuated by high-energy luminous accents.

### The Color Palette
*   **Primary Accent:** `primary` (#a8e8ff) / `primary_container` (#00d4ff). This is our "Electric Cyan," reserved for active states and critical path interactions.
*   **Secondary Accent:** `secondary` (#d2bbff). A sophisticated violet used for secondary data streams and deep-layer navigation.
*   **Status Indicators:**
    *   **Running:** `tertiary` (#6af7ba) — A vibrant emerald.
    *   **Ready/Waiting:** `amber` (#F59E0B).
    *   **Terminated:** `error` (#ffb4ab).
    *   **New:** `blue` (#3B82F6).

### The "No-Line" Rule
Explicitly prohibited: 1px solid borders for sectioning content. To define boundaries, we use **Tonal Transitions**. Instead of drawing a line, separate a section by shifting the background from `surface` (#0e1320) to `surface_container_low` (#161b29). This creates a sophisticated, "carved" look rather than a "pasted" look.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of frosted glass.
1.  **Base Layer:** `surface_dim` or `surface_container_lowest`.
2.  **Sectional Blocks:** `surface_container_low`.
3.  **Active Cards:** `surface_container_high`.
4.  **Modals/Popovers:** `surface_container_highest` with a 16px backdrop-blur.

### The Glass & Gradient Rule
To achieve "visual soul," primary CTAs and hero headers must use subtle atmospheric gradients (e.g., `primary` transitioning into `primary_container` at a 135° angle). Use glassmorphism (`rgba(15, 26, 54, 0.65)` with `16px blur`) for floating panels to let underlying grid patterns and data streams bleed through.

---

## 3. Typography
Our typography is a trio designed to balance authority, readability, and technicality.

*   **Headlines (Space Grotesk):** Bold and authoritative. Use `display-lg` and `headline-lg` to create massive, editorial moments that break the technical density of the app.
*   **Body & UI (Inter/DM Sans):** The workhorse. Clean, neutral, and highly legible. Use `body-md` for the bulk of the content.
*   **Technical Data (JetBrains Mono):** This is non-negotiable for stats, process IDs, and timestamps. It signals "Developer Precision."

---

## 4. Elevation & Depth
In this system, depth is a product of light and layering, not drop shadows.

*   **The Layering Principle:** Stack `surface-container` tiers. A `surface-container-highest` card sitting on a `surface-container-low` section provides all the visual separation required.
*   **Ambient Shadows:** If a floating element (like a context menu) requires a shadow, it must be ultra-diffused: `blur: 40px`, `spread: 0`, `opacity: 8%`, using the `primary` color as the shadow tint rather than black.
*   **The Ghost Border:** If a boundary is strictly required for accessibility, use a "Ghost Border"—the `outline_variant` token at **15% opacity**. It should feel like a faint glint of light on the edge of a glass pane.
*   **The Signature Glow:** Interactive elements (like an active process card) should utilize a `0 0 12px rgba(0, 212, 255, 0.35)` outer glow to simulate a luminous display.

---

## 5. Components

### Buttons
*   **Primary:** Pill-shaped (`rounded-full`), `primary_container` background, `on_primary_container` text.
*   **Secondary:** Pill-shaped, `outline` ghost border, with a subtle `surface_variant` hover state.
*   **States:** On hover, primary buttons should increase their outer glow, never change their base hex color.

### High-Tech Glass Panels
Containers for data should use the `surface_container_low` token with a `backdrop-filter: blur(16px)`. Ensure a 48px grid pattern is visible in the background layer to provide a "tactical" feel.

### Data Tables
*   **No Dividers:** Separate rows using a subtle background toggle between `surface` and `surface_container_low`.
*   **Headers:** Use `label-sm` in JetBrains Mono, all-caps with 0.1em letter spacing.
*   **Alignment:** Monospaced data must be right-aligned for numerical comparison.

### Interactive Diagrams (Process Maps)
*   Nodes should be pill-shaped or hexagonal.
*   Connection lines should use `primary` at 30% opacity, with "data packets" (small glowing dots) occasionally animating along the path.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace Negative Space:** Let the "Deep Space Navy" breathe. Complexity doesn't mean clutter.
*   **Use Asymmetry:** Place a large `display-lg` headline off-center to create a high-end editorial feel.
*   **Layer with Purpose:** Ensure that every level of "Glass" serves to elevate more important information.

### Don't:
*   **Don't use 100% white:** Use `on_surface` (#dde2f5) or `on_surface_variant` (#bbc9cf) for text. Pure white is too harsh for the "Control Room" environment.
*   **Don't use 1px solid borders:** It breaks the "NASA/Cyberpunk" immersion and makes the UI look like a standard SaaS template.
*   **Don't use standard easing:** Use `cubic-bezier(0.16, 1, 0.3, 1)` for all transitions. This "Expo Out" feel is snappier and more premium.

---

## 7. Spacing Scale
We utilize a strict 8px-based grid for components, but a fluid, larger scale for layout sections (e.g., 64px, 80px, 128px) to ensure the interface feels "Big Screen" and cinematic.

*   **Small:** 8px / 16px (Internal padding)
*   **Medium:** 24px / 32px (Component gaps)
*   **Large:** 48px / 64px (Section margins)