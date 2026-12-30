---
description: "Pairs of name and value: the details of a plan, an order or a person."
---

**When.** For the details of a single thing. To compare several, `Table`; for one figure that stands out, `MetricCard`.

**Narrow space.** With `row`, when there is less than 384 px of space (the component's, not the window's), the value goes under its name. With `align="end"` they stay on the same line as long as they fit. A long value wraps: it is not cut off.

**No value.** `null`, `undefined` and an empty text are read as "Sin dato" (no data), so that the gap does not look like a mistake. A zero is a value.

**Accessibility.** It is a `<dl>`: a screen reader links each name to its value.
