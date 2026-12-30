---
description: "Full-width or floating notice to announce something to the whole app: news, maintenance, email sign-up, countdown."
astroNote: "The countdown, the email form and `onClose` need JavaScript: use it in a `.tsx` island with `client:load`."
---

**Visual.** `default`: `bg-secondary`, `border-secondary_alt` border, title in `text-secondary` semibold 14, supporting text in `text-tertiary`. `brand`: `bg-brand-section_subtle`, `border-brand_alt` border, title in `text-primary_on-brand`, supporting text in `text-tertiary_on-brand`. Floating, it has `radius-xl`, `shadow-lg` and padding of 12; `full` sits against the top edge, with no radius.

**Rules.** One at a time ([CMP-003](/standards/components/#cmp-003)). It can always be dismissed, unless the notice really blocks something. For a problem inside a view, `Alert`; for an invitation inside the page, `InlineCTA`. If its container is narrower than 720 px, the banner stacks and hides the icon.

**The icon.** The card in the guide says 40px `modern`, but its previews show it at 48px and with `light` in the brand theme. Here we follow the previews.

**Countdown in `brand`.** The units (days, hours…) are in `text-primary_on-brand` and not in `text-tertiary_on-brand` as in the guide: on the countdown cell the latter only reaches 4.4:1, below the 4.5:1 that an 11px text needs.

**Accessibility.** It is a region with a name (the title, or `aria-label`). The countdown is a `timer` whose name says the whole time ("3 days, 2 hours, 29 min, 45 sec"). The email is a required `email` field. The X is called "Close notice" (change it with `labels.close`).
