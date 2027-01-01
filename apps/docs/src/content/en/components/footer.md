---
description: "Footer for a marketing website: nineteen types, in the default theme and in the brand one."
---

**Types.** Those of the Figma (`Footer`, `1517:334473`): columns with the brand below (`columns`), with social links (`columns-social`), with the app (`columns-app`), with the newsletter form (`columns-newsletter`) or with a tagline at the bottom (`columns-tagline`); newsletter at the top (`newsletter-top`); a row of links with the app (`links-app`) or the newsletter form (`links-newsletter`); call to action in a band (`cta-band`), split to the sides (`cta-split`) or centred (`cta-centered`, `cta-centered-columns`, `cta-centered-links`); centred (`centered`, `centered-newsletter`); and four small ones (`compact`, `compact-links`, `compact-social`, `compact-app`). What a type does not use is not rendered, and with nothing for the bottom, its line does not show either.

**Links.** Each one has `href`, or `onClick` if it does not go to another page, such as "Cookie preferences": then it is a button that looks the same. In Astro, `onClick` cannot cross to an island: put the footer in a `.tsx`.

**Visual.** Content at 1280 with the margins of `Container`: 32, and 16 under 1024 px; column titles in `text-sm` `text-quaternary` (or `text-primary` with brand links in `columns-app` and `columns-newsletter`), links in `text-md` semibold `text-tertiary`, `border-secondary` divider and `bg-secondary` bands. In `brand`, `bg-brand-section` background with the `*_on-brand` texts, `border-brand_alt` divider and `bg-brand-section_subtle` bands. Columns are at least as wide as their longest word, and those that do not fit wrap below. In a container under 1024 px (1152 with brand, columns and something on the right), the blocks go one under another; in one under 768, the columns go in pairs, like the Figma on mobile.

**Accessibility.** A `footer` (content information region). Column titles are `h2`; social icons need their name (`aria-label`).
