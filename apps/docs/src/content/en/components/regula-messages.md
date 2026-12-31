---
description: "Changes the texts that the components bring: to put an app in another language or change a word throughout it."
astroNote: "The context does not pass from one island to another: wrap what is inside each island with it."
---

**When.** When the app is in another language, or when you want a different word everywhere ("Dismiss" instead of "Close"). If the whole app is in Spanish, you do not need it: the components already bring their texts. For English, the package has the catalogue ready: `<RegulaMessages messages={en}>`. To change a text in a single place, use `labels` or the prop for that text in the component.

**How to use it.** Once, at the root of the app: `<RegulaMessages messages={{ close: "Close", next: "Next" }}>`. The keys are those of the `es` catalogue, which the package exports with its `Messages` type: TypeScript warns you if one does not exist. Some are in groups, such as `colorPicker` or `table`, and there too you only pass the ones that change. Texts with data are functions that return the whole sentence, with its plural.

**In Next.** A catalogue with functions cannot pass from a Server Component to a client one: put `RegulaMessages` and its catalogue in a component of your own with `"use client"`, and use it in the layout. What is under it follows its language even if a Server Component renders it.

**Which one wins.** First `labels`, then the nearest `RegulaMessages` and, last, Spanish.

**Dates and numbers.** With `locale` ("en-GB"), the calendars, `DatePicker`, `NumberInput` and `ColorPicker` write months, days and decimals in that language, and so do the live stream components with their figures.

**The events of the stream, apart.** The sentences of `StreamAlert` and `StreamEvents` ("Incoming raid") are in another catalogue, so that they add no weight for those who do not use them. You pass them in each one: `labels={streamEventsEn}`.
