---
description: "Goal bar for the stream (followers, subscriptions, donations) with the progress, what is left and the percentage."
---

**When to use it.** In the overlay, one per goal and no more than two at a time. The bar is 14px high, with the fill in `bg-brand-solid` on `bg-quaternary`, and it moves to the new value along with its figure in 260 ms when `current` changes. The figures use Spanish format (`1.284`), or that of `locale`, and tabular numbers. For money, `currency` writes both as "50,30 €" and "100,00 €". When the goal is reached, the footer changes to "Goal reached. Time to set another." and the bar stays full. With `goal` at 0, while it is not known, only what has been reached is shown, with the bar empty.

**By levels.** For a hype train, `level` puts "Level 2" next to the name and `icon` the icon before it. The component does not work out the level: pass it the level and the progress within it.

**Accessibility.** It has `role="progressbar"` with `aria-valuenow` clamped to the goal, and the percentage is also given as text. The bar is named by `label`, even if it is not text. With `prefers-reduced-motion` the bar and the figure jump with no transition, and a screen reader only finds the final value.

**Avoid.** Impossible goals that sit at 0% for weeks. Using a fill of another colour when it is complete: indigo is the only accent.

**Extensions of the guide.** `icon`, `level`, `currency` and the moving figure. `labels` replaces the texts of the footer: `done` and `remaining(figure)`, which gets what is left with its unit ("716", "€40"), and `level(level)`.
