# design.md

School website redesign rules derived from [20 Prompts to Fix an Ugly AI-Generated Website](https://promptsrush.com/blog/prompts-improve-ugly-ai-generated-website#main-content) on [PromptsRush](https://promptsrush.com/).

## Dependency Order & Approval Gates
Work strictly in this order and **stop for approval after each tier**—never rewrite copy, structure, and styling in one pass:
1. **Tier 1 — Evidence & Copy:** Fabrication sweep (`KEEP`/`REPLACE`/`DELETE`), hero specificity (5 non-buzzword options), adjective-to-proof table, CTA intent mapping (tours, admissions, portal, contact).
2. **Tier 2 — Structure:** 3 asymmetric layouts (implement only the chosen one), program/offering ranking (cut below 4th), vertical rhythm, section transitions, and `375px` / `768px` / `1440px` intent (reordering where needed).
3. **Tier 3 — Typography:** 4 Google Fonts pairings (no Inter/Roboto/Open Sans), 7-step `rem` scale (16px base, `1.25`/`1.333` ratio, tighter tracking on large sizes), hierarchy stress test, 5 non-gradient headline options.
4. **Tier 4 — Colour & Depth:** Extract crest colours directly from the repo logo first; 1 anchor + 2 neutrals + 1 accent, 9-step ramps, WCAG AA contrast + rejected combos, semantic roles, 3 elevation levels, proper dark mode (no pure black/white inversion; lighter elevated surfaces; desaturated accents).
5. **Tier 5 — Detail & Verification:** Interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error`), empty/error regions, generic AI cut, and stranger audit.

## Hard Constraints
- **No fabricated proof:** No invented quotes, alumni names, test scores, rankings, accreditations, counts, or "trusted by" lines.
- **No AI visual defaults:** No violet-to-indigo gradients, gradient text, or decorative background gradient fills.
- **Banned copy words:** "transform", "unlock", "empower", "seamless", "revolutionise", "supercharge", "elevate".
- **Critique rule:** Never compliment the page during reviews.
- **Logo-first palette:** Read exact hex values from the logo asset/SVG/CSS in the repo before generating ramps.