# The Kernel Insight: Interactive Process Management Simulator — Full UI Design & Implementation Prompt

> **Usage:** Use this prompt as a single, complete specification to design and build the entire UI for "The Kernel Insight" — an educational OS process management simulator for MCS 301. This prompt covers every section, every component, every design token, and every interaction pattern required to produce a production-quality, pixel-perfect single-page web application.

---

## Prompt

Design and implement a premium, single-page interactive educational web application called **"The Kernel Insight"** — a glass-box process management simulator for an MCS 301 Final Course Output. The application contains a cinematic landing hero followed by five interactive modules that visualize how an operating system manages processes. The viewport is **1440px desktop**, rendered full-screen without a browser chrome frame. The entire page is a continuous vertical scroll with section anchoring.

---

### Overall Aesthetic

A **"Cyperpunk Control Room"** meets **"NASA Mission Control"** aesthetic — think the disciplined darkness of Vercel's design system fused with the data-forward luminosity of Bloomberg Terminal, accented with the atmospheric glow of Stripe's gradient artistry. The interface feels like peering through a high-tech glass panel into the inner workings of an operating system kernel. Deep space-navy backgrounds, electric cyan highlights, subtle violet secondary accents, and floating glass-morphism panels create a sense of depth and technological sophistication. Every element breathes authority and precision — this is NOT a toy educational demo; this is a premium instrument. Micro-animations and glow effects bring the UI to life, evoking a living, pulsing machine.

---

### Design Tokens

**Color Palette:**

| Token | Hex | Usage |
|---|---|---|
| `--bg-deep` | `#060B18` | Page background, deepest layer |
| `--bg-surface` | `#0A1128` | Section backgrounds, card fills |
| `--bg-elevated` | `#0F1A36` | Elevated panels, modals, tooltips |
| `--bg-glass` | `rgba(15, 26, 54, 0.65)` | Glassmorphism card backgrounds (with `backdrop-filter: blur(16px)`) |
| `--border-subtle` | `rgba(0, 212, 255, 0.12)` | Default borders on glass panels |
| `--border-glow` | `rgba(0, 212, 255, 0.35)` | Active/hover state borders |
| `--accent-cyan` | `#00D4FF` | Primary accent — headings, active states, glow, links, primary buttons |
| `--accent-cyan-dim` | `#0097B8` | Muted cyan for secondary indicators |
| `--accent-violet` | `#7C3AED` | Secondary accent — secondary buttons, tags, decorative gradients |
| `--accent-violet-dim` | `#5B21B6` | Deeper violet for backgrounds behind badges |
| `--accent-green` | `#10B981` | Success state, "Running" process state |
| `--accent-amber` | `#F59E0B` | Warning, "Ready" or "Waiting" process state |
| `--accent-rose` | `#F43F5E` | Error/danger, "Terminated" process state |
| `--accent-blue` | `#3B82F6` | Info, "New" process state |
| `--text-primary` | `#E8ECF4` | Primary text — headings, body |
| `--text-secondary` | `#94A3B8` | Secondary text — descriptions, labels |
| `--text-muted` | `#64748B` | Muted text — captions, timestamps, disabled |
| `--text-inverse` | `#060B18` | Text on light/accent backgrounds |

**Typography:**

| Role | Font | Weight | Size | Line-Height | Letter-Spacing |
|---|---|---|---|---|---|
| Hero headline | Space Grotesk | Bold (700) | 64px | 1.1 | -1.5px |
| Section titles (H2) | Space Grotesk | Bold (700) | 40px | 1.2 | -0.8px |
| Subsection titles (H3) | Space Grotesk | SemiBold (600) | 28px | 1.3 | -0.4px |
| Body text | DM Sans | Regular (400) | 16px | 1.65 | 0 |
| Body emphasis | DM Sans | Medium (500) | 16px | 1.65 | 0 |
| Buttons / labels | DM Sans | SemiBold (600) | 14px | 1 | 0.3px |
| Code / data / registers | JetBrains Mono | Regular (400) | 14px | 1.5 | 0 |
| Caption / small | DM Sans | Regular (400) | 12px | 1.5 | 0.2px |

**Spacing Scale:** 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64 / 80 / 120px

**Border Radius Scale:** 4px (pills, tags) / 8px (inputs, small cards) / 12px (medium cards) / 16px (large cards, panels) / 24px (hero cards) / 9999px (fully rounded buttons)

