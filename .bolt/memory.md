# Project memory

## Product intent & audience

- Finance calculator website built with Vite + React + Tailwind (per `.bolt/prompt`).
- Tools: Compound Interest Calculator (future value, contributions, interest earned, growth chart, yearly breakdown), Mortgage Calculator (monthly payment incl. tax, insurance, HOA, auto-PMI below 20% down; balance chart; color-coded breakdown; extra-payment preview), Retirement Calculator (saving phase + drawdown phase with withdrawal rate, default 4% rule; verdict: green "lasts through age 90" or depletion-age warning).
- Audience: consumers exploring personal finance scenarios; all computation client-side, no personal data stored.

## Brand personality & voice

- Modern, trustworthy, editorial finance tone — restyled to a NerdWallet-inspired look: authoritative but approachable, editorial headlines with eyebrow labels.

## Visual design & UX direction

- **NerdWallet-inspired theme (applied site-wide):** deep green brand color, near-black "ink" text, orange accent, crisp white surfaces; dark mode retained using the same palette family.
- Header: thin green promo bar above white header; bold wordmark ("Fin" in ink, "Calc" in green); pill-shaped nav links.
- Landing page: editorial two-column hero (eyebrow label + large bold headline "Smart money starts with seeing the whole picture."), live chart card, "Pick a question, get an answer" tool cards that lift on hover with arrow cue.
- Buttons: rounded-pill primary/secondary; pill option tiles for compounding frequency and loan terms; darker green slider thumbs; heavy uppercase eyebrows for section labels.
- Footer: dark three-column footer with light disclaimer section; includes note that the site isn't affiliated with NerdWallet.
- Each calculator page has a category eyebrow (Savings & investing, Homebuying, Retirement).
- Dark mode toggle persists choice; falls back to `prefers-color-scheme`.
- Charts as custom SVG (no charting library); sliders paired with numeric inputs; responsive mobile→desktop; hash-based routing wired into nav, footer, and landing cross-links.

## Decisions, constraints & rationale

- Design direction: emulate NerdWallet's visual language (colors, pill chrome, editorial layout) for trust and familiarity; disclaimed non-affiliation.
- No database; calculators keep state in-memory. Scenario saving (plan A vs B) a possible future feature.
- SEO via per-page dynamic title/description/social metadata per route.
- Amortization logic tracks interest directly rather than deriving from payments.
- Retirement projections use age-90 horizon, inflation-adjusted withdrawals, at-a-glance verdict framing.
- Stack limited to React + Tailwind + lucide-react; no extra UI/chart packages.

## Open questions & assumptions

- Should saved scenarios/comparisons be added (would require persistence, possibly auth for private storage)?
- SEO via hash-based routing is crawler-limited; may need real routing or prerendering for organic search.
- Compounding frequency options (annual–daily) and PMI rule (<20% down) assumed to match user expectations.
- Retirement assumptions to validate: 4% default rate, age-90 horizon, inflation approach, conservative/optimistic return presets.
- Whether NerdWallet-style light theme should become the default over dark mode.