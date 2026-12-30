---
description: "Changes the texts that the components bring: to put an app in another language or change a word throughout it."
astroNote: "The context does not pass from one island to another: wrap what is inside each island with it."
---

**When.** When the app is in another language, or when you want a different word everywhere ("Dismiss" instead of "Close"). If the whole app is in Spanish, you do not need it: the components already bring their texts. For English, the package has the catalogue ready: `<RegulaMessages messages={en}>`. To change a text in a single place, use `labels` or the prop for that text in the component.

**How to use it.** Once, at the root of the app: `<RegulaMessages messages={{ close: "Close", next: "Next" }}>`. The keys are those of the `es` catalogue, which the package exports with its `Messages` type: TypeScript warns you if one does not exist. Some are in groups, such as `colorPicker` or `table`, and there too you only pass the ones that change. Texts with data are functions that return the whole sentence, with its plural.

**In Next.** A catalogue with functions cannot pass from a Server Component to a client one: put `RegulaMessages` and its catalogue in a component of your own with `"use client"`, and use it in the layout.

**Which one wins.** First `labels`, then the nearest `RegulaMessages` and, last, Spanish.

**Dates and numbers.** With `locale` ("en-GB"), the calendars, `DatePicker`, `NumberInput` and `ColorPicker` write months, days and decimals in that language.

**The ones that do not see it.** These components are also rendered on the server, where there is no React context, so they stay in Spanish even if they are inside it. Their texts are changed in each one, with `labels` or with their prop, and the figures of the live stream ones, with `locale`: `ActivityFeed`, `Alert`, `Avatar`, `AvatarGroup`, `AvatarProfilePhoto`, `Badge`, `BlogPostCard`, `Breadcrumbs`, `CamFrame`, `CardHeader`, `ChannelBanner`, `ChatBadge`, `ChatBox`, `CloseButton`, `CreditCard`, `DataList`, `ExampleCard`, `FieldGroup`, `FilterBar`, `InlineCTA`, `JobPostCard`, `Message`, `MetricCard`, `NowPlaying`, `PageHeader`, `Pager`, `PaginationDots`, `ProgressSteps`, `QRCode`, `Rating`, `SectionLabel`, `SkipLink`, `SocialButton`, `Spinner`, `StreamEvents`, `StreamGoal`, `StreamPinnedMessage`, `StreamPoll`, `StreamScene`, `StreamStatus`, `Tag` and `Testimonial`.