**Shadow Scale:**
- `--shadow-sm`: `0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)`
- `--shadow-md`: `0 4px 16px rgba(0, 0, 0, 0.4)`
- `--shadow-lg`: `0 10px 40px rgba(0, 0, 0, 0.5)`
- `--shadow-glow-cyan`: `0 0 30px rgba(0, 212, 255, 0.15), 0 0 60px rgba(0, 212, 255, 0.05)`
- `--shadow-glow-violet`: `0 0 30px rgba(124, 58, 237, 0.15), 0 0 60px rgba(124, 58, 237, 0.05)`

---

### Background & Canvas

The page background is a deep `#060B18` with a subtle animated grid pattern overlay: thin lines of `rgba(0, 212, 255, 0.04)` forming a 48px grid, giving the appearance of a circuit board blueprint. Behind the hero area, two large gradient mesh orbs float and drift with a slow CSS animation (20s infinite): one is a 600px diameter circle of `#00D4FF` at 6% opacity with 300px Gaussian blur, drifting near the top-right; the second is a 500px diameter circle of `#7C3AED` at 5% opacity with 250px Gaussian blur, drifting near the bottom-left. These orbs are `position: fixed` and remain visible during scroll at low opacity, creating atmospheric depth throughout the entire page. Each major section is separated by a horizontal rule — a 1px gradient line that fades from transparent → `#00D4FF` at 30% opacity → transparent, spanning 60% of the container width, centered.

---

### Navigation Bar (fixed, full-width, height 64px, z-index 100)

Background: `rgba(6, 11, 24, 0.8)` with `backdrop-filter: blur(16px)` and a 1px bottom border in `rgba(0, 212, 255, 0.1)`. Inner container: max-width 1280px, centered, horizontal padding 32px. Flexbox: `justify-content: space-between; align-items: center`.

- **Left:** Logo — the text "⚛ THE KERNEL INSIGHT" in Space Grotesk Bold 18px `#00D4FF`, with subtle `text-shadow: 0 0 20px rgba(0, 212, 255, 0.3)`. The "⚛" is a decorative atom-like icon described as: a small circular nucleus (4px) with two elliptical orbit rings (outlined, 1.5px stroke, tilted 30° and -30°), all in `#00D4FF`, 20px total size.
- **Center:** Navigation links arranged horizontally with 28px spacing. Links in DM Sans Medium 14px `#94A3B8`. Items: "Process States", "CPU Scheduler", "Context Switch", "Concurrency", "Quiz". Each link is a scroll anchor. Hover state: color transitions to `#00D4FF`, with a 2px bottom underline animating in from center (scaleX 0→1), `transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1)`. Active section link gets permanent `#00D4FF` color and the underline stays visible.
- **Right:** A "Start Simulation" primary CTA button — background: linear-gradient(135deg, `#00D4FF`, `#0097B8`), text: DM Sans SemiBold 14px `#060B18`, height 40px, padding 0 24px, border-radius 9999px. Hover: `box-shadow: 0 0 24px rgba(0, 212, 255, 0.35)`, background shifts to `linear-gradient(135deg, #33DFFF, #00D4FF)`, scale(1.03), `transition: all 250ms ease`.

---

### Section 1: Hero (viewport height: 100vh, flexbox centered)

Full-viewport hero section. Flexbox column, centered horizontally and vertically. Max-width for text content: 800px, centered.

- **Overline tag:** A small pill badge above the headline — background `rgba(0, 212, 255, 0.1)`, border `1px solid rgba(0, 212, 255, 0.25)`, border-radius 9999px, padding 6px 16px. Text: "MCS 301 — FINAL COURSE OUTPUT" in JetBrains Mono Regular 11px `#00D4FF`, letter-spacing 2px, uppercase.
- **Headline:** "The Kernel Insight" in Space Grotesk Bold 64px `#E8ECF4`, text-align center. The words "Kernel" should have a subtle gradient fill: linear-gradient to right from `#00D4FF` to `#7C3AED`, applied via `background-clip: text; -webkit-text-fill-color: transparent`. Below it, `text-shadow: 0 0 80px rgba(0, 212, 255, 0.15)` on the entire heading for atmospheric halo.
- **Subheadline:** "An Interactive Process Management Simulator" in Space Grotesk SemiBold 24px `#94A3B8`, text-align center, margin-top 16px.
- **Description paragraph:** "Step inside the execution core of an operating system. Observe process lifecycles, witness context switching in real-time, and explore how the CPU orchestrates concurrent processes with precision and speed." in DM Sans Regular 17px `#64748B`, text-align center, max-width 620px, margin 24px auto 0, line-height 1.7.
- **CTA group (flexbox row, gap 16px, centered, margin-top 40px):**
  - Primary button: "Begin Exploration →" — background linear-gradient(135deg, `#00D4FF`, `#7C3AED`), text DM Sans SemiBold 15px `#FFFFFF`, height 48px, padding 0 32px, border-radius 9999px. Hover: `box-shadow: 0 0 30px rgba(0, 212, 255, 0.3), 0 0 60px rgba(124, 58, 237, 0.15)`, brightness(1.1), scale(1.04), `transition: all 300ms ease`.
  - Secondary button: "View Source Code" — background transparent, border `1px solid rgba(0, 212, 255, 0.3)`, text DM Sans Medium 15px `#00D4FF`, height 48px, padding 0 32px, border-radius 9999px. Hover: background `rgba(0, 212, 255, 0.08)`, border-color `rgba(0, 212, 255, 0.5)`, `transition: all 250ms ease`.
