# Project memory

## Product intent & audience

- Marketing homepage for Sharp Trimz Barbershop, Kumasi, Ghana; client-facing presentation site polished enough to show the owner.
- Homepage-first, single-page structure: hero, glass nav, services, gallery/trust strip, booking/contact, footer. No backend/DB yet.
- Strict no-fabrication policy: unconfirmed phone numbers, prices, hours, and social links must be clearly marked placeholders (e.g. `PRICE — CONFIRM`, `#` links) — never invent business info.

## Brand personality & voice

- Luxury, clean, minimal; craft-focused and confident without hype.
- No fake testimonials, customer counts, or invented claims; copy stays generic/truthful.

## Visual design & UX direction

- Strict palette: deep black, metallic gold, warm white only.
- Editorial luxury direction (from Dribbble men's-grooming reference, rebuilt as original design): oversized serif display typography, tall arched image frames, numbered service rows, micro-labels, ghost monogram/numerals.
- Hero entrance choreography (retuned): photo leads, typography follows with luxurious pacing — arched frame rises first starting almost immediately, photo zooms out slowly (~3.5s cinematic settle); location micro-label fades in alongside the frame; headline ("Your Style." / "Your Statement.") then reveals word-by-word with slower, longer glides; paragraph, CTAs, and scroll cue arrive after the headline lands. Nothing arrives all at once.
- Hero: full-screen cinematic; "Your Statement." in gold; "Kumasi, Ghana" micro-label; tall arched hero photo; floating glass detail photo + small glass chip ("01 — Your chair awaits"); faint giant "ST" ghost monogram behind layout.
- Glass effects on nav (appears on scroll, subtle top gradient), CTAs, contact panel; "Book an Appointment" gold shimmer on hover; ghost scroll-down button.
- Services as editorial numbered rows with hairline separators, giant ghost numerals glowing gold on hover, sliding titles, glass arrow buttons rotating toward corner. Prices remain placeholders.
- Gold marquee strip under hero (infinite scroll, gold diamond separators, edge fade).
- Gallery: first image uses arch shape for continuity; trust-strip words in italic display type; subtle zoom-on-hover; scroll-reveal upward motion; smooth scrolling.
- Layout: compact with generous spacing; fully responsive with mobile glass menu, touch-friendly buttons.

## Decisions, constraints & rationale

- Single visual homepage, no database for v1 (owner presentation); online booking only if owner requests.
- Redesign followed user's Dribbble reference direction while keeping brand palette, avoiding a direct copy; no extra UI packages added.
- Hero timing deliberately slowed per user feedback — photo-first sequencing chosen; per-element delays isolated so lead element (photo vs. type) or overall speed is a one-line tweak.
- Services: haircut, beard trim, shave, kids cut.
- Footer includes a note to the owner that placeholders need filling in.
- Icons from lucide-react (scissors logo); modules imported via `@/` alias.

## Open questions & assumptions

- Phone number, opening hours, exact service prices, and social links all unconfirmed — awaiting owner input.
- Approved stock barbershop images (hero + gallery, incl. floating detail shot) not yet confirmed.
- Assumed no online booking backend required until owner requests it.
- Exact Dribbble shot unseen (blocked fetch); design inferred from the style — owner may share a screenshot for finer matching.
- Hero pacing tuned to taste once; user may want it slower still, or type-led instead of photo-led.