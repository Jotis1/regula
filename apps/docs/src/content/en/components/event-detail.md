---
description: "The details of an event, piece by piece: when it is, where, who is going and whatever else each case needs."
---

**When.** To show a whole event: a meeting, a flight, a concert or a delivery. It goes in the `detail` of `CalendarView`, and also on its own on a page.

**What comes first.** The time is the largest text and the day goes under it. Without `time`, the day is the largest: that way a birthday does not leave a gap.

**In pieces.** There are no types of event. Put in only what yours has; whatever is missing leaves no gap. `media`, `place` and `actions` go at the top, with the time. The rest goes in groups, with `sections`.

**No unnecessary labels.** A time, a place with its icon or a face with a name need no explanation (`CPS-011`). That is why each group in `sections` asks for `name`, which only a screen reader hears, and `label` is optional: use it when it says something new, such as "3 of 4 going". A detail that could be misread has its word next to it: "Gate J42".

**Spacing.** Groups are set apart with space, without lines.

**Buttons.** `onEdit`, `onDelete` and `onClose` each show their button. What people nearly always do, such as joining a call, goes in `actions` with a `Button`.

**A journey.** A flight has two times and two cities: put them in their own group and leave `time` empty. The "A flight" shortcut has the code.

**Accessibility.** The title is an `h3`: change it with `headingLevel` so that it follows the page's title. The icon is decoration, so the title has to make clear what type of event it is. Each group is a region with its name.