- **Scroll indicator (bottom center, absolute, bottom 32px):** A small animated chevron-down icon (outlined, 24px, stroke 1.5px, `#64748B`) with a gentle infinite bounce animation: translateY(0 → 8px → 0) over 2s ease-in-out. Below it, "Scroll to explore" in DM Sans Regular 12px `#64748B`.
- **Decorative floating elements:** 3-4 small glassmorphism "process cards" float around the hero at various positions (top-left, mid-right, bottom-left), each containing a snippet of fake process data. Example card: background `var(--bg-glass)`, border `1px solid var(--border-subtle)`, border-radius 12px, padding 16px, width ~180px. Content: "PID: 1024" in JetBrains Mono 12px `#00D4FF`, "chrome.exe" in DM Sans Medium 13px `#E8ECF4`, a small colored dot (8px circle, `#10B981`) and "Running" label in DM Sans 11px `#10B981`. These cards have a slow float animation: translateY oscillating ±12px over 6-8s, each with a different delay for organic motion. Opacity around 40-60% to not compete with the main headline.

---

### Section 2: Module 1 — Process Lifecycle States (scroll section, padding 120px 0)

Container: max-width 1280px, centered, padding 0 32px.

- **Section header (centered, margin-bottom 64px):**
  - Module label: "MODULE 01" in JetBrains Mono Regular 12px `#7C3AED`, letter-spacing 3px, uppercase, margin-bottom 12px.
  - Title: "Process Lifecycle States" in Space Grotesk Bold 40px `#E8ECF4`.
  - Subtitle: "Observe how a task transitions through its lifecycle — from creation to termination." in DM Sans Regular 16px `#94A3B8`, max-width 560px, margin 12px auto 0.

- **Interactive State Diagram (center of section):**
  A large glassmorphism panel, background `var(--bg-glass)`, border `1px solid var(--border-subtle)`, border-radius 24px, padding 48px, `box-shadow: var(--shadow-lg)`.

  Inside, render a **process state diagram** as a connected node graph, laid out horizontally with slight vertical offsets:

  Five state nodes arranged in a flow pattern:
  1. **"New"** — leftmost. A rounded-rect node, 140px × 64px, background `rgba(59, 130, 246, 0.15)`, border `2px solid #3B82F6`, border-radius 12px. Label: "NEW" in Space Grotesk SemiBold 16px `#3B82F6`, centered. A small square-plus icon (16px, outlined, `#3B82F6`) above the label.
  2. **"Ready"** — second from left, slightly lower. 140px × 64px, background `rgba(245, 158, 11, 0.15)`, border `2px solid #F59E0B`, border-radius 12px. Label: "READY" in `#F59E0B`. A clock icon (16px, outlined) above.
  3. **"Running"** — center, prominent, slightly larger 160px × 72px, background `rgba(16, 185, 129, 0.15)`, border `2px solid #10B981`, border-radius 12px. Pulsing glow: `box-shadow: 0 0 20px rgba(16, 185, 129, 0.2)` with a 2s pulse animation. Label: "RUNNING" in `#10B981`. A play-circle icon (18px, outlined) above.
  4. **"Waiting"** — below Running, offset right. 140px × 64px, background `rgba(245, 158, 11, 0.15)`, border `2px solid #F59E0B`, border-radius 12px. Label: "WAITING" in `#F59E0B`. A pause-circle icon (16px, outlined) above.
  5. **"Terminated"** — rightmost. 140px × 64px, background `rgba(244, 63, 94, 0.15)`, border `2px solid #F43F5E`, border-radius 12px. Label: "TERMINATED" in `#F43F5E`. A stop-circle icon (16px, outlined) above.

  **Connecting arrows** between states: SVG lines with arrowhead markers, stroke `rgba(0, 212, 255, 0.4)`, stroke-width 2px, stroke-dasharray for dashed style. Arrow labels in JetBrains Mono 11px `#94A3B8` positioned at midpoints:
  - New → Ready: label "Admitted"
  - Ready → Running: label "Dispatched"
  - Running → Ready: label "Interrupted"
  - Running → Waiting: label "I/O Wait"
  - Waiting → Ready: label "I/O Complete"
  - Running → Terminated: label "Exit"

  **Interaction:** Clicking on a state node highlights it — the border glow intensifies, `box-shadow: 0 0 30px [stateColor at 0.4]`, and a **detail panel** slides in from the right side of the diagram card (or appears below on smaller viewports). The detail panel is a nested glass card (background `var(--bg-elevated)`, border `1px solid var(--border-subtle)`, border-radius 12px, padding 24px, max-width 380px) containing:
  - State name in Space Grotesk SemiBold 20px, colored by state.
  - Description paragraph in DM Sans Regular 15px `#94A3B8`, 3-4 sentences explaining what this state means.
  - "Transitions from:" list of incoming states.
  - "Transitions to:" list of outgoing states.
  - Each transition listed as a small pill: background `rgba(state-color, 0.1)`, border `1px solid rgba(state-color, 0.2)`, text in state-color, DM Sans Medium 12px.

  **Animated demo button:** Below the diagram, a button "▶ Auto-Play Lifecycle Demo" — ghost style, border `1px solid rgba(0, 212, 255, 0.3)`, DM Sans Medium 14px `#00D4FF`, height 40px, padding 0 24px, border-radius 8px. When clicked, a glowing token (12px circle, `#00D4FF`, with a 10px glow trail) automatically traverses the state diagram along a predefined path (New → Ready → Running → Waiting → Ready → Running → Terminated) with 1.5s pause at each state, highlighting the arrow and node as it passes.

