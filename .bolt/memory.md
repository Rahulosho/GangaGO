# Project memory

## Product intent & audience

- GangaGo Scooter Tours: mobile-first single-page site for a Rishikesh tourism startup offering scooter sightseeing rides.
- Target users: travelers browsing destinations, checking per-ride pricing, and booking via WhatsApp.
- Built with Vite + React, Tailwind, lucide-react icons; `@/` path alias to `src/`.

## Brand personality & voice

- Local, adventurous, friendly tourism brand ("explore Rishikesh on two wheels").
- Clear, action-oriented copy for CTAs; simple step-based explanations for booking flow.

## Visual design & UX direction

- Established palette: forest green + cream; must remain unchanged.
- Three-step "How It Works" strip sits immediately after hero (before Our Services), replacing an older bottom "How It Works" section — steps appear only once. Three minimal cards with icons, compact, fully responsive.
- Popular Destinations section ends with a prominent dark-green banner: "EXPLORE ALL DESTINATIONS ON MAP" button (Google Maps list link) plus supporting text; cards also have a small per-card maps shortcut.
- Contact section is a two-column layout (Location + WhatsApp only).
- Responsive targets: 320–430px widths; single-column stacking, fluid spacing, full-width tap-friendly buttons, no horizontal scroll or overlaps.

## Decisions, constraints & rationale

- Preserve existing site: no rebuilds, no changes to brand identity, palette, typography, layout, prices, destination list, or services.
- Instagram removed entirely (contact, footer, social links) — no empty placeholders.
- Official WhatsApp: `https://wa.me/919315578877` (+91 93155 78877) used everywhere: booking buttons, floating button, destination cards, custom enquiry, contact section. Pre-filled booking messages retained.
- Google Maps list link used exactly as supplied: `https://maps.app.goo.gl/Ay9CwFSKcxSJdW2G7`.
- An earlier dev-server "missing file" error was diagnosed as stale cache; alias config is correct and project builds cleanly.

## Open questions & assumptions

- Assumed the Maps list link should open in a new tab.
- Assumed removing the old bottom "How It Works" section was acceptable to avoid duplicate steps (user asked for placement after hero; not explicitly told to remove the old one) — awaiting user confirmation after their mobile scroll-through.
- User asked for explicit testing at listed mobile widths; verification so far is by responsive-approach reasoning, not on-device testing.