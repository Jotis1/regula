---
description: "Group of mutually exclusive options with a label and supporting text for each one, in a list or in cards."
astroNote: "`onChange` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**When to use it.** To choose a single option among a few, with all of them in view. With more than five, `Select`; if several can be chosen, `Checkbox`.

**How many options.** Up to five; with more, `Select`.

**Cards.** With `variant="card"` each option is a card (`rounded-xl`, 16px of padding, `border-secondary` border) with the indicator at the top right; the chosen one changes to a 2px `border-brand` border and its indicator is filled in `bg-brand-solid`. `media` goes before the text, at 32px: a `FeaturedIcon` (plans), an `Avatar` (people) or a payment logo. `supporting` goes on the same line after the label, in `text-tertiary` ("€20/month"), and `hint` below. `indicator="checkbox"` swaps the circle for a box with a check, as in some cards of the Figma; it is still a single choice. `supporting` and `media` are only shown in cards; `disabled` works in the list too.

**With nothing chosen.** With `value=""`, or with a value that is not in `options`, none is chosen. That is how the app clears it, and how two groups can share a single choice, such as lunch times and dinner times.

**Errors.** With `error`, the options that are not chosen have a red border, also with `error={true}`.

**Keyboard.** Tab enters the group at the chosen option or, if there is none, at the first one that can be chosen, and the arrows change option, in cards too.

**How it is read.** On entering, the title of the group and its hint or its error are read, and then the option. With `required` and nothing chosen, the form is not sent and the browser's message appears under the group.

**Icon, avatar and payment.** `variant="card"` accepts a leading element for each option: `icon` (in a 32px box with a border and a shadow), `avatar` (`src`, `initials` or nothing for the user icon; a round 32px avatar) or `paymentIcon` (a logo from `@jotis-me/assets/payments`, in a 46×32px box; the package does not import them). `media` comes first, then `paymentIcon`, `avatar` and `icon`. With `size="md"` the leading element is 40px (58×40 for the logo), the text 16px and the indicator 20px. The leading element is decorative: the accessible name of the option is only its text.

**Standard.** To choose one option among several ([CMP-008](/standards/components/#cmp-008)).