---

### Section 3: Module 2 — CPU Scheduling Simulator (scroll section, padding 120px 0)

Background variation: a slightly lighter band — `linear-gradient(180deg, #060B18 0%, #0A1128 50%, #060B18 100%)` — to create section rhythm.

Container: max-width 1280px, centered, padding 0 32px.

- **Section header (centered, margin-bottom 64px):** Same pattern — "MODULE 02", title "CPU Scheduling Simulator" in 40px, subtitle "Configure processes and watch the Round-Robin scheduler allocate CPU time in real-time."

- **Layout: Two-column (CSS Grid, `grid-template-columns: 380px 1fr`, gap 32px):**

  **Left column — Process Input Panel:**
  A glass card, background `var(--bg-glass)`, border `1px solid var(--border-subtle)`, border-radius 16px, padding 32px.

  - Panel title: "Process Configuration" in Space Grotesk SemiBold 18px `#E8ECF4`, margin-bottom 24px.
  - **Time Quantum slider:** Label "Time Quantum" in DM Sans Medium 13px `#94A3B8`. A range slider from 1 to 10, current value displayed in JetBrains Mono Medium 20px `#00D4FF` next to the label. Slider track: height 4px, background `#0F1A36`, border-radius 2px. Filled portion: `#00D4FF`. Thumb: 20px circle, background `#00D4FF`, border `3px solid #060B18`, `box-shadow: 0 0 12px rgba(0, 212, 255, 0.3)`.
  - **Process list:** Below the slider, a scrollable list (max-height ~320px, overflow-y auto, custom scrollbar in `#0F1A36` track / `#00D4FF` thumb, 4px wide). Each process entry is a row: background `rgba(15, 26, 54, 0.5)`, border `1px solid rgba(0, 212, 255, 0.08)`, border-radius 8px, padding 12px 16px, margin-bottom 8px. Content per row:
    - Left: colored dot (10px, color matching process), process name in DM Sans Medium 14px `#E8ECF4`, "Burst: 6" in JetBrains Mono 12px `#94A3B8`.
    - Right: a small trash icon button (16px, outlined, `#64748B`, hover: `#F43F5E`, transition 200ms).
  - **Add process form:** Below the list. Two input fields side by side (flexbox, gap 12px):
    - "Process Name" text input: height 40px, background `#0A1128`, border `1px solid rgba(0, 212, 255, 0.15)`, border-radius 8px, padding 0 14px, DM Sans Regular 14px `#E8ECF4`, placeholder color `#64748B`. Focus: border-color `#00D4FF`, `box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1)`.
    - "Burst Time" number input: same style, width ~100px.
  - "Add Process" button: full-width below the inputs, margin-top 12px, background `rgba(0, 212, 255, 0.1)`, border `1px solid rgba(0, 212, 255, 0.25)`, DM Sans SemiBold 14px `#00D4FF`, height 40px, border-radius 8px. Hover: background `rgba(0, 212, 255, 0.18)`.
  - **Control buttons (flexbox row, gap 12px, margin-top 20px):**
    - "▶ Run" — filled button, background `#10B981`, DM Sans SemiBold 14px `#060B18`, height 40px, flex 1, border-radius 8px. Hover: brightness(1.15), shadow glow green.
    - "⏸ Pause" — filled, background `#F59E0B`, same styling.
    - "↻ Reset" — outlined, border `1px solid #F43F5E`, DM Sans SemiBold 14px `#F43F5E`, same sizing. Hover: background `rgba(244, 63, 94, 0.1)`.

  **Right column — Gantt Chart Visualization:**
  A glass card, background `var(--bg-glass)`, border `1px solid var(--border-subtle)`, border-radius 16px, padding 32px.

  - Panel title: "Execution Timeline (Gantt Chart)" in Space Grotesk SemiBold 18px `#E8ECF4`, margin-bottom 24px.
  - **Ready Queue display:** A horizontal strip at the top labeled "Ready Queue" in JetBrains Mono 11px `#94A3B8`, uppercase, letter-spacing 2px. Below it, a flexbox row of small process pills (background `rgba(process-color, 0.2)`, border `1px solid process-color`, border-radius 6px, padding 4px 12px, DM Sans Medium 12px in process-color). Pills animate in/out with a slide-left transition.
  - **Gantt chart area:** Below the queue, a horizontal bar chart. Y-axis = process names (DM Sans Medium 13px `#94A3B8`). X-axis = time units (JetBrains Mono 11px `#64748B`), with tick marks every unit, thin vertical grid lines in `rgba(0, 212, 255, 0.06)`. Each process gets a horizontal track. Execution blocks are rounded rectangles (height 28px, border-radius 4px, background: the process's assigned color at 70% opacity, border-left `2px solid process-color`). The currently executing block has a pulsing glow animation. Idle gaps are left empty (transparent).
  - **CPU Status indicator:** Below the Gantt, a horizontal bar (full-width, height 48px, background `var(--bg-elevated)`, border-radius 8px, border `1px solid var(--border-subtle)`). Shows the currently running process name, PID, and time remaining. "CPU" label in JetBrains Mono Bold 12px `#00D4FF`. Process name in DM Sans SemiBold 14px `#E8ECF4`. A linear progress bar inside (height 4px, background track `#0F1A36`, fill animating in accent-green `#10B981`).
  - **Statistics row:** Below CPU status, a flexbox row of 4 stat pills: "Avg Wait: 4.2" / "Avg Turnaround: 7.1" / "Throughput: 0.42" / "Switches: 5" — each in a mini glass card (background `rgba(15, 26, 54, 0.6)`, border `1px solid rgba(0, 212, 255, 0.08)`, border-radius 8px, padding 12px 16px). Label in DM Sans Regular 11px `#64748B`. Value in JetBrains Mono SemiBold 18px `#00D4FF`.

---

### Section 4: Module 3 — Context Switching Visualizer (scroll section, padding 120px 0)

Container: max-width 1280px, centered, padding 0 32px.

- **Section header:** "MODULE 03", "Context Switching" in 40px, subtitle "Watch the CPU save and restore process states during a context switch — step by step."

- **Layout: Single large glass panel, centered, max-width 960px.**

  The panel has background `var(--bg-glass)`, border `1px solid var(--border-subtle)`, border-radius 24px, padding 48px, `box-shadow: var(--shadow-lg)`.

  **Three-column layout inside (CSS Grid, `grid-template-columns: 1fr auto 1fr`, gap 0, items vertically centered):**

  - **Left: "Process A" PCB card.** A styled card (background `var(--bg-elevated)`, border `2px solid #00D4FF`, border-radius 16px, padding 24px, width 280px). Header: "Process A – PID 1001" in Space Grotesk SemiBold 16px `#00D4FF`, a small circle dot (8px, `#10B981`) indicating active. Below, a list of register rows:
    - Each row: label (JetBrains Mono 12px `#64748B`, width 80px) and value (JetBrains Mono Medium 14px `#E8ECF4`). Rows: "PC" → "0x7FFA2C", "SP" → "0xFFDE80", "AX" → "0x004A", "BX" → "0x1F3C", "FLAG" → "0b1001".
    - Row background alternates between transparent and `rgba(0, 212, 255, 0.03)`, padding 8px 12px, border-radius 4px.

  - **Center: The CPU / Switch Animation Column (width 200px).** A vertical column with:
    - Top: downward arrow icon (24px, `#00D4FF`, outlined) labeled "SAVE" in JetBrains Mono 10px `#00D4FF`, uppercase.
    - Center: a large CPU icon representation — a square chip shape (80px × 80px), borders on all four sides with small pin notches (drawn purely with CSS borders or described as: a rounded-rect `#0F1A36` background, `border: 2px solid #00D4FF`, border-radius 8px, with 4 small 8px × 3px horizontal bars extending from each side resembling chip pins, in `#00D4FF`). Inside the chip: "CPU" in Space Grotesk Bold 16px `#00D4FF`. Below the chip, a status label: "Switching…" in JetBrains Mono 12px `#F59E0B`, with a blinking cursor animation.
    - Bottom: upward arrow icon (24px, `#7C3AED`) labeled "RESTORE" in JetBrains Mono 10px `#7C3AED`, uppercase.
    - Connecting animated arrows: dashed lines from left card → CPU → right card, with traveling dots (4px circles of `#00D4FF` and `#7C3AED` respectively) animating along the dashes during a context switch.

  - **Right: "Process B" PCB card.** Same structure as Process A, but border `2px solid #7C3AED`, labels in `#7C3AED`, status dot `#F59E0B` (waiting). Different register values.

  **Below the three columns:**
  - **Step-by-step timeline strip:** A horizontal stepper (flexbox, gap 0, full-width, margin-top 40px). 5 steps:
    1. "Save PC" 2. "Save Registers" 3. "Update PCB" 4. "Load New PCB" 5. "Restore & Resume"
    - Each step is a circle (32px, border `2px solid #0F1A36`) with step number inside (DM Sans SemiBold 13px `#64748B`), connected by a line (height 2px, background `#0F1A36`, flex-grow). When active, circle fills with `#00D4FF`, number becomes `#060B18`, connecting line transitions to `#00D4FF`. Completed steps stay in `#10B981`. Step labels below in DM Sans Regular 12px `#94A3B8`.
  - **Controls (centered, margin-top 24px):**
    - "◀ Prev Step" and "Next Step ▶" buttons — ghost style, border `1px solid rgba(0, 212, 255, 0.2)`, DM Sans Medium 14px `#00D4FF`, height 40px, padding 0 20px, border-radius 8px, gap 16px between them.
    - "▶ Auto-Play" toggle button in center.
  - **Context switch counter (bottom right corner of panel):** "Context Switches: 3" in JetBrains Mono 12px `#94A3B8`, "Overhead: 12ms" below it in `#F59E0B`.

---

### Section 5: Module 4 — Concurrent Processes (scroll section, padding 120px 0)

Background: another subtle shift — `#070C1A` → `#0B1230` → `#070C1A`.

Container: max-width 1280px, centered, padding 0 32px.

- **Section header:** "MODULE 04", "Concurrent Processes" in 40px, subtitle "See how the OS juggles multiple processes on multi-core architecture."

- **Main glass panel** (full container width, background `var(--bg-glass)`, border `1px solid var(--border-subtle)`, border-radius 24px, padding 40px):

  **Top: Core selector row:** "Cores:" label in DM Sans Medium 14px `#94A3B8`, followed by segmented toggle buttons for "1 Core", "2 Cores", "4 Cores". Each segment: background `transparent`, border `1px solid rgba(0, 212, 255, 0.15)`, DM Sans Medium 13px `#94A3B8`, padding 8px 20px. Active segment: background `rgba(0, 212, 255, 0.15)`, border-color `#00D4FF`, color `#00D4FF`. Border-radius: first has left radius 8px, last has right radius 8px, middle has 0 radius. Transition 200ms.

  **Multi-core timeline visualization (margin-top 32px):**
  A vertical stack representing each CPU core:
  - Each core row: left label "Core 0" / "Core 1" etc. in JetBrains Mono SemiBold 12px `#00D4FF`, width 80px. Then a horizontal timeline track (flex-grow, height 36px, background `rgba(15, 26, 54, 0.4)`, border-radius 6px, border `1px solid rgba(0, 212, 255, 0.06)`, overflow hidden). Inside the track, process execution blocks — colored rectangles (height 100%, background: process-assigned-color at 60%, border-left `3px solid process-color`) that animate into place left-to-right as the simulator runs. Process name appears inside the block in DM Sans Medium 11px `#E8ECF4` when the block is wide enough.
  - Vertical time markers at regular intervals (thin `1px solid rgba(0, 212, 255, 0.06)` lines) with time labels below (JetBrains Mono 10px `#64748B`).
  - Gap 12px between core rows.

  **Below the timeline — Process Table (margin-top 32px):**
  A styled data table. Header row: background `rgba(0, 212, 255, 0.06)`, border-bottom `1px solid rgba(0, 212, 255, 0.12)`. Columns: "PID" / "Name" / "State" / "Core" / "Progress". Header text: DM Sans SemiBold 12px `#94A3B8`, uppercase, letter-spacing 1px, padding 12px 16px. Body rows: padding 12px 16px, border-bottom `1px solid rgba(0, 212, 255, 0.04)`. Body text: DM Sans Regular 14px `#E8ECF4`. State column renders colored status badges — small pills (background `rgba(state-color, 0.12)`, border `1px solid rgba(state-color, 0.3)`, border-radius 9999px, padding 2px 10px, DM Sans Medium 11px in state-color): "Running" green, "Ready" amber, "Waiting" amber, "Done" with a checkmark in cyan.
  Progress column: mini progress bar (width 100px, height 6px, background `#0F1A36`, border-radius 3px, filled portion in process-color).

  **Controls row (flexbox, justify-content space-between, margin-top 24px):**
  - Left: "Speed:" label + speed slider (same style as time quantum slider).
  - Right: "▶ Run All" and "↻ Reset" buttons (same styles as Module 2).

---

### Section 6: Module 5 — Knowledge Check (scroll section, padding 120px 0)

Container: max-width 800px (narrower), centered, padding 0 32px.

- **Section header:** "MODULE 05", "Knowledge Check" in 40px, subtitle "Test your understanding of process management fundamentals."

- **Quiz container:** A glass card (background `var(--bg-glass)`, border `1px solid var(--border-subtle)`, border-radius 24px, padding 48px).

  - **Progress bar (top of card):** Full width, height 6px, background `#0F1A36`, border-radius 3px. Filled portion: linear-gradient(90deg, `#00D4FF`, `#7C3AED`), width proportional to progress (e.g., 40% on question 2 of 5). Below: "Question 2 of 5" in DM Sans Medium 13px `#94A3B8`, right-aligned: "Score: 1/1" in JetBrains Mono Medium 13px `#10B981`.

  - **Question (margin-top 32px):** Question text in Space Grotesk SemiBold 22px `#E8ECF4`, line-height 1.4. Example: "What happens to the CPU registers during a context switch?"

  - **Answer options (margin-top 28px, vertical stack, gap 12px):** Four option cards, each:
    - Background `rgba(15, 26, 54, 0.4)`, border `1px solid rgba(0, 212, 255, 0.1)`, border-radius 12px, padding 16px 20px, cursor pointer.
    - Left: option letter ("A" / "B" / "C" / "D") in a circle (28px, border `1.5px solid #64748B`, DM Sans SemiBold 13px `#64748B`, centered).
    - Right: answer text in DM Sans Regular 15px `#E8ECF4`, margin-left 16px.
    - **Hover state:** border-color `rgba(0, 212, 255, 0.35)`, background `rgba(0, 212, 255, 0.05)`, option letter circle border-color `#00D4FF`, letter color `#00D4FF`, `transition: all 200ms ease`.
    - **Selected state:** border-color `#00D4FF`, background `rgba(0, 212, 255, 0.08)`, letter circle fills `#00D4FF` with letter `#060B18`.
    - **Correct answer (after submit):** border-color `#10B981`, background `rgba(16, 185, 129, 0.08)`, a checkmark icon (16px, `#10B981`) replaces the letter circle fill.
    - **Wrong answer (after submit):** border-color `#F43F5E`, background `rgba(244, 63, 94, 0.06)`, an X icon (16px, `#F43F5E`).

  - **Feedback panel (appears after answering, margin-top 20px):** A small card (background `rgba(16, 185, 129, 0.06)` for correct or `rgba(244, 63, 94, 0.06)` for wrong, border-left `3px solid #10B981` or `#F43F5E`, border-radius 0 8px 8px 0, padding 16px 20px). Feedback text: "Correct! During a context switch, the OS saves all CPU registers of the currently running process into its PCB, then loads the saved registers of the next scheduled process." in DM Sans Regular 14px `#94A3B8`. Key terms highlighted in `#E8ECF4` bold.

  - **"Next Question →" button (margin-top 24px, right-aligned):** Primary style, background linear-gradient(135deg, `#00D4FF`, `#0097B8`), DM Sans SemiBold 14px `#060B18`, height 44px, padding 0 28px, border-radius 9999px.

  - **Final score screen (replaces quiz when done):** Centered content. Large score ring — an SVG circle (160px diameter), stroke `#0F1A36` as track, filled stroke as gradient from `#00D4FF` to `#7C3AED`, stroke-width 8px, stroke-linecap round, animated fill from 0 to final percentage. Inside the ring: score fraction "4/5" in Space Grotesk Bold 36px `#E8ECF4`, "80%" below in DM Sans Medium 16px `#00D4FF`. Below the ring: performance message in Space Grotesk SemiBold 24px `#E8ECF4` ("Excellent!", "Great Job!", "Keep Learning!"). A "↻ Retake Quiz" ghost button below.

---

### Section 7: Footer (padding 64px 0 32px, border-top 1px solid rgba(0, 212, 255, 0.08))

Container: max-width 1280px, centered, padding 0 32px.

- **Top row (flexbox, justify space-between):**
  - Left: Logo "⚛ THE KERNEL INSIGHT" in Space Grotesk Bold 16px `#94A3B8`. Below: "An educational process management simulator built for MCS 301 Final Course Output." in DM Sans Regular 13px `#64748B`, max-width 320px.
  - Right: two columns of links:
    - Column 1 header "Modules" in DM Sans SemiBold 13px `#E8ECF4`, uppercase, letter-spacing 1px, margin-bottom 12px. Links: "Process States", "CPU Scheduler", "Context Switch", "Concurrency", "Quiz" — each DM Sans Regular 13px `#64748B`, hover: `#00D4FF`, transition 200ms, line-height 2.
    - Column 2 header "Resources" — links: "OS Concepts", "GitHub Repo", "MCS 301 Course" — same styling.

- **Bottom row (margin-top 40px, padding-top 20px, border-top 1px solid rgba(0, 212, 255, 0.06), flexbox, justify space-between):**
  - Left: "© 2026 The Kernel Insight. MCS 301 Final Course Output." in DM Sans Regular 12px `#64748B`.
  - Right: "Built with precision and purpose." in DM Sans Regular 12px `#64748B`.

---

### Key Design Notes

1. **Grid system:** 12-column grid with 24px gap on a 1280px max-width container. The layout is fully responsive — at 1024px the CPU scheduler collapses to single column; at 768px all panels stack vertically; at 375px padding reduces to 16px and fonts scale down proportionally.
2. **Typography hierarchy:** Space Grotesk for all headings and structural labels (bold, authoritative). DM Sans for body and UI elements (clean, readable). JetBrains Mono for all technical data, register values, stats, and code-like labels (monospaced precision). Never use inter, roboto, or generic system fonts.
3. **Color discipline:** The cyan `#00D4FF` is the dominant accent used sparingly for emphasis — borders, active states, primary values, and glows. Violet `#7C3AED` is a supporting accent for secondary actions and decorative gradients. State-indicator colors (green, amber, rose, blue) are reserved exclusively for process states to avoid confusion.
4. **Glassmorphism consistency:** Every interactive panel uses the same glassmorphism recipe: `background: rgba(15, 26, 54, 0.65)`, `backdrop-filter: blur(16px)`, `border: 1px solid rgba(0, 212, 255, 0.12)`, with the `--shadow-lg` shadow. This creates depth layering without visual chaos.
5. **Hover & interaction states:** Every clickable element has a defined hover: buttons get glow + slight scale(1.03), cards get brighter borders, links get cyan color shift + underline animation, process state nodes get amplified shadow. All transitions use `200-300ms cubic-bezier(0.4, 0, 0.2, 1)` for premium feel.
6. **Animation philosophy:** Micro-animations serve comprehension, not decoration. Process tokens move between states with eased transitions. Gantt chart blocks animate left-to-right in sync with simulation time. Context switch arrows have traveling dots. All animations are pausable and speed-controllable.
7. **Scroll experience:** Sections reveal with a subtle `opacity: 0 → 1, translateY: 24px → 0` entrance animation as they enter the viewport (Intersection Observer, threshold 0.15). The fixed navbar highlights the current section link based on scroll position. Scroll-margin-top of 80px ensures anchored sections aren't hidden under the navbar.
8. **Accessibility:** All interactive elements are keyboard-navigable (focus rings in `#00D4FF` with 3px offset). Color is never the sole indicator — state labels always accompany colored dots. Contrast ratios meet WCAG AA for all text-on-background pairs. ARIA labels on all icons and interactive elements.

---

### Responsive Behavior Summary

| Viewport | Key Changes |
|---|---|
| **1440px** (Desktop) | Full layout as described. Two-column grids, side-by-side PCB cards, spacious padding. |
| **1024px** (Tablet landscape) | CPU Scheduler becomes single column (input panel on top, Gantt below). Context Switch PCB cards stack with CPU in between. Nav links collapse to a hamburger icon (outlined, 24px, `#94A3B8`) that opens a full-viewport overlay menu (background `rgba(6, 11, 24, 0.95)`, `backdrop-filter: blur(20px)`). |
| **768px** (Tablet portrait) | All sections become single-column. Cards go full-width. Section padding reduces to 80px 0. Font sizes: hero 48px, H2 32px, H3 22px, body 15px. |
| **375px** (Mobile) | Container padding 16px. Hero headline 36px. All buttons become full-width. Process state diagram scrolls horizontally in a contained overflow-x area. Gantt chart scrolls horizontally. Quiz options stack. |
