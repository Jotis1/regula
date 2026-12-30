---
description: "Mockup of a payment card (316×190, or narrower if it does not fit) for payment method screens, onboarding or marketing screenshots."
---

**Digits.** Always show only the last four. The variants with a vertical strip have fewer dots in front, to make room for the payment network.

**Visual.** `brand-dark`: gradient #312C85 → #432DD7, white text. `gray-light`: #F4F4F5 with #3F3F46 text. `transparent`: frosted glass, to go over a gradient or an image. Number in medium 16, cardholder and expiry date in semibold 12. The white gradient border (1 → 0.2) gives it an edge.

**Rules.** The colours are fixed: the card is an object and does not change with the theme. Don't draw payment network logos; use `network` with text if you need it. It has `role="img"` and a label that sums up the data.

**Details.** It works without JavaScript. It prints in its own colours, even if the browser removes backgrounds. The default label is in Spanish, "Tarjeta Regula terminada en 4821, titular Arthur Dent, caduca 06/29" (the last digits, the cardholder and the expiry date); if `company` is not text, it is left out.

**Extension of the guide.** `aria-label` replaces that label, like the other default texts.
