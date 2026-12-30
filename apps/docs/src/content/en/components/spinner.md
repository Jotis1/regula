---
description: "Circular loading indicator for waits of more than a second with no known shape."
---

**Visual.** Arc and dots in `fg-brand-primary`, text `text-sm-medium` in `text-secondary`. It has `role="status"`. All three types spin, three times slower with reduced motion.

**Spinner or Skeleton.** If you know what shape the content will have (a table, a card), use `Skeleton`. The spinner is for actions (importing, saving) or whole screens. Inside a button, use the `loading` prop of `Button`.

**Standard.** For a short wait with no known shape ([CMP-006](/standards/components/#cmp-006)).
